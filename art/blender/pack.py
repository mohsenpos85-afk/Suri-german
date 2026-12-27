"""Packs the renders into public/games: feathered WebP stills and horizontal sprite strips."""
import sys, os, glob
from PIL import Image, ImageChops
src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
_mask = {}
def feather(im):  # the shadow must not end in a hard square edge
    w, h = im.size
    if (w, h) not in _mask:
        m = Image.new("L", (w, h)); f = w * .1; px = m.load()
        for y in range(h):
            for x in range(w): d = min(1, min(x, y, w - 1 - x, h - 1 - y) / f); px[x, y] = int(255 * d * d * (3 - 2 * d))
        _mask[(w, h)] = m
    a = im.getchannel("A"); solid = a.point(lambda v: 255 if v > 200 else 0); im.putalpha(ImageChops.multiply(a, ImageChops.lighter(_mask[(w, h)], solid))); return im
STILL = dict(**{k: 300 for k in "s_grammar s_words s_cards s_stories s_ubung s_dialog s_pre s_exam".split()}, flame=200, heart=420, gate=420, door_lock=300, door_shut=300, door_open_s=300, trophy=340, wm=420, aq=420, sp=420, zk=420, hd=420, vj=420, pb=420, ws=420, fd=420, rq=420, c_der=300, c_die=300, c_das=300); WHOLE = dict(ws_head=228, ws_eat=228); FLAT = dict(apple=170, bus=180, plank=120, plank_bad=120, fd_glass=140); SEQ = dict(flame_in=340, doc_scan=380, door_open=300, vj_miss=300, vj_up=300, **{"in_" + k: 380 for k in "wm aq sp zk hd pb ws fd rq".split()}, vj_hit=300, zk_open=380, trophy_in=340)
ONLY = sys.argv[3].split(",") if len(sys.argv) > 3 else None  # optional: pack just these names
if ONLY: STILL, FLAT, WHOLE, SEQ = ({k: v for k, v in d.items() if k in ONLY} for d in (STILL, FLAT, WHOLE, SEQ))
for k, s in STILL.items():
    if os.path.exists(f"{src}/{k}.png"):
        im = Image.open(f"{src}/{k}.png").convert("RGBA"); w = im.width; c = int(w * (.1 if k.startswith("c_") else 0 if k in ("pb", "gate", "doc", "trophy") or k.startswith("door") else .055)); im = im.crop((c, c, w - c, w - c))  # tighter framing
        feather(im).resize((s, s), Image.LANCZOS).save(f"{out}/{k}.webp", quality=84, alpha_quality=80, method=6)
for k, s in FLAT.items():
    if os.path.exists(f"{src}/{k}.png"): im = Image.open(f"{src}/{k}.png").convert("RGBA"); im = im.crop(im.getchannel("A").point(lambda v: 255 if v > 30 else 0).getbbox()); im = im.resize((s, round(s * im.height / im.width)), Image.LANCZOS); im.save(f"{out}/{k}.webp", quality=86, method=6)
for k, s in WHOLE.items():
    if os.path.exists(f"{src}/{k}.png"): Image.open(f"{src}/{k}.png").convert("RGBA").resize((s, s), Image.LANCZOS).save(f"{out}/{k}.webp", quality=86, method=6)
for k, s in SEQ.items():
    fs = sorted(glob.glob(f"{src}/{k}_[0-9][0-9].png"))
    if fs:
        W = Image.new("RGBA", (s * len(fs), s))
        for i, f in enumerate(fs): im = Image.open(f).convert("RGBA"); c = int(im.width * .055) if k.startswith("in_") and k != "in_pb" else 0; W.paste(feather(im.crop((c, c, im.width - c, im.height - c))).resize((s, s), Image.LANCZOS), (i * s, 0))
        W.save(f"{out}/{k}.webp", quality=78, alpha_quality=70, method=4); print(k, len(fs))
