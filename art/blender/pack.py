"""Packs the renders into public/games: feathered WebP stills and horizontal sprite strips."""
import sys, os, glob
from PIL import Image, ImageChops
src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
def feather(im):  # the shadow must not end in a hard square edge
    w, h = im.size; m = Image.new("L", (w, h)); f = w * .1; px = m.load()
    for y in range(h):
        for x in range(w): d = min(x, y, w - 1 - x, h - 1 - y) / f; d = min(1, d); px[x, y] = int(255 * d * d * (3 - 2 * d))
    a = im.getchannel("A"); solid = a.point(lambda v: 255 if v > 200 else 0); im.putalpha(ImageChops.multiply(a, ImageChops.lighter(m, solid))); return im
STILL = dict(wm=420, aq=420, sp=420, zk=420, hd=420, vj=420, pb=420, ws=420, fd=420, rq=420, c_der=300, c_die=300, c_das=300); FLAT = dict(bus=180, plank=120, plank_bad=120, fd_glass=140); SEQ = dict(vj_hit=300, zk_open=380, trophy_in=340)
for k, s in STILL.items():
    if os.path.exists(f"{src}/{k}.png"):
        im = Image.open(f"{src}/{k}.png").convert("RGBA"); w = im.width; c = int(w * (.1 if k.startswith("c_") else 0 if k == "pb" else .055)); im = im.crop((c, c, w - c, w - c))  # tighter framing
        feather(im).resize((s, s), Image.LANCZOS).save(f"{out}/{k}.webp", quality=84, method=6)
for k, s in FLAT.items():
    if os.path.exists(f"{src}/{k}.png"): im = Image.open(f"{src}/{k}.png").convert("RGBA"); im = im.crop(im.getchannel("A").point(lambda v: 255 if v > 30 else 0).getbbox()); im = im.resize((s, round(s * im.height / im.width)), Image.LANCZOS); im.save(f"{out}/{k}.webp", quality=86, method=6)
for k, s in SEQ.items():
    fs = sorted(glob.glob(f"{src}/{k}_[0-9][0-9].png"))
    if fs:
        W = Image.new("RGBA", (s * len(fs), s))
        for i, f in enumerate(fs): W.paste(feather(Image.open(f).convert("RGBA")).resize((s, s), Image.LANCZOS), (i * s, 0))
        W.save(f"{out}/{k}.webp", quality=78, method=6); print(k, len(fs))
