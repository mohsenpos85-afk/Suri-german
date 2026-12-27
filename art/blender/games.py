"""SURI game art. One lighting rig and one clay material for every object.
Run: python games.py <name|all> <out_dir> [size] [samples]   (needs the bpy module or Blender's Python)
Sequences: vj_hit, zk_open, trophy."""
import bpy, math, sys, os
from mathutils import Vector
FONT = os.environ.get("SURI_FONT", "")
P = dict(lime="C8F31D", forest="26351F", sage="B9CC9E", cream="F6EDDC", orange="F3701B", red="D63D42", blue="3A86E8", pink="DB4F98",
         green="2BA45C", teal="138A94", gold="F4B21C", purple="7F56D6", white="FFFFFF", wood="C98A4B", dark="1A1F18", water="6DB9DC", steel="C9CFD2")
def lin(h):
    c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]
_m = {}
def mat(name, rough=.32, metal=0, emit=0, alpha=1):
    k = (name, rough, metal, emit, alpha)
    if k in _m: return _m[k]
    m = bpy.data.materials.new(str(k)); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = lin(P[name]); b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
    b.inputs["Coat Weight"].default_value = .35 if not metal else 0; b.inputs["Coat Roughness"].default_value = .15
    if emit: b.inputs["Emission Color"].default_value = lin(P[name]); b.inputs["Emission Strength"].default_value = emit
    if alpha < 1: b.inputs["Alpha"].default_value = alpha
    _m[k] = m; return m
def put(o, m, par=None):
    o.data.materials.clear(); o.data.materials.append(m)
    if par: o.parent = par
    return o
def smooth(o):
    for p in o.data.polygons: p.use_smooth = True
def bevel(o, w, seg=5):
    b = o.modifiers.new("b", "BEVEL"); b.width = w; b.segments = seg; b.limit_method = "ANGLE"; b.harden_normals = False; smooth(o)
def box(size, loc=(0, 0, 0), m="cream", r=.12, rot=(0, 0, 0), par=None, **k):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot); o = bpy.context.object; o.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); bevel(o, r); return put(o, mat(m, **k), par)
def cyl(r, h, loc=(0, 0, 0), m="cream", rot=(0, 0, 0), b=.05, par=None, v=96, **k):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=loc, rotation=rot, vertices=v); o = bpy.context.object
    if b: bevel(o, b)
    return put(o, mat(m, **k), par)
def ball(r, loc, m="cream", scale=(1, 1, 1), par=None, **k):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=loc, segments=48, ring_count=32); o = bpy.context.object; o.scale = scale; smooth(o); return put(o, mat(m, **k), par)
def torus(R, r, loc=(0, 0, 0), m="cream", rot=(0, 0, 0), par=None, **k):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, location=loc, rotation=rot, major_segments=96, minor_segments=32); o = bpy.context.object; smooth(o); return put(o, mat(m, **k), par)
def tube(pts, r, m="cream", radii=None, par=None, cyclic=False, **k):
    c = bpy.data.curves.new("t", "CURVE"); c.dimensions = "3D"; c.bevel_depth = r; c.bevel_resolution = 8; c.resolution_u = 16; c.use_fill_caps = True
    s = c.splines.new("NURBS"); s.points.add(len(pts) - 1); s.order_u = 4; s.use_endpoint_u = not cyclic; s.use_cyclic_u = cyclic
    for i, p in enumerate(pts): s.points[i].co = (*p, 1); s.points[i].radius = radii[i] if radii else 1
    o = bpy.data.objects.new("t", c); bpy.context.collection.objects.link(o); return put(o, mat(m, **k), par)
def text(s, size, loc, rot=(math.pi / 2, 0, 0), m="white", d=.025, par=None, **k):
    bpy.ops.object.text_add(location=loc, rotation=rot); o = bpy.context.object; o.data.body = s; o.data.size = size; o.data.extrude = d; o.data.bevel_depth = .006
    o.data.align_x = "CENTER"; o.data.align_y = "CENTER"
    if FONT: o.data.font = bpy.data.fonts.load(FONT, check_existing=True)
    return put(o, mat(m, **k), par)
