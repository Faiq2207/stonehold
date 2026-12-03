import sys
from PIL import Image
ims=[Image.open(f'out/{n}.png') for n in sys.argv[2:]]
W=380;sheet=Image.new('RGBA',(W*len(ims),W),(200,215,190,255))
for i,im in enumerate(ims):
  bb=im.getbbox();im=im.crop(bb);im.thumbnail((W-10,W-10));sheet.alpha_composite(im,(i*W+(W-im.width)//2,W-im.height-5))
sheet.save(sys.argv[1])
