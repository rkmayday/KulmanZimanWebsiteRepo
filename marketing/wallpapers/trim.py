import sys
from PIL import Image
im = Image.open(sys.argv[1]); bb = im.getchannel('A').getbbox(); W, H = im.size
assert bb[0] > 0 and bb[1] > 0 and bb[2] < W and bb[3] < H, ('LOGO TOUCHES EDGE', bb, im.size)
im.crop(bb).save(sys.argv[2]); print(sys.argv[2], 'ok, trimmed from', bb, 'of', im.size)
