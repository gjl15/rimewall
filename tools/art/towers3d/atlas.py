"""Pack the renders into test/towers-gen.webp: cropped, set on a common foot line, a little more colour and a dark outline for the 21 px board.
   python atlas.py RENDERS OUT.webp"""
import sys, os, re
from PIL import Image, ImageFilter, ImageEnhance, ImageChops
C = 128; COLS = 8; PAD = 4
here = os.path.dirname(os.path.abspath(__file__)); ids = re.findall(r"^@tower\('([^']+)", open(os.path.join(here, 'towers.py')).read(), re.M)
def cell(p):
    a = Image.open(p).convert('RGBA'); b = a.getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox(); a = a.crop(b); k = min((C - 2 * PAD) / a.width, (C - 2 * PAD) / a.height); a = a.resize((round(a.width * k), round(a.height * k)), Image.LANCZOS)
    al = a.getchannel('A'); a = ImageEnhance.Contrast(ImageEnhance.Color(a.convert('RGB')).enhance(1.22)).enhance(1.08); a.putalpha(al)
    o = Image.new('RGBA', (C, C)); o.alpha_composite(a, ((C - a.width) // 2, C - PAD - a.height)); m = o.getchannel('A'); d = m.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(.8)); e = Image.new('RGBA', (C, C), (6, 10, 16, 0)); e.putalpha(d.point(lambda v: int(v * .92))); e.alpha_composite(o); return e
W = Image.new('RGBA', (C * COLS, C * -(-len(ids) // COLS)))
for i, n in enumerate(ids): W.paste(cell(os.path.join(sys.argv[1], n + '.png')), (i % COLS * C, i // COLS * C))
W.save(sys.argv[2], quality=86, method=6, alpha_quality=92); print(len(ids), 'towers', W.size, os.path.getsize(sys.argv[2]) // 1024, 'KB'); print(ids)
