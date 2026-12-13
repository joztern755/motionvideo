"""Advance widths for Archivo at wdth 62.5 / wght 900, so B can fit words to width exactly.
python3 -I tools/gen_adv.py -> src/data/archivo-adv.json"""
import json, os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
f = TTFont(os.path.join(ROOT, 'public/fonts/Archivo-normal.woff2'))
inst = instantiateVariableFont(f, {'wdth': 62.5, 'wght': 900})
upm = inst['head'].unitsPerEm
cmap = inst.getBestCmap(); hmtx = inst['hmtx']
chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,'’?!:-—·/ "
out = {c: round(hmtx[cmap[ord(c)]][0] / upm, 4) for c in chars if ord(c) in cmap}
json.dump(out, open(os.path.join(ROOT, 'src/data/archivo-adv.json'), 'w'))
print(upm, out)
