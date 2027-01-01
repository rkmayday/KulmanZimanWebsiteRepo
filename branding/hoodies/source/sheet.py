from PIL import Image
c=Image.new('RGB',(2000,3150),(255,255,255))
import glob
for n,f in enumerate(sorted(glob.glob('h_*.png'))): c.paste(Image.open(f).resize((992,620),3),(1008*(n%2),632*(n//2)))
c.save('p2.png')
