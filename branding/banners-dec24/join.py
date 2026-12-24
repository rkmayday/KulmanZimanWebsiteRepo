# lays the words over the DNA, each scaled once, straight to the final size
from PIL import Image
import json, pathlib
Image.MAX_IMAGE_PIXELS = None; H = pathlib.Path(__file__).resolve().parent; D = Image.open(H / 'dna-master.png').convert('RGB')
for n, f in json.loads((H / 'out/spec.json').read_text()).items():
    t = Image.open(H / f'out/{n}-text.png').convert('RGBA'); k = t.width / f['w']; o = Image.new('RGB', t.size, (221, 221, 222))
    for x, h in f['dna']:
        d = D.resize((round(D.width * h * k / D.height), round(h * k)), Image.LANCZOS); o.paste(d, (round(x * k - d.width / 2), (t.height - d.height) // 2))
    o.paste(t, (0, 0), t); o.save(H / f'out/{n}-v3.png', optimize=True); print(n, o.size, (H / f'out/{n}-v3.png').stat().st_size)
