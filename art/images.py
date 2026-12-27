"""Builds the served images from the originals: python3 art/images.py art/originals public"""
import sys, os, glob
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
for f in sorted(glob.glob(src + "/**/*.*", recursive=True)):
    rel = os.path.relpath(f, src); n = os.path.basename(f)
    w = 900 if "Journey" in n or n == "C2.png" else 1200 if n.startswith("a1b") else 480 if n.startswith("fuxi-mascot") else 400 if n.startswith("ob-p") else 1000 if n == "journey-banner.jpg" else 640
    if n in ("fuxi-logo.png", "suri-agent.png") or n.startswith(("door-", "game-")): continue  # no longer shown anywhere
    im = Image.open(f); im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
    if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(os.path.join(out, os.path.splitext(rel)[0] + ".webp"), quality=80, method=6)
