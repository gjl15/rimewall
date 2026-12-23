"""The dragon hides, as procedural maths in the bind pose. bake.py turns them into 4K maps once; film.py reads the maps.
POLISH=1 bakes the close-up hide: smaller scales, smallest on the head, each a smooth pillow that can hold a reflection."""
import os
POLISH = os.environ.get('POLISH') == '1'
def coords(g):
    R = g.attr('rest'); return R, g.xyz(R)
def skin(g):
    R, (x, y, z) = coords(g); zone, fin, _ = g.xyz(g.attr('kind')); uvx = g.xyz(g.attr('ruv'))[0]
    wob = g.vm('SUBTRACT', g.noise(R, .55, 2.0, color=True), (.5, .5, .5)); W = g.vm('ADD', R, g.scale(wob, .8)); wx, wy, wz = g.xyz(W); LW = g.vec(wx, wy, wz * .62)   # scales longer than they are wide, along the body
    m1 = g.noise(R, .42, 4.0); m2 = g.noise(R, 1.6, 5.0, .6); fm = g.smooth(.2, .8, fin + (m1 - .5) * .6); dors, flank, belly = g.objc('dorsal'), g.objc('flank'), g.objc('belly')
    col = g.mix(g.smooth(.40, .56, zone), g.mix(g.smooth(.08, .5, zone + (m2 - .5) * .25), dors, flank), g.mix(g.smooth(.62, .86, zone), flank, belly)); col = g.mul(col, m1 * .7 + m2 * .55 + .42)
    if POLISH: fm = g.smooth(.2, .8, fin + (m1 - .5) * .5 + g.smooth(9.0, 12.5, z)); s1, s2, pil = 2.7, 6.4, lambda e: 1.0 - (1.0 - g.math('DIVIDE', e, .30).sat()) ** 2.2
    else: s1, s2 = 1.75, 3.9
    dome = lambda s: (1.0 - g.voro(LW, s, 'F1', .9) * 1.15).max(0.0); e1, e2 = g.voro(LW, s1, 'DISTANCE_TO_EDGE', .9), g.voro(LW, s2, 'DISTANCE_TO_EDGE', .9)
    h1 = g.smooth(.0, .13, e1) * .55 + dome(s1) * .55; h2 = g.smooth(.0, .15, e2) * .55 + dome(s2) * .55; tone = g.xyz(g.voro(LW, s1, 'F1', .9, 'Color'))[0]
    if POLISH: h1, h2 = pil(e1) * .95 + tone * .10, pil(e2) * .60
    keel = g.noise(g.vec(wx * 5.0, wy * 5.0, wz * .9), 1.0, 3.0); micro = g.noise(R, 22.0, 3.0, .6); hs = g.mix(fm, h1 + keel * .16, h2); seam = 1.0 - g.smooth(.0, .055, g.mix(fm, e1, e2))
    pl = g.smooth(.66, .76, zone); pf = (uvx * 16.0).fract(); hp = g.smooth(.0, .10, pf) * (.75 + pf * .5) * g.smooth(1.0, .95, pf); H = g.mix(pl, hs, hp * 1.25 + m2 * .16); sm = g.mix(pl, seam, 1.0 - g.smooth(.0, .07, pf))
    col = g.mul(col, g.mix(pl, tone * .5 + .75, 1.0)); col = g.mix(sm * .72, col, g.mul(col, .22)); wrinkle = g.noise(g.vec(x * 1.2, y * 1.2, z * 4.5), 1.0, 4.0, .6)
    # the Siege Drake: a cooled crust over a live fire. Cracks of two sizes, open on the belly, throat, flank and joints
    cw = g.vm('ADD', R, g.scale(g.vm('SUBTRACT', g.noise(R, 1.1, 4.0, .6, color=True), (.5, .5, .5)), 1.5)); cx, cy, cz = g.xyz(cw); CV = g.vec(cx, cy, cz * .55); c1, c2 = g.voro(CV, .55, 'DISTANCE_TO_EDGE'), g.voro(CV, 1.35, 'DISTANCE_TO_EDGE'); ax = g.vec(x.abs(), y, z); jm = 0
    for q, r in (((7.05, 1.5, 4.34), 1.3), ((13.02, 1.5, 6.01), 1.1), ((1.6, 1.5, 4.9), 1.6)): jm = g.smooth(r, .0, g.vm('DISTANCE', ax, q, out=1)) + jm
    under = g.smooth(.30, .72, zone) * g.smooth(-8.0, -1.0, z) * g.smooth(13.4, 11.2, z); area = (under + jm * .8).sat() * g.smooth(.34, .62, g.noise(R, .33, 3.0) + under * .24); wide = area * .042 + .003
    hot = (1.0 - g.math('DIVIDE', c1, wide * 1.6).sat()) ** 1.4 + (1.0 - g.math('DIVIDE', c2, wide * .7).sat()) ** 1.6 * .5; halo = (1.0 - g.math('DIVIDE', c1, wide * 7.0).sat()) ** 2.0
    if POLISH: return col, ((g.mix(pl, h1 * (1.0 - fm) + h2 * fm, hp * 1.05) + micro * .012 + keel * .05) * .8).sat(), (hot * area + sm * pl * area * .25).sat(), (halo * area).sat()
    return col, ((H + micro * .07 + wrinkle * .22) * .6).sat(), (hot * area + sm * pl * area * .4).sat(), (halo * area).sat()
