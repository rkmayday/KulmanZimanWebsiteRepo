# crisper edges once LinkedIn / Whop shrink the picture
from PIL import Image, ImageFilter
import pathlib
H = pathlib.Path(__file__).resolve().parent
for n, served in (('whop-company', 1500), ('linkedin-ryder', 1400), ('linkedin-company', 1128)):
    a = Image.open(H / f'{n}.png').convert('RGB'); k = a.width / served
    a.filter(ImageFilter.UnsharpMask(radius=k * .55, percent=38, threshold=6)).save(H / f'{n}.png', optimize=True); print(n, a.size)