def extrude2d(pts, h, m, loc=(0, 0, 0), rot=(0, 0, 0), b=.05, par=None, **k):
    me = bpy.data.meshes.new("e"); n = len(pts); v = [(x, y, 0) for x, y in pts] + [(x, y, h) for x, y in pts]
    me.from_pydata(v, [], [list(range(n))[::-1], list(range(n, 2 * n))] + [[i, (i + 1) % n, (i + 1) % n + n, i + n] for i in range(n)]); o = bpy.data.objects.new("e", me)
    bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = rot
    bv = o.modifiers.new("b", "BEVEL"); bv.width = b; bv.segments = 4; bv.limit_method = "ANGLE"; bv.angle_limit = math.radians(50); smooth(o); return put(o, mat(m, **k), par)
def flat(pts, h, m, b=.045, par=None, off=None, **k):  # filled 2D curve: clean caps for concave outlines
    c = bpy.data.curves.new("f", "CURVE"); c.dimensions = "2D"; c.fill_mode = "BOTH"; c.extrude = h / 2 - b; c.bevel_depth = b; c.bevel_resolution = 4; c.offset = -b if off is None else off
    sp_ = c.splines.new("POLY"); sp_.points.add(len(pts) - 1); sp_.use_cyclic_u = True
    for i, (x, y) in enumerate(pts): sp_.points[i].co = (x, y, 0, 1)
    o = bpy.data.objects.new("f", c); bpy.context.collection.objects.link(o); o.location = (0, 0, h / 2); return put(o, mat(m, **k), par)
def lathe(prof, m, loc=(0, 0, 0), par=None, n=96, **k):
    v = []; f = []; L = len(prof)
    for i in range(n):
        a = 2 * math.pi * i / n; v += [(r * math.cos(a), r * math.sin(a), z) for r, z in prof]
    for i in range(n):
        j = (i + 1) % n; f += [[i * L + q, j * L + q, j * L + q + 1, i * L + q + 1] for q in range(L - 1)]
    me = bpy.data.meshes.new("l"); me.from_pydata(v, [], f); o = bpy.data.objects.new("l", me); bpy.context.collection.objects.link(o); o.location = loc; smooth(o)
    o.modifiers.new("s", "SUBSURF").render_levels = 1; return put(o, mat(m, **k), par)
def empty(loc=(0, 0, 0), rot=(0, 0, 0)):
    o = bpy.data.objects.new("root", None); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = rot; return o
def star(R, r, n=5): return [((R if i % 2 == 0 else r) * math.sin(math.pi * i / n), (R if i % 2 == 0 else r) * math.cos(math.pi * i / n)) for i in range(2 * n)]

def clamp(x): return max(0.0, min(1.0, x))
def seg(t, a, b): return clamp((t - a) / (b - a))
def out(t): return 1 - (1 - t) ** 3
def back(t): return 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2
def bounce(t):
    if t < 1 / 2.75: return 7.5625 * t * t
    if t < 2 / 2.75: t -= 1.5 / 2.75; return 7.5625 * t * t + .75
    if t < 2.5 / 2.75: t -= 2.25 / 2.75; return 7.5625 * t * t + .9375
    t -= 2.625 / 2.75; return 7.5625 * t * t + .984375
# ───── objects (each about 3 units wide, standing on z = 0) ─────
def wm(t=1):
    q = back(seg(t, 0, .65)); st = max(.001, back(seg(t, .6, 1)))
    a = empty((-.72 - (1 - q) * 1.5, .1, .97), (math.radians(-8), 0, math.radians(14 + (1 - q) * 50))); box((1.5, .3, 1.9), m="orange", r=.14, par=a); text("Haus", .56, (0, -.17, 0), par=a)
    b = empty((.86 + (1 - q) * 1.5, -.45, .97), (math.radians(-8), 0, math.radians(-12 - (1 - q) * 50))); box((1.5, .3, 1.9), m="cream", r=.14, par=b)
    box((.72, .16, .52), (0, -.2, -.18), "sage", .04, par=b); extrude2d([(-.52, 0), (.52, 0), (0, .46)], .2, "red", (0, -.1, .07), (math.pi / 2, 0, 0), .04, par=b); box((.2, .06, .3), (0, -.29, -.29), "forest", .03, par=b)
    extrude2d(star(.42 * st, .2 * st), .12, "lime", (.05, -.85, 2.3), (math.pi / 2, 0, 0), .04)
