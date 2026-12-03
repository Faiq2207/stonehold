import json,base64,io
from PIL import Image
out={};meta={}
def enc(im,q=78,fmt='WEBP'):
  b=io.BytesIO();im.save(b,fmt,quality=q,method=6);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode(),len(b.getvalue())
for part,w,q in [('land',2600,74),('board',2600,80)]:
  im=Image.open(f'out/terr_{part}.png').convert('RGBA');d=json.load(open(f'out/terr_{part}.json'))
  bb=im.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox();im=im.crop(bb)
  k=w/im.width;im=im.resize((w,round(im.height*k)),Image.LANCZOS)
  if part=='land':
    bg=Image.new('RGBA',im.size,(63,135,38,255));bg.alpha_composite(im);im=bg.convert('RGB')
  url,n=enc(im,q);out['t_'+part]=url
  meta[part]=[(d['a'][0]-bb[0])*k,(d['a'][1]-bb[1])*k,(d['b'][1]-bb[1])*k];print(part,im.size,n//1024,'KB')
# construction sprites and the builder
SZ={'site-2':2,'site-3':3,'scafb-2':2,'scaff-2':2,'scafb-3':3,'scaff-3':3}
for k,s in SZ.items():
  im=Image.open(f'out/{k}_1.png').convert('RGBA');dx0,dx1,dyb=json.load(open(f'out/{k}_1.json'))
  ax0,ay0,ax1,ay1=im.getchannel('A').point(lambda v:255 if v>10 else 0).getbbox()
  x0=min(ax0,int(dx0));x1=max(ax1,int(dx1)+1);y1=max(ay1,int(dyb)+1);c=im.crop((x0,ay0,x1,y1))
  fit=c.width/(dx1-dx0);anc=(y1-dyb)/c.height;W={2:440,3:600}[s];c=c.resize((W,round(c.height*W/c.width)),Image.LANCZOS)
  url,n=enc(c,80);out['x_'+k]=url;meta[k]=[round(fit,4),round(anc,4)]
for f in ['builder-0','builder-1']:
  im=Image.open(f'out/{f}_1.png').convert('RGBA');im=im.crop(im.getbbox());im.thumbnail((150,150),Image.LANCZOS);url,n=enc(im,82);out['c_'+f.replace('-','')]=url
open('/home/claude/stonehold/Stonehold/src/a4_world.js','w').write('/* v10: 3D terrain, building sites, scaffolding, builder */\nObject.assign(IMGSRC,'+json.dumps(out)+');\nconst W10='+json.dumps(meta)+';\n')
print(meta)
