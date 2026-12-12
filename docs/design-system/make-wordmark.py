"""Turns a name into an outlined SVG path using Estedad (so the logo needs no font at runtime).
Usage: python3 make-wordmark.py "اندازه" 900 > wordmark.json
Needs: pip install uharfbuzz fonttools. Font: docs/direction/taste-board/fonts/estedad-arabic-wght-normal.woff2
(R2 moves the font into public/fonts and updates this path.)"""
import sys, json, pathlib, io
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

name = sys.argv[1]; weight = float(sys.argv[2]) if len(sys.argv) > 2 else 900
src = pathlib.Path(__file__).parent.parent / "direction/taste-board/fonts/estedad-arabic-wght-normal.woff2"
tt = TTFont(src); tt.flavor = None
buf = io.BytesIO(); tt.save(buf); data = buf.getvalue()
face = hb.Face(data); font = hb.Font(face); font.set_variations({"wght": weight})
b = hb.Buffer(); b.add_str(name); b.guess_segment_properties(); b.direction = "rtl"; b.script = "Arab"; b.language = "fa"
hb.shape(font, b, {})
upem = face.upem; scale = 1.0
x = 0; segs = []
for info, pos in zip(b.glyph_infos, b.glyph_positions):
    pen = SVGPathPen(None)
    # flip y; offset by pen position
    tp = TransformPen(pen, (1, 0, 0, -1, x + pos.x_offset, -pos.y_offset))
    font.draw_glyph_with_pen(info.codepoint, tp)
    segs.append(pen.getCommands()); x += pos.x_advance
path = " ".join(s for s in segs if s)
# bounds
from fontTools.svgLib.path import parse_path
bp = BoundsPen(None); parse_path(path, bp); x0, y0, x1, y1 = bp.bounds
print(json.dumps({"name": name, "weight": weight, "upem": upem, "bounds": [x0, y0, x1, y1], "d": path}))
