import json,base64,io
from PIL import Image
W={1:240,2:440,3:600}
SZ={'hut':2,'acamp':3,'altar':2,'mortar':2,'lab':2,'spf':2,'bomb':1,'spring':1,'gems':1,'oak':2,'pine':1,'bush':1,'rock':2,'stone':1}
TI=['hut','acamp','altar','mortar','lab','spf']
src={};geo={};os=0
for k,s in SZ.items():
  for t in ([1,2,3] if k in TI else [1]):
    im=Image.open(f'out/{k}_{t}.png').convert('RGBA');dx0,dx1,dyb=json.load(open(f'out/{k}_{t}.json'))
    a=im.split()[3].point(lambda v:255 if v>10 else 0);ax0,ay0,ax1,ay1=a.getbbox()
    if k in('oak','pine','bush','rock','stone','gems'):ay1=max(int(dyb)+2,ay1) if k=='gems' else int(dyb)+1
    x0=min(ax0,int(dx0));x1=max(ax1,int(dx1)+1);y1=max(ay1,int(dyb)+1);c=im.crop((x0,ay0,x1,y1))
    fit=c.width/(dx1-dx0);anc=(y1-dyb)/c.height
    w=W[s];c=c.resize((w,round(c.height*w/c.width)),Image.LANCZOS)
    b=io.BytesIO();c.save(b,'WEBP',quality=80,method=6);d=b.getvalue();os+=len(d)
    key=('x_gems' if k=='gems' else k)+('' if t==1 else '_%d'%t)
    src[key]='data:image/webp;base64,'+base64.b64encode(d).decode()
    if t==1:geo[k]=[round(fit,4),round(anc,4)]
out='/* v9: 3D renders (three.js) — three looks per building, new defenses, traps, obstacles, gem pile */\nObject.assign(IMGSRC,'+json.dumps(src)+');\nconst V9GEO='+json.dumps(geo)+';\n'
open('/home/claude/stonehold/Stonehold/src/a3_buildings.js','w').write(out)
print(len(out)//1024,'KB',geo)