def aq(T=1):
    for t, c, l, z, d in (("der", "blue", (-.8, .1, .72), 12, 0), ("die", "pink", (.78, -.05, .72), -10, .15), ("das", "green", (.02, .05, 2.1), 6, .35)):
        q = bounce(seg(T, d, d + .6)); e = empty((l[0], l[1], l[2] + (1 - q) * 4), (0, 0, math.radians(z + (1 - q) * 40))); box((1.36, 1.36, 1.36), m=c, r=.2, par=e); text(t, .62, (0, -.69, .02), par=e); text(t, .62, (.69, 0, .02), (math.pi / 2, 0, math.pi / 2), par=e)
def piece(tabs, s=1.0, n=14):
    pts = []; R = .17; nk = .1; c = [(-.5, -.5), (.5, -.5), (.5, .5), (-.5, .5)]; dirs = [(1, 0), (0, 1), (-1, 0), (0, -1)]
    for k in range(4):
        x0, y0 = c[k]; dx, dy = dirs[k]; ox, oy = dy, -dx; pts.append((x0, y0)); t = tabs[k]
        if t:
            h = math.sqrt(R * R - nk * nk); cy = h + .03; a0 = math.atan2(-h, -nk)
            pts.append((x0 + dx * (.5 - nk), y0 + dy * (.5 - nk)))
            for i in range(n + 1):
                a = a0 - (2 * math.pi - 2 * math.asin(nk / R)) * i / n; u = .5 + R * math.cos(a); w = (cy + R * math.sin(a)) * t; pts.append((x0 + dx * u + ox * w, y0 + dy * u + oy * w))
            pts.append((x0 + dx * (.5 + nk), y0 + dy * (.5 + nk)))
    return [(x * s, y * s) for x, y in pts]
def sp(t=0):
    k = 1 - out(seg(t, .15, .7))
    r = empty((0, .35, 0), (math.radians(68), 0, math.radians(0))); s = 1.36
    for x, y, t, c, w in ((-.5, .5, (1, 1, 0, 0), "teal", "Ich"), (-.5, -.5, (0, 1, -1, 0), "gold", "Tee"), (.5, -.5, (0, 0, 1, -1), "sage", ".")):
        e = empty((x * s, y * s + .78 * s, 0)); e.parent = r; flat(piece(t, s * .985), .3, c, par=e); text(w, .44, (0, 0, .31), (0, 0, 0), "forest" if c != "teal" else "white", par=e)
    e = empty((.5 * s + .3 * k, .5 * s + .78 * s + .28 * k, .42 * k), (0, 0, math.radians(-13 * k))); e.parent = r; flat(piece((-1, 0, 0, -1), s * .985), .3, "red", par=e); text("trinke", .31, (.13, .33, .31), (0, 0, 0), par=e)
def zk(open_=0.0, code="7314"):
    r = empty((0, 0, 0), (0, 0, math.radians(-14))); box((2.3, .9, 1.7), (0, 0, .88), "gold", .24, par=r)
    sh = empty((-.62, 0, 1.7 + .32 * min(1, open_ * 2.2)), (0, 0, math.radians(-62) * max(0, open_ * 1.6 - .6))); sh.parent = r
    tube([(0, 0, -.5), (0, 0, .1), (0, 0, .5)] + [(.62 - .62 * math.cos(math.pi * i / 8), 0, .5 + .62 * math.sin(math.pi * i / 8)) for i in range(1, 8)] + [(1.24, 0, .5), (1.24, 0, .1), (1.24, 0, -.12)], .15, "steel", par=sh, metal=.9, rough=.22)
    box((1.95, .2, .82), (0, -.4, .86), "forest", .1, par=r)
    for i, d in enumerate(code): e = empty((-.69 + .46 * i, -.5, .86)); e.parent = r; box((.4, .16, .64), m="cream", r=.07, par=e); text(d, .46, (0, -.09, 0), m="forest", par=e)
def hd(t=1):
    q = bounce(seg(t, 0, .8)); r = empty((0, 0, -.36 + (1 - q) * 3.4), (0, math.radians((1 - q) * 14), math.radians(24 - (1 - out(t)) * 70)))
    arc = [(1.12 * math.cos(math.pi * i / 12), 0, 1.25 + 1.3 * math.sin(math.pi * i / 12)) for i in range(13)]; tube(arc, .15, "forest", par=r); tube([(x * .985, 0, z - .1) for x, _, z in arc[3:10]], .17, "cream", par=r)
    for s in (-1, 1):
        cyl(.62, .34, (s * 1.18, 0, 1.0), "orange", (0, math.pi / 2, 0), .11, par=r); cyl(.52, .3, (s * .93, 0, 1.0), "dark", (0, math.pi / 2, 0), .13, par=r, rough=.6); cyl(.33, .1, (s * 1.36, 0, 1.0), "cream", (0, math.pi / 2, 0), .04, par=r)
