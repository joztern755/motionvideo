"""Typographic mosaic of the group photo, built only from words the group actually said.

Run from the project root:  python3 -I tools/gen_mosaic.py  ->  src/data/mosaic.json
"""
import json, os, re
import numpy as np
from PIL import Image, ImageOps, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 680, 1208          # mosaic area on the 1080x1920 frame
FS = 17                   # font size (px) of the mono words
CW = FS * 0.6             # IBM Plex Mono advance width
LH = 20                   # line height
COLS = int(W // CW)

txt = open(os.path.join(ROOT, "source", "transcript.md")).read()
spoken = []
for line in txt.splitlines():
    m = re.match(r"\[\s*[\d.]+-\s*[\d.]+\]\s*(.*)", line)
    if m:
        spoken.append(m.group(1))
corpus = re.findall(r"[A-Za-z']+[.,?!]?", " ".join(spoken))
corpus = [w for w in corpus if w.lower() not in {"sorry", "i", "need", "to", "say", "your", "name", "so", "that", "it", "comes."}] or corpus

img = Image.open(os.path.join(ROOT, "public", "alpha-group-photo.png")).convert("L")
img = ImageOps.fit(img, (W, H), centering=(0.5, 0.45))
img = ImageOps.autocontrast(img, cutoff=2).filter(ImageFilter.UnsharpMask(radius=3, percent=120))
a = np.asarray(img).astype(np.float32) / 255.0

words = []
wi = 0
rows = int(H // LH)
for r in range(rows):
    col = 0
    while col < COLS - 1:
        w = corpus[wi % len(corpus)]
        wi += 1
        if col + len(w) > COLS:
            break
        x0, x1 = int(col * CW), int(min(W, (col + len(w)) * CW))
        y0, y1 = int(r * LH), int(min(H, r * LH + LH))
        dark = 1.0 - float(a[y0:y1, x0:x1].mean())
        words.append([w, round(col * CW, 1), r * LH, round(dark ** 1.25, 3)])
        col += len(w) + 1

json.dump({"w": W, "h": H, "fs": FS, "lh": LH, "words": words}, open(os.path.join(ROOT, "src", "data", "mosaic.json"), "w"))
print(len(words), "words,", rows, "rows,", COLS, "cols; corpus", len(corpus))
