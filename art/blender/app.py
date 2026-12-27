"""SURI app art (lesson sections, streak flame, journey door, empty states). Same rig and materials as games.py."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from games import *
import games as G
A = math.radians
def s_grammar():
    r = empty((0, 0, 1.28), (A(-10), 0, A(-24))); box((1.95, .62, 2.5), m="teal", r=.1, par=r); box((1.86, .5, 2.36), (.09, .0, 0), "cream", .04, par=r); box((.2, .66, 2.5), (-.94, 0, 0), "forest", .08, par=r)
    box((1.95, .1, 2.5), (0, -.28, 0), "teal", .05, par=r); text("Aa", .98, (.08, -.35, .16), m="cream", par=r, d=.04); box((1.0, .03, .1), (.08, -.35, -.62), "lime", .02, par=r)
def s_words():
    for t, c, l, z, s in (("W", "orange", (-.62, .1, .82), 14, 1.6), ("ö", "green", (.95, -.35, .62), -16, 1.2), ("rt", "gold", (.36, .3, 1.86), -6, 1.05)):
        e = empty(l, (0, 0, A(z))); box((s, s, s), m=c, r=.18 * s / 1.3, par=e); text(t, s * .62, (0, -s / 2 - .01, .02), m="white" if c != "gold" else "forest", par=e, d=.03)
def s_cards():
    for i, (c, a, x) in enumerate((("sage", 20, -.62), ("gold", 2, 0), ("orange", -18, .62))):
        e = empty((x, -.24 * i, 1.14 - abs(x) * .16), (A(-10), A(-a), 0)); box((1.4, .12, 1.95), m=c, r=.11, par=e)
        if i == 2: extrude2d(star(.42, .2), .08, "cream", (0, -.07, .1), (A(90), 0, 0), .03, par=e)
def s_stories():
    r = empty((0, 0, .22), (A(24), 0, A(-10))); box((3.0, 2.05, .12), m="red", r=.06, par=r)
    for s in (-1, 1):
        n = 10; p = [(s * 1.42 * i / n, .1 + .36 * math.sin(math.pi * (i / n) ** .62) * (1 - .35 * i / n)) for i in range(n + 1)]; q = p + [(s * 1.42, .08), (0, .08)]
        if s > 0: q = q[::-1]
        extrude2d(q, 1.86, "cream", (0, .93, 0), (A(90), 0, 0), .02, par=r)
        for k in range(3): box((.86, .07, .03), (s * .74, .45 - .36 * k, .475 - .0 * k), "sage", .01, (0, s * A(5), 0), par=r)
    box((.2, .5, .04), (.34, -1.16, .1), "lime", .02, par=r); extrude2d(star(.36, .17), .14, "gold", (.1, .5, 1.5), (A(76), 0, A(8)), .04)
def s_ubung():
    p = empty((.1, .35, .14), (0, 0, A(-12))); box((2.3, 2.5, .24), m="cream", r=.08, par=p); box((2.3, .4, .26), (0, 1.06, 0), "teal", .07, par=p)
    for i, w in enumerate((1.7, 1.5, .9)): box((w, .13, .04), (-(1.7 - w) / 2, .5 - .46 * i, .13), "sage", .02, par=p)
    r = empty((.35, -.35, 1.32), (A(-34), A(38), A(12))); cyl(.23, 1.9, (0, 0, .15), "gold", b=.03, par=r, v=6); cyl(.24, .2, (0, 0, 1.2), "steel", b=.02, par=r, metal=.8); cyl(.23, .3, (0, 0, 1.45), "pink", b=.08, par=r)
    lathe([(0, -1.32), (.05, -1.24), (.23, -.8), (0, -.79)], "cream", par=r); lathe([(0, -1.4), (.035, -1.32), (.07, -1.2), (0, -1.18)], "dark", par=r)
def bubble(w, h, m, loc, rot, tail, par=None):
    e = empty(loc, rot); box((w, .5, h), m=m, r=.24, par=e); extrude2d([(-.22, .1), (.24, .1), (tail * .34, -.42)], .3, m, (tail * w * .26, .15, -h / 2), (A(90), 0, 0), .05, par=e); return e
def s_dialog():
    a = bubble(2.0, 1.3, "sage", (.45, .4, 2.12), (A(-6), 0, A(-14)), 1); 
    for i in range(3): ball(.14, (-.45 + .45 * i, -.27, 0), "forest", par=a)
    b = bubble(2.0, 1.25, "orange", (-.4, -.5, 1.02), (A(-6), 0, A(12)), -1); box((1.2, .05, .14), (0, -.27, .18), "cream", .02, par=b); box((.8, .05, .14), (-.2, -.27, -.16), "cream", .02, par=b)
def s_pre():
    r = empty((0, 0, 1.36), (A(-12), 0, A(-18))); box((2.0, .2, 2.6), m="wood", r=.12, par=r); box((1.72, .08, 2.2), (0, -.12, -.08), "cream", .04, par=r); box((.86, .22, .36), (0, -.14, 1.18), "steel", .08, par=r, metal=.8)
    for i in range(3):
        z = .55 - .62 * i; box((.36, .06, .36), (-.5, -.17, z), "green" if i < 2 else "sage", .06, par=r); box((.78, .04, .12), (.24, -.17, z), "sage", .02, par=r)
        if i < 2: tube([(-.6, -.22, z), (-.53, -.22, z - .08), (-.53, -.22, z - .08), (-.4, -.22, z + .1)], .03, "white", par=r)
def s_exam():
    r = empty((0, 0, 1.45), (A(16), A(-6), A(-26))); cyl(.84, .66, (0, 0, -.34), "forest", b=.07, par=r); box((2.3, 2.3, .15), (0, 0, .06), "forest", .06, (0, 0, A(45)), par=r); cyl(.14, .1, (0, 0, .17), "gold", b=.03, par=r)
    tube([(0, 0, .2), (.5, -.5, .22), (1.0, -1.0, .2), (1.12, -1.12, -.05), (1.12, -1.12, -.6)], .045, "gold", par=r); cyl(.12, .5, (1.12, -1.12, -.82), "gold", b=.04, par=r)
def crom(P, n=8):  # smooth closed outline through the points
    o = []; L = len(P)
    for i in range(L):
        a, b, c, d = P[i - 1], P[i], P[(i + 1) % L], P[(i + 2) % L]
        for k in range(n): t = k / n; o.append(tuple(.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t ** 3) for q in (0, 1)))
    return o
FL = [(0, 0), (.62, .1), (1.0, .55), (1.02, 1.12), (.72, 1.66), (.42, 2.1), (.3, 2.66), (-.02, 2.3), (-.2, 1.78), (-.42, 1.5), (-.62, 1.96), (-.96, 1.36), (-1.04, .72), (-.66, .12)]
def flame(t=1):
    k = max(.02, back(seg(t, 0, .7))); w = math.sin(t * 17) * .13 * (1 - t); r = empty((0, .1, .1), (A(82), w, A(-10))); r.scale = (k * (1 - w), k * (1 + w), k)
    for sc, y, z, c, d, em in ((1, 0, 0, "orange", .62, .12), (.6, .12, .24, "gold", .5, .25), (.3, .2, .46, "cream", .36, .3)):
        e = empty((0, y, z)); e.parent = r; q = sc * (1 + (.12 * math.sin(t * 25 + sc * 9) * (1 - t)))
        flat(crom([(x * sc, yy * q) for x, yy in FL]), d, c, b=.2 * sc + .02, par=e, off=0, emit=em)
def heart():
    h = [(0, .52), (.34, .86), (.76, .9), (1.08, .6), (1.06, .14), (.68, -.42), (.18, -.94)]; p = crom(h + [(-x, y) for x, y in h[:0:-1]])
    r = empty((-.1, .2, 1.5), (A(80), 0, A(-14))); flat(p, .84, "red", b=.3, par=r, off=0); r2 = empty((1.12, -.75, .52), (A(82), 0, A(12))); flat([(x * .32, y * .32) for x, y in p], .3, "pink", b=.1, par=r2, off=0)
def doc(t=1):
    r = empty((0, 0, 1.62), (A(-9), 0, A(-16))); box((2.0, .14, 2.62), m="cream", r=.09, par=r); u = seg(t, .08, .85); z = 1.2 - 2.4 * u
    for i, w in enumerate((.9, 1.5, 1.35, 1.5, 1.0)):
        zi = .92 - .44 * i; d = zi > z - .02 and t > .08; box((w, .06, .15), (-(1.5 - w) / 2, -.09, zi), ("green" if i in (0, 3) else "teal") if d else "sage", .03, par=r)
    if t < .93: box((2.5, .34, .09), (0, -.1, z), "lime", .04, par=r, emit=1.6)
    for x in (-1, 1):
        for q in (-1, 1): box((.42, .16, .1), (x * 1.14, -.1, q * 1.5), "forest", .03, par=r); box((.1, .16, .42), (x * 1.3, -.1, q * 1.34), "forest", .03, par=r)
def gate():
    r = empty((0, 0, 0), (0, 0, A(-24))); box((3.3, 1.3, .16), (0, 0, .08), "sage", .04, par=r)
    for i in range(6):
        for y in (-.38, .38): x = -1.35 + .54 * i; cyl(.12, 1.35, (x, y, .86), "cream", b=.02, par=r, v=40); box((.32, .32, .1), (x, y, .2), "cream", .02, par=r); box((.32, .32, .1), (x, y, 1.55), "cream", .02, par=r)
    box((3.2, 1.2, .3), (0, 0, 1.75), "cream", .03, par=r); box((3.34, 1.3, .1), (0, 0, 1.95), "gold", .03, par=r); box((1.9, .95, .34), (0, 0, 2.17), "cream", .03, par=r)
    for i in range(3): box((.62, .1, .2), (-.64 + .64 * i, -.5, 2.17), ("dark", "red", "gold")[i], .02, par=r)
    cyl(.05, .7, (0, 0, 2.66), "steel", b=.01, par=r, metal=.8); extrude2d([(0, 0), (.72, .02), (.7, .4), (0, .42)], .04, "lime", (.03, .02, 2.6), (A(90), 0, 0), .01, par=r)
def door(t=0, locked=False):
    r = empty((0, .2, 0), (0, 0, A(-20))); fr, dr = ("steel", "sage") if locked else ("cream", "orange"); box((2.3, 1.1, .2), (0, 0, .1), "forest" if not locked else "steel", .05, par=r)
    for x in (-.82, .82): box((.26, .5, 2.7), (x, .1, 1.5), fr, .06, par=r)
    box((1.9, .5, .28), (0, .1, 2.86), fr, .07, par=r); box((1.44, .06, 2.56), (0, .28, 1.46), "forest" if locked else "lime", .01, par=r, emit=0 if locked else .9 * min(1, t * 2) + .05)
    h = empty((-.68, -.05, 0), (0, 0, A(-104 * out(t)))); h.parent = r; box((1.36, .16, 2.52), (.68, 0, 1.46), dr, .05, par=h)
    for z in (.95, 2.05): box((.9, .06, .8), (.68, -.1, z), dr, .05, par=h)
    if not locked: ball(.1, (1.16, -.16, 1.42), "gold", par=h, metal=.8, rough=.2)
    else: box((.72, .3, .62), (.68, -.28, 1.4), "gold", .1, par=h); tube([(.48, -.28, 1.66), (.48, -.28, 1.95), (.58, -.28, 2.08), (.68, -.28, 2.1), (.78, -.28, 2.08), (.88, -.28, 1.95), (.88, -.28, 1.66)], .055, "forest", par=h); cyl(.08, .08, (.68, -.44, 1.42), "forest", (A(90), 0, 0), .02, par=h)
ST = dict(s_grammar=s_grammar, s_words=s_words, s_cards=s_cards, s_stories=s_stories, s_ubung=s_ubung, s_dialog=s_dialog, s_pre=s_pre, s_exam=s_exam, flame=flame, heart=heart, doc=doc, gate=gate, door_lock=lambda: door(0, True), door_shut=door)
SQ = dict(flame_in=(16, flame), doc_scan=(18, doc), door_open=(14, door))
def main():
    a = sys.argv[1:]; size = int(a[2]); sm = int(a[3])
    for k in (list(ST) + list(SQ) if a[0] == "all" else a[0].split(",")):
        if k in ST: s = scene(size, sm); ST[k](); shot(s, f"{a[1]}/{k}.png")
        else:
            n, f = SQ[k]
            for i in range(n): s = scene(min(size, 340), min(sm, 28)); f(i / (n - 1)); shot(s, f"{a[1]}/{k}_{i:02d}.png")
if __name__ == "__main__": main()