def arrow(par, m="lime"):
    cyl(.055, 1.9, (0, -.95, 0), "wood", (math.pi / 2, 0, 0), .01, par=par, v=32)
    for a in (0, 1, 2):
        f = extrude2d([(0, 0), (.32, .12), (.32, .62), (0, .5)], .04, m, (0, -1.32, 0), (0, 0, 0), .012, par=par); f.rotation_euler = (math.pi, a * 2 * math.pi / 3, 0)
def vj(t=1.0, wob=0.0, lie=0.0, miss=0.0):
    r = empty((0, .3 + lie * .6, 1.5 - lie * 1.25), (math.radians(-10 - 78 * lie), 0, math.radians(-26)))
    for i, (R, c) in enumerate(((1.42, "red"), (1.1, "cream"), (.78, "red"), (.46, "cream"), (.2, "gold"))): cyl(R, .3 + i * .05, (0, 0, 0), c, (math.pi / 2, 0, 0), .05, par=r)
    for s in (-1, 1): cyl(.08, 1.7, (s * .72, .42, -.86), "wood", (math.radians(-16), math.radians(-s * 12), 0), .02, par=r)
    a = empty((.0 + (1 - t) * .8, -.12 - (1 - t) * 6.0, .0 + (1 - t) * .9), (math.radians(-7 + wob), 0, math.radians(6 + (1 - t) * 4))); a.parent = r
    if miss: a.location = (1.5, 5 * (t - .55) * 1.6 - 1.4, .75 - .5 * t); a.rotation_euler = (math.radians(-6 - 10 * t), 0, math.radians(-3))
    if not lie: arrow(a)
def pb(t=0):
    q = bounce(seg(t, .1, .9))
    r = empty((0, 0, 0), (0, 0, math.radians(-20))); cyl(1.75, .18, (0, 0, .1), "water", b=.07, par=r, rough=.12)
    for s in (-1, 1):
        for y in (-.36, .36): box((.22, .22, 2.3), (s * .92, y, 1.2), "teal", .06, par=r)
        box((.22, .94, .2), (s * .92, 0, 2.2), "teal", .06, par=r)
    for y in (-.4, .4):
        tube([(-1.75, y, .85), (-1.3, y, 1.6), (-.92, y, 2.3), (-.45, y, 1.45), (0, y, 1.2), (.45, y, 1.45), (.92, y, 2.3), (1.3, y, 1.6), (1.75, y, .85)], .045, "cream", par=r)
        for x in (-.45, 0, .45): cyl(.022, .7, (x, y, 1.15), "cream", b=0, par=r, v=16)
    for i in range(11):
        if i == 5: continue
        box((.28, 1.0, .14), (-1.6 + .32 * i, 0, .82), "wood" if i % 2 else "gold", .04, par=r)
    box((.28, 1.0, .14), (0, 0, 1.62 - .8 * q + (0 if t == 0 else (1 - seg(t, 0, .1)) * 1.4)), "lime", .04, (0, math.radians(-14 * (1 - q)), 0), par=r)
def ws(t=1):
    q = back(seg(t, .05, .8))
    r = empty((0, .1, 0), (0, 0, math.radians(10))); pts = []; N = 34
    for i in range(N):
        t = i / (N - 1); a = -.4 + t * 3.55 * math.pi; R = 1.42 - .62 * t; pts.append((R * math.cos(a), R * math.sin(a) * .92, .26 + .95 * max(0, t - .22)))
    a = pts[-1]; pts += [(a[0] - .05, a[1] - .35, a[2] + .35 * q), (a[0] - .05, a[1] - .55, a[2] + .85 * q), (a[0] + (1 - q) * .3, a[1] - .85, a[2] + 1.12 * q)]
    rad = [min(1, .18 + i * .11) for i in range(len(pts))]; tube(pts, .27, "green", rad, par=r)
    for i in range(6, len(pts) - 3, 3): x, y, z = pts[i]; ball(.13, (x * 1.0, y, z + .235), "lime", (1, 1, .35), par=r)
    h = empty((pts[-1][0], pts[-1][1] - .16, pts[-1][2] + .04), (math.radians(-6 + (1 - q) * 24), 0, math.radians((1 - q) * -30))); h.parent = r; ball(.45, (0, 0, 0), "green", (1, 1.12, .84), par=h)
    for s in (-1, 1): ball(.155, (s * .21, -.27, .25), "white", par=h); ball(.08, (s * .22, -.395, .28), "dark", par=h, rough=.1)
    tube([(0, -.46, -.1), (0, -.62, -.12), (0, -.74, -.1)], .035, "red", par=h)
    for s in (-1, 1): tube([(0, -.72, -.1), (s * .06, -.8, -.09), (s * .11, -.88, -.05)], .028, "red", par=h)
