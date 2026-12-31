/* Dependency-free behavioral regression checks. These run the actual shipped
 * inline script in a VM with a deliberately inert DOM, not a browser or a
 * replacement game implementation. Browser rendering QA is a separate step. */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const VM_TIMEOUT=Number(process.env.RIMEWALL_TEST_TIMEOUT_MS)||10000;

function listeners() {
  const events = new Map();
  return {
    addEventListener(type, fn) {
      if (!events.has(type)) events.set(type, new Set());
      events.get(type).add(fn);
    },
    removeEventListener(type, fn) { events.get(type)?.delete(fn); },
    dispatchEvent(event) { for (const fn of events.get(event.type) || []) fn(event); },
  };
}

function gameVM(file = 'index.html') {
  const html = fs.readFileSync(path.join(__dirname, file), 'utf8');
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
  const elements = new Map();
  const noop = () => {};
  const classes = () => {
    const set = new Set();
    return { add:(...xs) => xs.forEach((x) => set.add(x)), remove:(...xs) => xs.forEach((x) => set.delete(x)),
      contains:(x) => set.has(x), toggle:(x, on) => { const yes = on ?? !set.has(x); yes ? set.add(x) : set.delete(x); return yes; } };
  };
  const canvas = new Proxy({}, { get:(target, key) => target[key] ?? (key === 'measureText'
    ? () => ({ width:20 }) : key === 'createLinearGradient' || key === 'createRadialGradient'
      ? () => ({ addColorStop:noop }) : noop), set:(target, key, value) => (target[key] = value, true) });
  function element(id = '') {
    if (elements.has(id)) return elements.get(id);
    const out = { id,options:[], innerHTML:'', textContent:'', value:id === 'mode-select' ? 'classic' : '1',
      checked:false, width:1280, height:900, clientWidth:1280, clientHeight:900, offsetWidth:1280,
      dataset:{}, style:{ setProperty:noop, removeProperty:noop }, classList:classes(),
      ...listeners(), setAttribute:noop, getAttribute:() => null,
      appendChild:noop, append:noop, add:noop, remove:noop, click:noop, focus:noop, scrollBy:noop, scrollTo:noop,
      scrollIntoView:noop, closest:() => null, contains:() => false,
      getContext:() => canvas, getBoundingClientRect:() => ({ x:0, y:0, left:0, top:0, width:1280, height:900, right:1280, bottom:900 }),
      querySelectorAll:() => [], querySelector:(selector) => element(selector),
    };
    elements.set(id, out); return out;
  }
  const document = { body:element('body'), documentElement:element('html'), head:element('head'),
    getElementById:element, querySelector:element, querySelectorAll:() => [], createElement:element,
    ...listeners(), hidden:false };
  const data = new Map();
  const storage = { getItem:(key) => data.get(key) ?? null, setItem:(key, value) => data.set(key, String(value)), removeItem:(key) => data.delete(key) };
  const sandbox = { console, document, localStorage:storage, sessionStorage:storage,
    navigator:{}, location:{ search:'', origin:'https://rimewall.test', pathname:'/', protocol:'https:' },
    innerWidth:1280, innerHeight:900, devicePixelRatio:1, visualViewport:null,
    requestAnimationFrame:() => 1, cancelAnimationFrame:noop, setTimeout:() => 1, clearTimeout:noop,
    setInterval:() => 1, clearInterval:noop, ...listeners(),
    matchMedia:() => ({ matches:false, addEventListener:noop }), getComputedStyle:() => ({ getPropertyValue:() => '0', display:'block' }),
    Option:class { constructor(text = "", value = text) { this.text = this.textContent = text; this.value = value; } },
    Image:class { constructor() { this.complete = false; this.width = this.height = 0; } addEventListener() {} },
    performance:{ now:() => 0 }, URL, URLSearchParams, Blob, TextEncoder, TextDecoder,
    fetch:async () => ({ ok:false, json:async () => ({}) }),
    ResizeObserver:class { observe() {} disconnect() {} },
  };
  sandbox.window = sandbox; sandbox.self = sandbox;
  const context = vm.createContext(sandbox);
  for (const source of scripts) new vm.Script(source, { filename:file }).runInContext(context, { timeout:10000 });
  const run = (source) => vm.runInContext(source, context, { timeout:VM_TIMEOUT });
  return code => {
    const result = JSON.stringify(run(code));
    return result === undefined ? undefined : JSON.parse(result);
  };
}

module.exports = { gameVM };
