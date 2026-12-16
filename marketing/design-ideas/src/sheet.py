import sys,glob
from PIL import Image,ImageDraw
fs=sorted(glob.glob('out/[0-9][0-9].png'))
sel=[int(a) for a in sys.argv[2].split(',')] if len(sys.argv)>2 else None
if sel: fs=[f for f in fs if int(f[-6:-4]) in sel]
cols=int(sys.argv[3]) if len(sys.argv)>3 else 5; tw,th=320,400
rows=(len(fs)+cols-1)//cols
S=Image.new('RGB',(cols*(tw+10)+10,rows*(th+10)+10),(120,120,120))
d=ImageDraw.Draw(S)
for i,f in enumerate(fs):
  im=Image.open(f).convert('RGB').resize((tw,th),Image.LANCZOS); x=10+(i%cols)*(tw+10); y=10+(i//cols)*(th+10); S.paste(im,(x,y)); d.rectangle([x,y,x+28,y+18],fill=(255,0,0)); d.text((x+4,y+4),f[-6:-4],fill=(255,255,255))
S.save(sys.argv[1])