def fd(t=1):
    u = 2 * t - t * t
    p = empty((-.12, .95, .1), (math.radians(0), 0, math.radians(12))); box((2.5, 2.3, .14), m="cream", r=.06, par=p)
    for i, w in enumerate((1.7, 1.9, 1.35)): box((w, .16, .04), (-(1.9 - w) / 2, .72 - .48 * i, .09), "sage", .02, par=p)
    tube([(-.9 + .11 * i, -.72 + (.06 if i % 2 else -.06), .1) for i in range(16)], .035, "red", par=p)
    r = empty((.28 - 1.5 * math.cos(math.pi * u / 2) * (1 if t < .5 else 1), .5 + .5 * math.sin(math.pi * u) , 1.28), (math.radians(34), math.radians(-4), math.radians(-30))); torus(.82, .13, m="purple", par=r); cyl(.8, .05, m="water", b=.02, par=r, rough=.03, alpha=.28)
    cyl(.1, .3, (0, -1.02, 0), "gold", (math.pi / 2, 0, 0), .03, par=r); cyl(.17, 1.05, (0, -1.62, 0), "forest", (math.pi / 2, 0, 0), .08, par=r)
def rq(t=1):
    q = back(seg(t, .35, .9)); L = .3 + 1.2 * q; j = math.sin(t * 22) * .035 * (1 - t)
    r = empty((0, 0, abs(j)), (0, j, math.radians(-20))); box((2.8, .95, 1.75), (0, 0, .96), "orange", .26, par=r); box((2.5, .2, 1.42), (0, -.42, .96), "cream", .16, par=r)
    for x in range(6):
        for z in range(6): cyl(.052, .06, (-1.0 + .19 * x, -.53, .5 + .185 * z), "forest", (math.pi / 2, 0, 0), .01, par=r, v=20)
    box((.92, .08, .42), (.68, -.52, 1.32), "forest", .06, par=r)
    for i in range(7): box((.018, .03, .16 if i % 3 else .24), (.35 + .11 * i, -.57, 1.32), "cream", .004, par=r)
    box((.035, .04, .34), (.62 + .3 * (1 - out(t)), -.585, 1.32), "red", .01, par=r)
    for x in (.42, .94): cyl(.19, .16, (x, -.56, .72), "forest", (math.pi / 2, 0, 0), .04, par=r); box((.03, .04, .14), (x, -.65, .78), "lime", .01, par=r)
    for x in (-.95, .95): cyl(.15, .16, (x, 0, .08), "forest", b=.04, par=r)
    cyl(.035, L, (1.015 + L * .5 * .407, .22, 1.665 + L * .5 * .914), "steel", (0, math.radians(24), 0), .008, par=r, metal=.9, rough=.2); ball(.085, (1.015 + L * .407, .22, 1.665 + L * .914), "red", par=r)
    tube([(-1.0, .1, 1.75), (-.95, .1, 2.15), (0, .1, 2.24), (.7, .1, 2.15), (.75, .1, 1.75)], .08, "forest", par=r)
def trophy(spin=0.0, up=1.0):
    r = empty((0, 0, 0), (0, 0, spin)); r.scale = (up,) * 3
    lathe([(0, .5), (.3, .5), (.17, .68), (.13, .9), (.2, 1.08), (.55, 1.24), (.82, 1.6), (.95, 2.1), (.98, 2.5), (1.05, 2.56), (1.02, 2.62), (.92, 2.58), (.86, 2.1), (.7, 1.66), (.4, 1.4), (0, 1.32)], "gold", par=r, metal=.85, rough=.2)
    for s in (-1, 1): tube([(s * .84, 0, 2.32), (s * 1.3, 0, 2.42), (s * 1.48, 0, 1.98), (s * 1.12, 0, 1.6), (s * .7, 0, 1.52)], .085, "gold", par=r, metal=.85, rough=.2)
    cyl(.52, .16, (0, 0, .46), "gold", b=.04, par=r, metal=.85, rough=.2); box((1.35, 1.35, .4), (0, 0, .21), "forest", .08, par=r); box((.8, .06, .2), (0, -.69, .21), "lime", .02, par=r)
    extrude2d(star(.42, .2), .1, "lime", (0, -.93, 2.0), (math.radians(84), 0, 0), .03, par=r)
