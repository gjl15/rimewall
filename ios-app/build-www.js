/* Builds ios-app/www, the web bundle the iOS app ships, from the game in this repo.

     node build-www.js                 # from test/ (the test build)
     SRC=.. node build-www.js          # from the root build
     DEV=1 node build-www.js           # keep the dev-unlocks build flag on

   What it does to the copy (never to the source):
   - copies index.html, the sprite sheets, icons and manifest;
   - vendors mqtt and supabase-js from node_modules into www/vendor, which the game loads first when it
     runs as the app (IN_APP), so online play does not depend on a CDN;
   - bundles the Google Fonts it imports into www/fonts when the network allows, and otherwise drops the
     @import (the CSS font stacks fall back to system fonts), so the app never makes a network request;
   - turns SITE_DEV_BUILD off unless DEV=1, so a store build does not unlock everything. */
const fs = require('fs'), path = require('path'), https = require('https');
const ROOT = path.resolve(__dirname, '..'), SRC = path.resolve(ROOT, process.env.SRC || 'test'), OUT = path.join(__dirname, 'www');
const log = (...a) => console.log('[build-www]', ...a);

function get(url, headers) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: headers || {} }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) return resolve(get(res.headers.location, headers));
      if (res.statusCode !== 200) return reject(new Error(url + ' -> ' + res.statusCode));
      const chunks = []; res.on('data', (c) => chunks.push(c)); res.on('end', () => resolve(Buffer.concat(chunks)));
    }).on('error', reject);
  });
}

async function bundleFonts(html) {
  const m = html.match(/@import url\('(https:\/\/fonts\.googleapis\.com\/css2\?[^']+)'\);/);
  if (!m) return html;
  try {
    // a current browser's user agent gets woff2
    const css = (await get(m[1], { 'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' })).toString('utf8');
    fs.mkdirSync(path.join(OUT, 'fonts'), { recursive: true });
    let i = 0, local = css;
    for (const url of new Set(css.match(/https:\/\/fonts\.gstatic\.com\/[^)'"]+/g) || [])) {
      const name = `f${i++}.woff2`;
      fs.writeFileSync(path.join(OUT, 'fonts', name), await get(url));
      local = local.split(url).join(`fonts/${name}`);
    }
    fs.writeFileSync(path.join(OUT, 'fonts.css'), local);
    log(`bundled ${i} font files`);
    return html.replace(m[0], "@import url('fonts.css');");
  } catch (e) {
    // never ship the remote import: the app makes no network requests, and the font stacks name system fallbacks
    log('WARNING: fonts not bundled (offline?), the app will use system fonts:', e.message);
    return html.replace(m[0], '');
  }
}

(async () => {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(path.join(OUT, 'vendor'), { recursive: true });
  let html = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
  if (!process.env.DEV) {
    const before = html;
    html = html.replace('const SITE_DEV_BUILD = true;', 'const SITE_DEV_BUILD = false;');
    log(before === html ? 'SITE_DEV_BUILD flag not found (left as is)' : 'SITE_DEV_BUILD off for the store build');
  }
  html = await bundleFonts(html);
  fs.writeFileSync(path.join(OUT, 'index.html'), html);
  for (const f of fs.readdirSync(SRC)) {
    if (/\.(webp|png|svg|json|webmanifest)$/i.test(f)) fs.copyFileSync(path.join(SRC, f), path.join(OUT, f));
  }
  const vend = [
    ['mqtt/dist/mqtt.min.js', 'mqtt.min.js'],
    ['@supabase/supabase-js/dist/umd/supabase.js', 'supabase.min.js'],
  ];
  for (const [from, to] of vend) {
    const p = path.join(__dirname, 'node_modules', from);
    if (fs.existsSync(p)) { fs.copyFileSync(p, path.join(OUT, 'vendor', to)); log('vendored', to); }
    else log('MISSING (run npm install):', from);
  }
  const kb = Math.round(fs.statSync(path.join(OUT, 'index.html')).size / 1024);
  log(`www ready from ${path.relative(ROOT, SRC) || '.'}: index.html ${kb} KB, ${fs.readdirSync(OUT).length} entries`);
})();
