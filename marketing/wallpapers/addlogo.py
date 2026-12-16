import sys
from PIL import Image
src, logo, h, pos, out = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4], sys.argv[5]
im = Image.open(src).convert('RGB'); L = Image.open(logo).convert('RGBA'); L = L.crop(L.getbbox())
L = L.resize((round(L.width * h / L.height), h), Image.LANCZOS)
W, H = im.size
if pos == 'phone': x, y = (W - L.width) // 2, H - 300 - h          # centred, clear of the home bar and the lock screen buttons
else: x, y = W - 150 - L.width, H - 140 - h                       # MacBook: bottom right, clear of the dock
im.paste(L, (x, y), L); im.save(out, optimize=True); print(out, (x, y), L.size)