def bus():
    box((2.5, 1.0, 1.15), (0, 0, .88), "red", .2); box((2.34, 1.04, .36), (0, 0, 1.12), "dark", .08, rough=.12); box((2.54, 1.02, .1), (0, 0, .66), "cream", .03)
    for x in (-.68, 0, .62): box((.06, 1.07, .4), (x, 0, 1.12), "red", .02)
    for x in (-.74, .74):
        for y in (-.46, .46): cyl(.27, .16, (x, y, .27), "dark", (math.pi / 2, 0, 0), .05, rough=.6); cyl(.12, .2, (x, y, .27), "steel", (math.pi / 2, 0, 0), .02)
    ball(.08, (1.25, -.34, .62), "gold", emit=1.2)
def plank(): box((1.6, 1.0, .34), (0, 0, .17), "wood", .1); box((1.62, .12, .06), (0, -.5, .24), "gold", .02)
def plank_bad():
    box((.86, 1.0, .34), (-.45, 0, .02), "red", .08, (0, math.radians(20), 0)); box((.86, 1.0, .34), (.45, 0, .02), "red", .08, (0, math.radians(-20), 0))
OBJ = dict(wm=wm, aq=aq, sp=sp, zk=zk, hd=hd, vj=vj, pb=pb, ws=ws, fd=fd, rq=rq)
def cube(t, c):
    e = empty((0, 0, 1.22), (0, 0, math.radians(-16))); box((2.3, 2.3, 2.3), m=c, r=.34, par=e); text(t, 1.02, (0, -1.17, .02), par=e, d=.04)
def ws_head(eat=0):
    cyl(.5, 1.2, (-.95, 0, .95), "green", (0, math.pi / 2, 0), .02); ball(.78, (0, 0, .95), "green", (1.12, 1, .92))
    if eat: ball(.42, (.62, -.2, .78), "red", (.9, .9, .8)); ball(.34, (.68, -.36, .76), "dark", (.8, .8, .72))
    else: tube([(.62, -.55, .72), (.4, -.68, .62), (.12, -.74, .64)], .035, "dark"); tube([(.84, -.2, .82), (1.15, -.24, .8), (1.32, -.24, .9)], .045, "red"); tube([(1.15, -.24, .8), (1.32, -.24, .7)] + [(1.34, -.24, .69)] * 2, .04, "red")
    ball(.27, (.3, -.55, 1.38), "white"); ball(.14, (.4, -.77, 1.4), "dark", rough=.1); ball(.05, (.43, -.88, 1.47), "white")
def apple():
    lathe([(0, .12), (.32, 0), (.66, .16), (.86, .62), (.82, 1.1), (.5, 1.42), (.2, 1.36), (0, 1.22)], "red"); tube([(0, 0, 1.2), (.03, 0, 1.45), (.1, 0, 1.62), (.16, 0, 1.72)], .055, "wood"); ball(.3, (.42, 0, 1.66), "green", (1, .35, .5))
OBJ.update(c_der=lambda: cube("der", "blue"), c_die=lambda: cube("die", "pink"), c_das=lambda: cube("das", "green"))
def fd_glass():
    r = empty((-.12, 0, 1.0), (math.radians(78), 0, math.radians(0))); q = empty((0, 0, 0), (0, 0, math.radians(38))); q.parent = r
    torus(.72, .15, m="purple", par=q); cyl(.7, .05, m="water", b=.02, par=q, rough=.03, alpha=.25); cyl(.1, .3, (0, -.95, 0), "gold", (math.pi / 2, 0, 0), .03, par=q); cyl(.18, .9, (0, -1.45, 0), "forest", (math.pi / 2, 0, 0), .08, par=q)
SIDE = dict(ws_head=(ws_head, 3.0), ws_eat=(lambda: ws_head(1), 3.0), apple=(apple, 2.4), fd_glass=(fd_glass, 4.0), bus=(bus, 3.0), plank=(plank, 1.9), plank_bad=(plank_bad, 1.9))
ease = lambda t: 1 - (1 - t) ** 3

