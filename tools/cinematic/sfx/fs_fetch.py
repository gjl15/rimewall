# Fetch CC0 (public domain) sound effects from Freesound's public search, most-downloaded first.
# Only results the CC0 licence filter returns are used, and each one is recorded in credits.json.
import re, json, os, subprocess, urllib.parse, urllib.request, html
UA = {'User-Agent': 'Mozilla/5.0 (sfx-fetch for a game cinematic)'}
CATS = {   # category: [(query, max seconds), ...], how many to keep
  'roar':      ([('dragon roar', 8), ('monster roar', 8), ('creature roar', 8)], 4),
  'growl':     ([('monster growl', 6), ('creature growl', 6)], 2),
  'screech':   ([('monster death scream', 4), ('creature screech', 4), ('dragon scream', 5)], 3),
  'breath':    ([('flamethrower', 8), ('fire breath', 8), ('fire whoosh', 5)], 3),
  'fireball':  ([('fireball', 4), ('fire spell', 4)], 3),
  'explosion': ([('explosion', 6), ('fire explosion', 6)], 3),
  'shatter':   ([('ice shatter', 4), ('glass shatter', 4), ('glass break', 4)], 4),
  'steam':     ([('steam hiss', 6), ('steam release', 6)], 2),
  'freeze':    ([('ice spell', 4), ('freeze magic', 4), ('ice crack', 4)], 3),
  'debris':    ([('rock debris', 6), ('rubble collapse', 6), ('stone crumble', 6)], 3),
  'thud':      ([('heavy body fall', 4), ('heavy impact thud', 4)], 3),
  'wings':     ([('wing flap', 3), ('large wings flapping', 6), ('flapping wings', 5)], 3),
  'whoosh':    ([('whoosh', 2.5), ('swoosh', 2.5)], 4),
  'chirp':     ([('baby bird chirp', 2), ('small creature chirp', 2)], 3),
  'magic':     ([('magic sparkle', 4), ('magic spell', 4)], 2),
  'crackle':   ([('fire crackle', 12), ('campfire', 12)], 2),
  'wood':      ([('wood creak', 4), ('wood break', 4)], 2),
  'build':     ([('ice crystal forming', 5), ('crystal chime', 4)], 2),
  'portal':    ([('portal', 6), ('magic portal', 6)], 2),
  'wind':      ([('mountain wind', 30), ('cold wind', 30)], 1),
}
def search(q, maxdur):
    u = 'https://freesound.org/search/?' + urllib.parse.urlencode({'q': q, 'f': 'license:"Creative Commons 0"', 's': 'Downloads (most first)'})
    h = urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40).read().decode('utf8', 'replace')
    out = []
    for m in re.finditer(r'data-sound-id="(\d+)"\s+data-username="([^"]*)".*?data-mp3="([^"]+)".*?data-title="([^"]*)"\s+data-duration="([\d.]+)".*?data-num-downloads="(\d+)"', h, re.S):
        sid, user, mp3, title, dur, dl = m.groups(); dur = float(dur)
        if dur > maxdur or dur < 0.15: continue
        out.append({'id': int(sid), 'user': html.unescape(user), 'title': html.unescape(title), 'dur': dur, 'downloads': int(dl), 'mp3': mp3.replace('-lq.mp3', '-hq.mp3'), 'query': q})
    return out
credits = []
os.makedirs('wav', exist_ok=True)
for cat, (queries, keep) in CATS.items():
    seen, got = set(), []
    for q, md in queries:
        try: res = search(q, md)
        except Exception as e: print('search failed', q, e); continue
        for r in res:
            if r['id'] in seen: continue
            seen.add(r['id']); got.append(r)
            if len([g for g in got if g['query'] == q]) >= max(1, keep // len(queries) + 1): break
    got = got[:keep]
    for i, r in enumerate(got):
        mp3 = f'wav/{cat}_{i}.mp3'; wav = f'wav/{cat}_{i}.wav'
        try:
            data = urllib.request.urlopen(urllib.request.Request(r['mp3'], headers=UA), timeout=60).read(); open(mp3, 'wb').write(data)
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp3, '-ac', '1', '-ar', '48000', wav], check=True); os.remove(mp3)
            r['file'] = wav; r['cat'] = cat; r['url'] = f"https://freesound.org/people/{urllib.parse.quote(r['user'])}/sounds/{r['id']}/"; r['license'] = 'CC0 1.0'; credits.append(r)
            print(f"{cat:10s} {r['title'][:40]:40s} {r['dur']:5.1f}s  by {r['user']}")
        except Exception as e: print('download failed', r['id'], e)
json.dump(credits, open('credits.json', 'w'), indent=1)
print('total', len(credits))
