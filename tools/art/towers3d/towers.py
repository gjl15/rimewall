"""The App Store elements' towers, sculpted in Blender and rendered as board sprites.
   python towers.py OUT [ids...]   (px and samples from PX, SPP)   then atlas.py packs OUT into test/towers-gen.webp"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from mathutils import Vector
T = {}
def tower(i):
    def d(f): T[i] = f; return f
    return d
# ---- palette
def M(k):
    return {'stone': lambda: mat('stone', (.23, .27, .36), .8, bump=.5, scale=5), 'stoneD': lambda: mat('stoneD', (.09, .11, .16), .85, bump=.4), 'snow': lambda: mat('snow', (.86, .93, 1), .6, sss=.3, bump=.3, scale=5, dirt=.8),
        'ice': lambda: mat('ice', (.05, .42, .90), .12, 0, .22, (.02, .40, 1), .12, 3, coat=1, sss=.25, edge=.9, dirt=.45), 'iceL': lambda: mat('iceL', (.30, .78, 1), .12, 0, .25, (.1, .6, 1), .1, 3, coat=1, sss=.3, edge=.9), 'iceG': lambda: glow('iceG', (.3, .85, 1), 7),
        'iron': lambda: mat('iron', (.10, .11, .14), .42, .85, edge=.55), 'brass': lambda: mat('brass', (.95, .60, .14), .34, .72, .12, (1, .55, .08), edge=.7), 'copper': lambda: mat('copper', (.92, .34, .10), .34, .72, .10, (1, .30, .05), edge=.7), 'gold': lambda: mat('gold', (1, .72, .10), .28, .68, .2, (1, .62, .05), edge=.8),
        'basalt': lambda: mat('basalt', (.20, .10, .085), .8, bump=.6, scale=4), 'brick': lambda: mat('brick', (.50, .16, .08), .8, bump=.5, scale=6), 'coal': lambda: mat('coal', (.035, .025, .025), .9), 'lava': lambda: glow('lava', (1, .20, .01), 7), 'hot': lambda: glow('hot', (1, .52, .06), 9), 'fl': lambda: flame('fl', (1, .60, .05), (.95, .05, .0), 7), 'flc': lambda: flame('flc', (1, .85, .35), (1, .42, .02), 9),
        'sand': lambda: mat('sand', (.56, .30, .12), .85, bump=.6, scale=5), 'sandD': lambda: mat('sandD', (.27, .13, .055), .9, bump=.6, scale=5), 'dune': lambda: mat('dune', (.95, .72, .38), .9, bump=.35, scale=9, dirt=.75), 'amber': lambda: glow('amber', (.95, .40, .03), 1.1),
        'wood': lambda: mat('wood', (.24, .13, .06), .8, bump=.6, scale=4), 'thorn': lambda: mat('thorn', (.28, .48, .03), .45, coat=.4, bump=.3), 'leaf': lambda: mat('leaf', (.09, .42, .03), .45, coat=.3, bump=.4), 'goo': lambda: mat('goo', (.42, .95, .06), .1, 0, 1.2, (.35, 1, .03), .15, 3, coat=1, dirt=.7), 'gooG': lambda: glow('gooG', (.45, 1, .05), 6), 'bone': lambda: mat('bone', (.88, .80, .50), .6, bump=.3, sss=.1), 'purple': lambda: mat('purple', (.36, .05, .45), .4, coat=.5, bump=.3),
        'cer': lambda: mat('cer', (.10, .09, .55), .22, 0, .15, (.10, .08, 1), coat=1, edge=.6), 'steel': lambda: mat('steel', (.30, .30, .85), .3, .6, .12, (.2, .2, 1), edge=.8), 'vstone': lambda: mat('vstone', (.13, .13, .34), .75, bump=.5, scale=5), 'volt': lambda: glow('volt', (1, .80, .12), 9), 'voltB': lambda: glow('voltB', (.55, .8, 1), 14), 'marble': lambda: mat('marble', (.56, .88, .74), .3, coat=.5, bump=.12, scale=3, dirt=.72), 'teal': lambda: mat('teal', (.05, .45, .42), .25, .5, coat=.6), 'beam': lambda: glow('beam', (.03, .95, .48), 7), 'white': lambda: glow('white', (.50, 1, .74), 8), 'mirror': lambda: mat('mirror', (.75, .95, .93), .06, 1, bump=0)}[k]()
# ---- shared pieces
def base(m, core, R=1.05, h=.3, n=11, seed=0): blocks(m, R, 0, h, n, seed, .035, .3); lathe([(R - .06, 0), (R - .06, h * .9)], core, 28, bevel=0); return h
def snowcap(R, z, seed=0):
    for i, (x, y, _, a) in enumerate(around(9, R, 0, .3)): ball(M('snow'), .16 + .05 * (i % 3), (x, y, z), (1.2, 1.2, .55), .25, seed + i)
def cluster(m, n, R, r, h, z, seed, lean=.45, vary=.35):
    rn = random.Random(seed)
    for x, y, _, a in around(n, R, 0, .5): k = 1 - vary * rn.random(); crystal(m, r * k, h * k, (x, y, z), (-math.sin(a) * -lean * -1, 0) if False else (-lean * math.sin(a), lean * math.cos(a)), rn.randint(0, 99))
def aimed(o, d): o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = Vector(d).to_track_quat('Z', 'Y'); return o

# ================================================================ ICE
@tower('ice-0-frostflick')
def f():
    base(M('stone'), M('stoneD'), 1.0, .34, 9); ball(M('snow'), .84, (0, 0, .32), (1, 1, .3), .15, 2); crystal(M('ice'), .40, 1.85, (0, 0, .35), (0, .05), 3); cluster(M('iceL'), 5, .46, .22, .95, .32, 5); snowcap(.88, .36)
@tower('ice-1-snowballlauncher')
def f():
    b = base(M('stone'), M('stoneD'), 1.0, .26, 10); z = wall(M('stone'), M('stoneD'), b, [(.80, .3), (.76, .3), (.74, .28)], 3); lathe([(.72, z), (.98, z + .22), (1.04, z + .42), (.92, z + .42), (.8, z + .25)], M('ice'), 28); ring(M('iceL'), 1.0, .06, (0, 0, z + .43))
    for i, (x, y, _, a) in enumerate(around(6, .55)): ball(M('snow'), .33, (x, y, z + .45), rough=.12, seed=i)
    ball(M('snow'), .42, (0, 0, z + .78), rough=.12, seed=9)
    for i, (x, y, _, a) in enumerate(around(12, .92, 0, .2)): crystal(M('iceL'), .06, .2 + .12 * (i % 3), (x, y, z + .2), (PI, 0), i, 5, .9)
    snowcap(.92, .28, 4)
@tower('ice-2-whiteoutspire')
def f():
    b = base(M('stone'), M('stoneD'), .95, .28, 9); lathe([(.62, b), (.44, b + .5), (.38, b + 1.0), (.52, b + 1.2), (.56, b + 1.3)], M('iceL'), 8, sq=1, bevel=.03); ring(M('iceG'), .47, .035, (0, 0, b + .55)); crystal(M('ice'), .3, 1.05, (0, 0, b + 1.25), (0, 0), 4)
    for x, y, _, a in around(3, .42, 0, PI / 2 * 3): crystal(M('ice'), .18, .72, (x, y, b + 1.2), (-.5 * math.sin(a), .5 * math.cos(a)), int(a * 9))
    for i in range(16): a = i / 16 * 2 * PI; ball(M('snow'), .10 + .055 * (i % 3), (.98 * math.cos(a), .98 * math.sin(a), 1.25 + .22 * math.sin(a * 2)), rough=.2, seed=i, sub=2)
    snowcap(.86, .3, 7)
@tower('ice-3-meltjet')
def f():
    b = base(M('stone'), M('stoneD'), 1.02, .3, 10); ball(M('ice'), .60, (0, 0, .86), (1, 1, .95)); ring(M('brass'), .61, .06, (0, 0, .86)); lathe([(.2, 1.35), (.3, 1.42), (.3, 1.5), (.16, 1.55)], M('brass'))
    for i, (x, y, _, a) in enumerate(around(3, 1, 0, -PI / 2)):
        c, s = math.cos(a), math.sin(a); tube(M('brass'), [(.4 * c, .4 * s, .5), (.92 * c, .92 * s, .45), (1.02 * c, 1.02 * s, .95), (.86 * c, .86 * s, 1.3)], .1); o = lathe([(.1, 0), (.12, .08), (.23, .28), (.19, .28), (.08, .1)], M('brass')); o.location = (.87 * c, .87 * s, 1.26); aimed(o, (-.25 * c, -.25 * s, 1)); o = tongue(M('iceG'), .13, .85, (.83 * c, .83 * s, 1.45), i, -.2, a)
    crystal(M('iceL'), .16, .75, (0, 0, 1.5), (0, 0), 2); snowcap(.92, .32, 2)
@tower('ice-4-shatterfrost')
def f():
    base(M('stone'), M('stoneD'), 1.0, .3, 9); lathe([(.5, .3), (.3, .55), (.36, .72)], M('stone'), 8, sq=1); c = Vector((0, 0, 1.38)); ball(M('iceG'), .34, c, sub=3); rn = random.Random(4)
    for i in range(26):
        z = 1 - 2 * (i + .5) / 26; a = i * 2.39996; r = math.sqrt(1 - z * z); d = Vector((r * math.cos(a), r * math.sin(a), z)); aimed(crystal(M('ice' if i % 3 else 'iceL'), .15, rn.uniform(.75, 1.12), c + d * .18, (0, 0), i, 6, .5, .5), d)
    snowcap(.88, .32, 3)
@tower('ice-5-absolutezero')
def f():
    base(M('stone'), M('stoneD'), 1.12, .3, 12); lathe([(.86, .3), (.72, .62), (.78, .7), (.60, .74)], M('iceL'), 8, sq=1, bevel=.03); crystal(M('ice'), .44, 2.35, (0, 0, .55), (0, 0), 6, 8, .45, .9); cluster(M('iceL'), 6, .52, .22, 1.35, .6, 3, .12, .15); cluster(M('ice'), 8, .88, .17, .75, .26, 8, .38)
    ring(M('iceG'), .74, .035, (0, 0, 1.95), (.25, .12, 0)); ring(M('iceG'), .92, .022, (0, 0, 1.75), (-.2, .2, 0)); snowcap(1.0, .32, 5)
# ================================================================ FIRE
def lavabase(R=1.02, seed=0): base(M('basalt'), M('lava'), R, .3, 10, seed)
@tower('fire-0-kindler')
def f():
    lavabase(.95)
    for x, y, _, a in around(3, .55, 0, -PI / 2): tube(M('iron'), [(x * 1.25, y * 1.25, .28), (x * .75, y * .75, .7), (x * 1.05, y * 1.05, 1.02)], .075)
    lathe([(.3, .72), (.66, .88), (.80, 1.12), (.72, 1.12), (.55, .95)], M('brass'), 28); lathe([(.70, 1.02), (.6, 1.1)], M('lava')); tongue(M('fl'), .48, 1.4, (0, 0, 1.0), 1)
    for i, (x, y, _, a) in enumerate(around(5, .36)): tongue(M('fl'), .24, .8, (x, y, 1.02), i + 3, .15, a)
    tongue(M('flc'), .26, .8, (0, -.2, 1.03), 8)
@tower('fire-1-emberwhirl')
def f():
    lavabase(1.0, 2); lathe([(.55, .3), (.8, .55), (.82, .85), (.62, 1.02), (.7, 1.12), (.58, 1.12), (.5, 1.0)], M('basalt'), 24); ring(M('brass'), .82, .05, (0, 0, .7)); lathe([(.56, 1.0), (.5, 1.07)], M('lava'))
    for k in range(3): tube(M('fl'), [((.30 + .62 * t) * math.cos(t * 7.5 + k * 2.094), (.30 + .62 * t) * math.sin(t * 7.5 + k * 2.094), 1.02 + t * 1.15) for t in [i / 40 for i in range(41)]], .15, 4, lambda t: .35 + 1.2 * math.sin(PI * min(1, t * .95 + .05)) ** .8)
    tongue(M('flc'), .3, 1.1, (0, 0, 1.0), 2)
@tower('fire-2-skyfallbrazier')
def f():
    lavabase(1.05, 4)
    for x, y, _, a in around(4, .78, 0, PI / 4): o = box(M('basalt'), (.26, .3, 1.35), (x * .96, y * .96, .9), (0, 0, a), .04, .55); o = tube(M('brass'), [(x * .93, y * .93, 1.5), (x * .85, y * .85, 1.75), (x * .55, y * .55, 1.85)], .05)
    lathe([(.52, .3), (.46, .5)], M('lava')); ball(M('lava'), .55, (0, 0, 1.62)); rn = random.Random(3)
    for i in range(15): z = 1 - 2 * (i + .5) / 15; a = i * 2.4; r = math.sqrt(1 - z * z); rock(M('basalt'), .27, (.42 * r * math.cos(a), .42 * r * math.sin(a), 1.62 + .42 * z), i)
    for i in range(5): tongue(M('fl'), .22, .8, (.3 * math.cos(i * 1.26), .3 * math.sin(i * 1.26), 1.9), i, .1, i * 1.26)
@tower('fire-3-slagworks')
def f():
    lavabase(1.08, 6); z = wall(M('brick'), M('coal'), .28, [(.86, .28), (.82, .28), (.74, .26), (.62, .24)], 4, 10); lathe([(.36, z - .05), (.3, z + .55), (.38, z + .6), (.38, z + .7), (.26, z + .7)], M('iron'), 20); lathe([(.27, z + .62), (.2, z + .68)], M('lava')); tongue(M('fl'), .24, .6, (0, 0, z + .6), 3)
    ball(M('hot'), .34, (0, -.62, .66), (1, .75, .9)); ring(M('iron'), .37, .075, (0, -.86, .66), (PI / 2, 0, 0))
    for x in (-.17, 0, .17): tube(M('iron'), [(x, -.92, .36), (x, -.93, .96)], .025)
    for i, x in enumerate((-.1, .12)): tube(M('lava'), [(x, -.9, .42), (x * 1.6, -1.05, .3), (x * 2, -1.12, .05)], .075)
    for s in (-1, 1): tube(M('copper'), [(s * .7, -.2, .5), (s * 1.02, -.2, .75), (s * .85, -.1, 1.3), (s * .35, 0, 1.55)], .08)
@tower('fire-4-ashmaker')
def f():
    lavabase(1.02, 8); lathe([(.7, .28), (.62, .7), (.8, .82), (.84, 1.02), (.7, 1.05)], M('iron'), 24); ring(M('brass'), .84, .055, (0, 0, .92)); ring(M('lava'), .66, .05, (0, 0, .5))
    for i, (x, y, _, a) in enumerate(around(6, .56, 0, PI / 6)): lathe([(.15, 1.0), (.13, 1.3), (.2, 1.36), (.2, 1.44), (.13, 1.44)], M('copper'), 14, (x, y, 0)); tongue(M('fl'), .19, .85 + .15 * (i % 2), (x, y, 1.38), i)
    lathe([(.24, 1.0), (.2, 1.5), (.3, 1.58), (.3, 1.68), (.2, 1.68)], M('brass'), 18); tongue(M('fl'), .3, 1.1, (0, 0, 1.6), 9)
@tower('fire-5-pyroclastrod')
def f():
    lavabase(1.12, 9)
    for i, (x, y, _, a) in enumerate(around(7, .66)): rock(M('basalt'), .42, (x, y, .42), i + 20, (1, 1, 1.15))
    ball(M('lava'), .62, (0, 0, .4), (1, 1, .6)); tube(M('iron'), [(0, 0, .4), (0, 0, 1.0), (0, 0, 1.62)], .15); coil(M('brass'), .19, .04, .7, 1.45, 4)
    for x, y, _, a in around(5, 1, 0, -PI / 2): tube(M('gold'), [(.1 * x, .1 * y, 1.45), (.62 * x, .62 * y, 1.65), (.66 * x, .66 * y, 2.1), (.34 * x, .34 * y, 2.45)], .085, 4, lambda t: 1.2 - .85 * t)
    ball(M('hot'), .38, (0, 0, 2.0)); tongue(M('fl'), .5, 1.0, (0, 0, 1.85), 5)
    for i, (x, y, _, a) in enumerate(around(4, .85, 0, .6)): tongue(M('fl'), .17, .55, (x, y, .45), i, .1, a)
# ================================================================ EARTH
def sandbase(R=1.05, seed=0): base(M('sand'), M('sandD'), R, .3, 9, seed)
@tower('earth-0-seismicwave')
def f():
    sandbase(1.12); ring(M('amber'), .98, .04, (0, 0, .33)); lathe([(.86, .3), (.8, .5), (.62, .52)], M('sandD'), 8, sq=1, bevel=.03); ring(M('amber'), .66, .045, (0, 0, .54)); box(M('sand'), (.78, .78, .95), (0, 0, 1.12), (0, 0, .78), .08, .82); box(M('sandD'), (.92, .92, .22), (0, 0, .72), (0, 0, .78), .05); box(M('sandD'), (.8, .8, .2), (0, 0, 1.68), (0, 0, .78), .05)
    for a in (-PI / 4 - .005, -3 * PI / 4 - .005): d = Vector((math.cos(a), math.sin(a), 0)); c = d * .385 + Vector((0, 0, 1.18)); [ring(M('amber'), r, .028, c, (PI / 2, 0, a + PI / 2)) for r in (.12, .24)]
@tower('earth-1-fissure')
def f():
    sandbase(1.1, 3); ball(M('amber'), .5, (0, 0, .7), (.35, 1.4, 1.5))
    for s in (-1, 1):
        for i, (x, y, z, r) in enumerate(((.5, -.35, .6, .5), (.52, .3, .75, .55), (.42, -.05, 1.25, .46), (.34, .1, 1.72, .32), (.8, -.1, .45, .36))): rock(M('sand' if i % 2 else 'sandD'), r, (s * (x + .04), y, z), i + (7 if s > 0 else 40), (.8, 1, 1.15))
    bolt(M('amber'), (0, -1.12, .33), (0, -.2, .5), .05, 3, 5, .1)
@tower('earth-2-quicksand')
def f():
    sandbase(1.15, 5); 
    for i, (x, y, _, a) in enumerate(around(10, .92, 0, .2)): rock(M('sand' if i % 2 else 'sandD'), .33, (x, y, .5), i + 3, (1, 1, 1.0 + .25 * (i % 3 == 0)))
    lathe([(.84, .4), (.84, .72), (.62, .66), (.36, .52), (.12, .34), (.02, .3)], M('dune'), 32)
    for k in range(3): tube(M('sandD'), [((.8 - .72 * t) * math.cos(t * 6 + k * 2.09), (.8 - .72 * t) * math.sin(t * 6 + k * 2.09), .73 - .40 * t ** 1.3) for t in [i / 40 for i in range(41)]], .045, 3, lambda t: 1 - .6 * t)
    ball(M('amber'), .13, (0, 0, .42))
    for i, (x, y, _, a) in enumerate(around(3, .86, 0, PI / 2)): box(M('sand'), (.3, .22, 1.2), (x, y, 1.0), (.0, 0, a + PI / 2), .05, .7); box(M('amber'), (.1, .24, .34), (x, y, 1.15), (0, 0, a + PI / 2), .01)
@tower('earth-3-sandstorm')
def f():
    sandbase(1.05, 7); lathe([(.7, .3), (.5, .5), (.3, .54)], M('sandD'), 8, sq=1, bevel=.03); rn = random.Random(2)
    for k in range(2): tube(M('dune' if k else 'sand'), [((.16 + .78 * t ** 1.2) * math.cos(t * 25 + k * PI), (.16 + .78 * t ** 1.2) * math.sin(t * 25 + k * PI), .5 + t * 1.75) for t in [i / 110 for i in range(111)]], .115, 4, lambda t: .7 + .75 * t)
    for i in range(12): a = i * 2.4; h = .8 + i * .12; r = .5 + .055 * i; rock(M('sandD'), .07 + .05 * rn.random(), (r * 1.25 * math.cos(a), r * 1.25 * math.sin(a), h), i)
    ball(M('amber'), .2, (0, 0, .62))
@tower('earth-4-seismiceruption')
def f():
    sandbase(1.12, 9); lathe([(1.0, .28), (.82, .55), (.62, .95), (.46, 1.28), (.38, 1.32), (.3, 1.15)], M('sandD'), 9, sq=1, bevel=.05); lathe([(.36, 1.18), (.3, 1.26)], M('amber'))
    for i, (x, y, _, a) in enumerate(around(6, .8, 0, .4)): rock(M('sand'), .32, (x, y, .48), i + 60)
    for x, y, _, a in around(4, 1, 0, -PI / 2 + .35): tube(M('amber'), [(.38 * x, .38 * y, 1.3), (.56 * x, .56 * y, 1.08), (.75 * x, .75 * y, .7), (.98 * x, .98 * y, .36)], .05)
    for i in range(9): a = i * 2.4; r = .18 + .055 * i; rock(M('sand' if i % 2 else 'sandD'), .2 - .008 * i, (r * math.cos(a), r * math.sin(a), 1.55 + .1 * i), i + 5)
    tongue(M('amber'), .22, .8, (0, 0, 1.25), 1)
@tower('earth-5-quake')
def f():
    sandbase(1.18, 11); ring(M('amber'), .72, .05, (0, 0, .33))
    for i, (x, y, _, a) in enumerate(around(4, .84, 0, PI / 4)): box(M('sand'), (.36, .42, 1.75), (x, y, 1.12), (0, 0, a), .06, .62); box(M('sandD'), (.44, .5, .3), (x, y, .45), (0, 0, a), .05); box(M('amber'), (.40, .09, .6), (x * .985, y * .985, 1.15), (0, 0, a), .01, .85)
    rock(M('sandD'), .62, (0, 0, 1.55), 77, (1, 1, 1.05), 14); ring(M('amber'), .66, .045, (0, 0, 1.55), (.3, .2, 0)); ball(M('amber'), .42, (0, 0, 1.55)); rock(M('sand'), .24, (0, 0, 2.4), 5)
# ================================================================ POISON
def mossbase(R=1.02, seed=0): base(M('wood'), M('gooG'), R, .28, 10, seed); [ball(M('leaf'), .16, (x, y, .3), (1.3, 1.3, .5), .4, i) for i, (x, y, _, a) in enumerate(around(8, R - .1, 0, .2))]
@tower('poison-0-venombarb')
def f():
    mossbase(.95); ball(M('goo'), .55, (0, 0, .4), (1, 1, .6), .1)
    for i, (x, y, _, a) in enumerate(around(7, 1, 0, .3)): tube(M('thorn'), [(.25 * x, .25 * y, .4), (.62 * x, .62 * y, .85), (.70 * x, .70 * y, 1.3), (.45 * x, .45 * y, 1.75)], .14, 4, lambda t: 1.15 - 1.1 * t)
    tube(M('thorn'), [(0, 0, .4), (.08, 0, 1.2), (-.05, 0, 1.8), (.1, 0, 2.3)], .2, 4, lambda t: 1.1 - 1.05 * t); [ball(M('gooG'), .09, (.5 * x, -.1 + .5 * y, 1.0), sub=2) for x, y, _, a in around(5, 1, 0, .9)]
@tower('poison-1-blightspire')
def f():
    mossbase(1.0, 2)
    for k in range(3): tube(M('thorn' if k else 'purple'), [((.5 - .42 * t) * math.cos(t * 9 + k * 2.09), (.5 - .42 * t) * math.sin(t * 9 + k * 2.09), .25 + 2.2 * t) for t in [i / 50 for i in range(51)]], .19, 4, lambda t: 1.15 - .95 * t)
    for i in range(7): t = .12 + i * .115; a = i * 2.2 - 1.2; r = .72 - .5 * t; ball(M('goo'), .25 - .02 * i, (r * math.cos(a), r * math.sin(a), .3 + 2.1 * t), rough=.05)
    ball(M('gooG'), .15, (0, 0, 2.45))
@tower('poison-2-mirelobber')
def f():
    mossbase(1.05, 4); lathe([(.35, .28), (.78, .45), (.96, .85), (.88, 1.2), (.78, 1.3), (.92, 1.4), (.9, 1.48), (.74, 1.46), (.7, 1.3)], M('iron'), 28); ring(M('copper'), .97, .05, (0, 0, .85)); lathe([(.74, 1.3), (.7, 1.4)], M('goo'))
    for i, (x, y, r, z) in enumerate(((0, .1, .42, 1.5), (-.38, -.15, .26, 1.45), (.36, -.2, .3, 1.46), (.1, -.42, .19, 1.48), (.1, .1, .2, 1.98), (-.25, .1, .13, 2.15))): ball(M('goo'), r, (x, y, z))
    for a in (-2.2, -1.2, -.5): c, s = math.cos(a), math.sin(a); tube(M('goo'), [(.8 * c, .8 * s, 1.46), (.98 * c, .98 * s, 1.35), (1.0 * c, 1.0 * s, .95 + .1 * a)], .085, 4, lambda t: .8 + .5 * t)
@tower('poison-3-toxincreeper')
def f():
    mossbase(1.0, 6); tube(M('leaf'), [(.1, 0, .3), (-.22, 0, .8), (.2, 0, 1.2), (0, -.05, 1.6)], .2, 5, lambda t: 1.1 - .4 * t)
    for i, (x, y, _, a) in enumerate(around(7, 1, 0, .1)): tube(M('leaf'), [(.2 * x, .2 * y, .35), (.6 * x, .6 * y, .75), (.95 * x, .95 * y, .6), (1.0 * x, 1.0 * y, .85)], .11, 3, lambda t: 1.1 - .9 * t)
    for i, (x, y, _, a) in enumerate(around(7, .36, 0, -PI / 2)): o = ball(M('purple'), .36, (x * 1.15, y * 1.15, 1.8), (.5, .16, 1), .05, i); aimed(o, (x * 1.7, y * 1.7, .5))
    ball(M('goo'), .32, (0, -.02, 1.82), (1, 1, .8)); [ball(M('gooG'), .07, (.16 * x, .16 * y - .06, 2.06), sub=2) for x, y, _, a in around(5, 1)]
def skull(c, k, horn=True):
    x, y, z = c; ball(M('bone'), .42 * k, (x, y, z), (1, 1, .92), .05, 3); box(M('bone'), (.42 * k, .4 * k, .3 * k), (x, y - .16 * k, z - .33 * k), (0, 0, 0), .06 * k)
    for s in (-1, 1):
        ball(M('coal'), .135 * k, (x + s * .17 * k, y - .335 * k, z + .0 * k), (1, .8, 1.1)); ball(M('gooG'), .065 * k, (x + s * .17 * k, y - .43 * k, z)); 
        if horn: tube(M('bone'), [(x + s * .32 * k, y, z + .12 * k), (x + s * .72 * k, y, z + .15 * k), (x + s * .82 * k, y - .1, z + .55 * k)], .11 * k, 4, lambda t: 1.1 - 1.0 * t)
    for i in (-1, 0, 1): box(M('coal'), (.025 * k, .03, .16 * k), (x + i * .11 * k, y - .37 * k, z - .38 * k), (0, 0, 0), 0)
@tower('poison-4-carriontotem')
def f():
    mossbase(1.0, 8); lathe([(.3, .28), (.24, 1.4), (.2, 2.2)], M('wood'), 9, sq=1, bevel=.03); skull((0, -.12, .82), 1.15); skull((0, -.1, 1.5), .95); skull((0, -.08, 2.08), .78, True)
    for s in (-1, 1): tube(M('leaf'), [(s * .1, -.3, .3), (s * .55, -.3, .5), (s * .3, -.4, 1.15), (s * .5, -.1, 1.5)], .05); ball(M('goo'), .2, (s * .75, -.35, .35), (1, 1, .7))
@tower('poison-5-miasmavent')
def f():
    mossbase(1.12, 10); rn = random.Random(5)
    for i, (x, y, h, r) in enumerate(((0, .15, 1.35, .44), (-.55, -.25, .95, .36), (.56, -.2, 1.08, .34), (.05, -.62, .66, .28))): lathe([(r * 1.35, .25), (r, .25 + h * .5), (r * .78, .25 + h * .9), (r, .25 + h), (r * .8, .25 + h), (r * .6, .1 + h)], M('purple' if i % 2 == 0 else 'thorn'), 14, (x, y, 0)); lathe([(r * .75, .12 + h), (r * .7, .2 + h)], M('gooG'), 14, (x, y, 0)); [ball(M('goo'), r * q, (x + rn.uniform(-.1, .1), y, .25 + h + d), rough=.35, seed=i * 5 + j) for j, (q, d) in enumerate(((.62, .16), (.5, .42), (.3, .66)))]
# ================================================================ ELECTRICITY
def voltbase(R=1.0, seed=0): base(M('vstone'), M('stoneD'), R, .26, 10, seed); ring(M('steel'), R - .12, .06, (0, 0, .29)); lathe([(R - .2, .26), (R - .28, .4)], M('iron'), 28)
def arcs(c, R, n, seed=0, r=.03):
    rn = random.Random(seed)
    for i in range(n): a = 2 * PI * i / n + rn.uniform(-.3, .3) - .6; e = rn.uniform(-.35, .6); d = Vector((math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e))); bolt(M('volt'), Vector(c) + d * R * .35, Vector(c) + d * R, r, seed + i, 6, .16)
@tower('electricity-0-staticpost')
def f():
    voltbase(.92); lathe([(.3, .38), (.24, 1.5)], M('cer'), 16); coil(M('steel'), .32, .055, .5, 1.4, 7); lathe([(.4, 1.45), (.44, 1.52), (.3, 1.6)], M('gold')); ball(M('gold'), .42, (0, 0, 1.92)); arcs((0, 0, 1.92), 1.0, 6, 3)
@tower('electricity-1-stormcrown')
def f():
    voltbase(1.0, 2); z = wall(M('vstone'), M('stoneD'), .38, [(.6, .3), (.56, .3), (.54, .28)], 5, 7); lathe([(.55, z), (.78, z + .12), (.8, z + .26), (.6, z + .28)], M('gold'), 28); ball(M('volt'), .24, (0, 0, z + .6))
    for i, (x, y, _, a) in enumerate(around(7, 1, 0, -PI / 2)): tube(M('gold'), [(.72 * x, .72 * y, z + .2), (.92 * x, .92 * y, z + .5), (.86 * x, .86 * y, z + .85), (.74 * x, .74 * y, z + 1.1)], .1, 4, lambda t: 1.15 - t); bolt(M('volt'), (.15 * x, .15 * y, z + .6), (.82 * x, .82 * y, z + .8), .024, i, 5, .16)
@tower('electricity-2-arcweaver')
def f():
    voltbase(1.12, 4)
    for s in (-1, 1): lathe([(.24, .3), (.18, 1.5)], M('cer'), 14, (s * .66, 0, 0)); coil(M('steel'), .26, .06, .42, 1.4, 6, (s * .66, 0)); ball(M('gold'), .3, (s * .66, 0, 1.78)); lathe([(.3, 1.42), (.32, 1.5), (.2, 1.56)], M('gold'), 16, (s * .66, 0, 0))
    for i in range(4): bolt(M('volt'), (-.5, -.12, 1.75 + .06 * i), (.5, -.12, 1.8 - .07 * i), .036, i + 2, 7, .16)
    tube(M('volt'), [(-.6, 0, 1.95), (-.3, 0, 2.4), (.3, 0, 2.4), (.6, 0, 1.95)], .03); lathe([(.34, .3), (.3, .62), (.12, .7)], M('gold')); bolt(M('volt'), (0, 0, .7), (0, -.1, 1.7), .035, 9, 6, .12)
@tower('electricity-3-thunderspike')
def f():
    voltbase(1.02, 6); 
    for i in range(5): R = .72 - .1 * i; lathe([(R * .55, .38 + i * .24), (R, .44 + i * .24), (R, .52 + i * .24), (R * .5, .6 + i * .24)], M('cer' if i % 2 else 'copper'), 26)
    lathe([(.22, 1.5), (.27, 1.65), (.1, 2.2), (.01, 2.75)], M('gold'), 4, sq=1, bevel=.02); ring(M('volt'), .5, .03, (0, 0, 1.75), (.2, .1, 0)); arcs((0, 0, 1.75), .95, 6, 7, .028)
@tower('electricity-4-coildynamo')
def f():
    voltbase(1.08, 8); c = (0, 0, 1.38)
    for s in (-1, 1): box(M('iron'), (.2, .34, 1.1), (s * .82, .05, .8), (0, 0, 0), .04, .7)
    ring(M('gold'), .74, .17, c, (PI / 2, 0, 0))
    for i in range(14): a = 2 * PI * (i + .5) / 14; ring(M('steel'), .205, .042, (.74 * math.cos(a), 0, 1.38 + .74 * math.sin(a)), (0, PI / 2, 0) if False else (PI / 2, a + PI / 2, 0) if False else (0, -a + PI / 2 - PI / 2, 0), 18)
    ball(M('volt'), .24, c)
    for i in range(6): a = i * PI / 3 + .3; bolt(M('volt'), c, (.6 * math.cos(a), -.06, 1.38 + .6 * math.sin(a)), .035, i, 5, .14)
@tower('electricity-5-capacitorbank')
def f():
    voltbase(1.18, 10)
    for i, (x, y, _, a) in enumerate(around(6, .76, 0, -PI / 2)): lathe([(.25, .34), (.25, .5), (.2, .52)], M('gold'), 18, (x, y, 0)); lathe([(.21, .5), (.21, 1.3)], M('volt'), 16, (x, y, 0)); [ring(M('iron'), .225, .035, (x, y, .68 + .22 * k), n=18) for k in range(3)]; lathe([(.26, 1.26), (.26, 1.42), (.12, 1.48), (.1, 1.6)], M('gold'), 18, (x, y, 0)); bolt(M('volt'), (x, y, 1.6), (.28 * x, .28 * y, 2.15), .028, i, 5, .15)
    lathe([(.36, .3), (.26, 1.7)], M('cer'), 18); coil(M('steel'), .36, .06, .6, 1.65, 7, R2=.3); ball(M('gold'), .4, (0, 0, 2.12)); arcs((0, 0, 2.15), .8, 5, 4, .026)
# ================================================================ BEAM
def marbase(R=1.0, n=10): lathe([(R, 0), (R, .16), (R - .1, .2), (R - .12, .32), (R - .2, .34)], M('marble'), 32); ring(M('beam'), R - .1, .03, (0, 0, .21)); 
def glowlens(c, r, d=(0, -.8, .25)): c = Vector(c); d = Vector(d).normalized(); aimed(lathe([(r * .7, -.22), (r * 1.08, 0), (r * 1.12, .1), (r * .95, .12)], M('gold'), 28, c), d); aimed(ball(M('white'), r * .9, c + d * .06, (1, 1, .35)), d)
@tower('beam-0-spotlamp')
def f(): marbase(.9); lathe([(.36, .32), (.24, .5), (.2, 1.15), (.34, 1.3)], M('marble'), 12, sq=1); ball(M('teal'), .48, (0, .05, 1.72)); glowlens((0, -.26, 1.74), .42); lathe([(.12, 2.12), (.05, 2.4)], M('gold'), loc=(0, .08, 0))
@tower('beam-1-arclight')
def f():
    marbase(.98); lathe([(.42, .32), (.26, .55), (.3, .95), (.4, 1.02)], M('marble'), 20)
    for s in (-1, 1): tube(M('marble'), [(s * .15, 0, .95), (s * .85, 0, 1.0), (s * .98, 0, 1.75), (s * .4, 0, 2.35)], .15, 5, lambda t: 1.15 - .9 * t); tube(M('gold'), [(s * .3, -.12, 1.0), (s * .82, -.14, 1.12), (s * .9, -.12, 1.7)], .035)
    ball(M('white'), .36, (0, 0, 1.65)); ring(M('beam'), .52, .03, (0, 0, 1.65), (.35, 0, 0))
@tower('beam-2-prismlance')
def f():
    marbase(1.0); lathe([(.5, .32), (.34, .5), (.42, .62)], M('gold'), 6, sq=1)
    for x, y, _, a in around(3, 1, 0, PI / 6): tube(M('marble'), [(.85 * x, .85 * y, .3), (.7 * x, .7 * y, .9), (.42 * x, .42 * y, 1.2)], .1, 4, lambda t: 1.2 - .5 * t)
    m = mat('prism', (.20, 1, .62), .05, 0, .9, (.15, 1, .7), .05, 2, coat=1, edge=1); crystal(m, .4, 1.95, (0, 0, .6), (0, 0), 1, 3, .4, .8)
    for i, c in enumerate(((1, .15, .25), (1, .8, .1), (.2, .5, 1))): crystal(glow('p%d' % i, c, 5), .1, .5, ((i - 1) * .55, -.35, 1.0 + .25 * (i % 2)), (0, (i - 1) * .35), i, 4)
@tower('beam-3-focalarray')
def f():
    marbase(1.08); lathe([(.4, .32), (.2, .55), (.2, .95), (.3, 1.02)], M('marble'), 20); ball(M('white'), .27, (0, 0, 1.42))
    for i, (x, y, _, a) in enumerate(around(5, .86, 0, PI / 2)): tube(M('gold'), [(x * .85, y * .85, .3), (x * 1.05, y * 1.05, .8), (x, y, 1.35)], .055); d = (-x, -y, .12); aimed(lathe([(.1, -.12), (.33, 0), (.37, .1), (.33, .1), (.12, .0)], M('marble'), 24, (x, y, 1.42 + .1 * (y > 0))), d); aimed(ball(M('mirror'), .31, (x * .93, y * .93, 1.44 + .1 * (y > 0)), (1, 1, .12)), d); tube(M('beam'), [(x * .9, y * .9, 1.44), (0, 0, 1.42)], .022)
@tower('beam-4-starcutter')
def f():
    marbase(1.05); lathe([(.46, .32), (.24, .6), (.24, .85), (.36, .95)], M('marble'), 8, sq=1); c = Vector((0, 0, 1.6)); tilt = Vector((0, -.85, .52)).normalized(); u = Vector((1, 0, 0)); v = tilt.cross(u)
    for i in range(8): a = i * PI / 4 + PI / 2; d = u * math.cos(a) + v * math.sin(a); L = .98 if i % 2 == 0 else .6; aimed(crystal(M('beam') if i % 2 else M('gold'), .15, L, c + d * .12, (0, 0), i, 4, .75, .8), d)
    o = ring(M('marble'), .62, .075, (0, 0, 0)); o.location = c; aimed(o, tilt); ball(M('white'), .27, c + tilt * .08)
@tower('beam-5-auroralance')
def f():
    marbase(1.15); lathe([(.72, .32), (.5, .55), (.52, .7), (.3, .95), (.24, 1.35), (.36, 1.48), (.36, 1.56), (.2, 1.6)], M('marble'), 12, sq=1, bevel=.03); ring(M('gold'), .53, .05, (0, 0, .7)); ring(M('gold'), .37, .045, (0, 0, 1.52)); m = mat('prism', (.20, 1, .62), .05, 0, 1.2, (.15, 1, .7), .05, 2, coat=1, edge=1); crystal(m, .24, 1.25, (0, 0, 1.55), (0, 0), 2, 6, .55)
    for x, y, _, a in around(4, .78, 0, PI / 4): lathe([(.13, .3), (.1, .9), (.14, .95), (.01, 1.25)], M('marble'), 10, (x, y, 0))
    for k, col in enumerate(((.15, 1, .6), (.35, .55, 1), (.75, .3, 1))): tube(glow('au%d' % k, col, 5), [((.66 + .22 * math.sin(t * 5 + k)) * math.cos(t * 6.6 + k * 2.09), (.66 + .22 * math.sin(t * 5 + k)) * math.sin(t * 6.6 + k * 2.09), .95 + 1.35 * t) for t in [i / 40 for i in range(41)]], .05, 3, lambda t: .3 + 1.2 * math.sin(PI * t))
# ================================================================ shared wall piece
@tower('bulwark')
def f():
    base(M('stone'), M('stoneD'), 1.12, .3, 12); z = wall(M('stone'), M('stoneD'), .28, [(.95, .36), (.93, .36), (.92, .34)], 2, 9); ring(M('iron'), .96, .07, (0, 0, .66)); ring(M('iron'), .95, .07, (0, 0, 1.28)); [box(M('stone'), (.34, .26, .34), (x, y, z + .16), (0, 0, a + PI / 2), .04) for x, y, _, a in around(7, .8, 0, -PI / 2)]
    box(M('brass'), (.52, .1, .62), (0, -1.0, .98), (-.04, 0, 0), .05, 1); ball(M('brass'), .16, (0, -1.07, 1.0), (1, .6, 1))

if __name__ == '__main__':
    out = sys.argv[1]; ids = sys.argv[2:] or list(T); os.makedirs(out, exist_ok=True)
    for i in ids: reset(int(os.environ.get('PX', 256)), int(os.environ.get('SPP', 48))); T[i](); shoot(os.path.join(out, i + '.png')); print(i, flush=True)