def scene(size, samples, side=0):
    _m.clear(); bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = "CYCLES"; s.cycles.samples = samples; s.cycles.use_denoising = True; s.cycles.max_bounces = 6
    s.render.film_transparent = True; s.render.resolution_x = s.render.resolution_y = size; s.render.image_settings.file_format = "PNG"; s.render.image_settings.color_mode = "RGBA"
    try: s.view_settings.view_transform = "Khronos PBR Neutral"
    except TypeError: s.view_settings.view_transform = "Standard"
    w = bpy.data.worlds.new("w"); s.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (1, .97, .92, 1); w.node_tree.nodes["Background"].inputs[1].default_value = .55
    def area(loc, e, sz, c=(1, 1, 1)):
        l = bpy.data.lights.new("a", "AREA"); l.energy = e; l.size = sz; l.color = c; o = bpy.data.objects.new("a", l); s.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector((0, 0, 1)) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    area((-4.5, -5, 7.5), 620, 4, (1, .97, .92)); area((5.5, -3, 3), 130, 5, (.9, .95, 1)); area((2, 5.5, 6), 380, 3)
    c = bpy.data.cameras.new("c"); o = bpy.data.objects.new("c", c); s.collection.objects.link(o); s.camera = o
    if side: c.type = "ORTHO"; c.ortho_scale = side; o.location = (0, -10, 2.6); tgt = Vector((0, 0, side * .28))
    else: c.lens = 106; o.location = (0, -11.6, 5.3); tgt = Vector((0, 0, 1.3))
    o.rotation_euler = (tgt - o.location).to_track_quat("-Z", "Y").to_euler()
    if not side:
        bpy.ops.mesh.primitive_plane_add(size=30); bpy.context.object.is_shadow_catcher = True
    return s
def shot(s, path): s.render.filepath = path; bpy.ops.render.render(write_still=True)
def main():
    a = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:]; what, out = a[0], a[1]; size = int(a[2]) if len(a) > 2 else 640; sm = int(a[3]) if len(a) > 3 else 64
    for k in ([k for k in OBJ] + ["trophy"] + list(SIDE) if what == "all" else what.split(",")):
        if k in OBJ: s = scene(size, sm); OBJ[k](); shot(s, f"{out}/{k}.png")
        elif k == "trophy": s = scene(size, sm); trophy(); shot(s, f"{out}/{k}.png")
        elif k in SIDE: f, w = SIDE[k]; s = scene(size, sm, w); f(); shot(s, f"{out}/{k}.png")
        elif k == "vj_hit":
            for i in range(14): t = min(1, i / 6); s = scene(size, sm); vj(t, 0 if i <= 6 else 5 * math.sin((i - 6) * 1.7) * math.exp(-(i - 6) * .45)); shot(s, f"{out}/vj_hit_{i:02d}.png")
        elif k == "vj_miss":
            for i in range(9): s = scene(size, sm); vj(i / 8, miss=1) if i < 8 else vj(0); shot(s, f"{out}/vj_miss_{i:02d}.png")
        elif k == "vj_up":
            for i in range(9): s = scene(size, sm); vj(0, lie=max(.001, 1 - back(i / 8))) if i < 8 else vj(0, lie=.001); shot(s, f"{out}/vj_up_{i:02d}.png")
        elif k.startswith("in_"):
            f = k[3:]; codes = ["2095", "5461", "8127", "1870", "6532", "9218", "7046", "7381", "7302", "7319"]
            for i in range(16):
                t = i / 15; s = scene(size, sm)
                zk(0, codes[i] if i < 10 else "7314") if f == "zk" else OBJ[f](max(t, .001) if f in ("sp", "pb") else t); shot(s, f"{out}/{k}_{i:02d}.png")
        elif k == "zk_open":
            for i in range(14): s = scene(size, sm); zk(ease(i / 13)); shot(s, f"{out}/zk_open_{i:02d}.png")
        elif k == "trophy_in":
            for i in range(20): t = ease(i / 19); s = scene(size, sm); trophy((1 - t) * math.radians(300), .35 + .65 * min(1, 1.12 * t - .12 * t ** 6 if t < 1 else 1)); shot(s, f"{out}/trophy_in_{i:02d}.png")
if __name__ == "__main__": main()