def membrane(g):
    R, _ = coords(g); u, v, _ = g.xyz(g.attr('ruv')); pv = v.fract(); pan = v.floor(); a, b = g.objc('mem'), g.objc('mem2')
    n1 = g.noise(R, .8, 5.0, .6); q = g.vec(pv * 4.2 + pan * 17.3, u * 1.1, pan * 3.1); qw = g.vm('ADD', q, g.scale(g.noise(q, 2.0, 3.0, color=True), .35)); v1, v2 = g.voro(qw, 1.5, 'DISTANCE_TO_EDGE'), g.voro(qw, 4.6, 'DISTANCE_TO_EDGE')
    vein = ((1.0 - g.smooth(.004, .035, v1)) * .9 + (1.0 - g.smooth(.004, .05, v2)) * .4).sat() * g.smooth(.02, .12, u); edge = (g.smooth(.10, .0, pv) + g.smooth(.90, 1.0, pv)).sat(); crease = g.noise(g.vec(pv * 26.0 + pan * 11.0, u * 2.4, 0.0), 1.0, 5.0, .62); mott = g.noise(R, 2.6, 5.0, .65)
    c = g.mul(g.mix((1.0 - pv * .5) * (1.0 - u * .45), b, a), n1 * .8 + crease * .4 + mott * .5 + .15); c = g.mix(vein * .55 + edge * .4, c, g.mul(b, .55)); return c, (crease * .4 + vein * .3 + n1 * .25 + mott * .2).sat(), (vein * .7 + edge * .5).sat(), (mott * .7 + n1 * .3).sat()
def horn(g):
    R, _ = coords(g); u = g.xyz(g.attr('ruv'))[0]; n = g.noise(R, 3.0, 5.0, .6); ring = (u * 62.0 + n * 5.0).sin() * .5 + .5; gr = g.noise(g.vm('MULTIPLY', R, (7.0, 7.0, 1.2)), 1.0, 4.0)
    return g.mul(g.mix(g.smooth(.05, .9, u + (n - .5) * .3), g.mul(g.objc('dorsal'), 1.2), g.objc('bone')), ring * .22 + gr * .4 + .62), (ring * .4 + gr * .5).sat(), 0.0, 0.0
def mouth(g):
    R, (x, y, z) = coords(g); th = g.smooth(15.4, 13.8, z); n = g.noise(R, 9.0, 4.0); return g.mul(g.mix(th, (.33, .07, .07), (.05, .01, .01)), n * .7 + .6), n, th * th, 0.0
def eye(g):
    R, (x, y, z) = coords(g); d = g.vm('NORMALIZE', g.vec(x.abs() - .5, y - .33, z - 15.5)); dx, dy, dz = g.xyz(d); r = g.math('SQRT', dy * dy + dz * dz); fib = g.noise(g.vec(g.math('ARCTAN2', dy, dz) * 9.0, r * 1.6, 0.0), 1.0, 4.0, .7)
    pup = g.smooth(.17, .09, dz.abs() + dy.abs() * .10) * g.smooth(.78, .62, dy.abs()); iris = g.smooth(.92, .80, r); c = g.mul(g.objc('eye'), fib * 1.3 + .3); c = g.mix(g.smooth(.25, .7, r), g.mul(c, 1.0), g.cmul(c, (.9, .55, .4))); c = g.mix(iris, (.10, .05, .03), c); return g.mix(pup, c, (.004, .003, .003)), 0.5, 1.0 - pup, 0.0
def rime(g):
    """frost threshold, frost relief, ember field"""
    R, _ = coords(g); n = g.noise(R, 1.5, 5.0, .6); nf = g.noise(R, 9.0, 3.0); cr = g.voro(R, 5.0, 'DISTANCE_TO_EDGE'); return (n * .62 - (nf - .5) * .15).sat(), ((g.smooth(.0, .12, cr) + nf * .6) * .6).sat(), g.smooth(.60, .70, g.noise(R, 1.9, 5.0, .65, .5))
KIND = [skin, eye, membrane, mouth, horn]
