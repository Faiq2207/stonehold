const $=s=>document.querySelector(s);
const cv=$('#cv');
let ctx=cv.getContext('2d'),W=800,H=500,hw=20,hh=10,ox=400,oy=50,LW=1.4,dpr=1,bgC=null,bgS=1,NF=0;
const view={z:1,x:0,y:0};let shake=0;
const OL='rgba(38,22,8,.68)',INK='#1b1209';
const WALLC=['#a9a49a','#e2b74f','#8a5fc0','#5fb4d8','#3d3a44'],WALLT=['#c9c5bc','#f6d880','#ad88de','#a8e4f6','#6b6676'],ROOFC=['#cf4530','#3e72c8','#7a3fb6','#2f9e8f','#2b2b38'];
/* ---------- iso kit ---------- */
const P=(x,y,z=0)=>[ox+(x-y)*hw,oy+(x+y)*hh-z*hw];
function sh(c,a){const n=parseInt(c.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(a>0?v+(255-v)*a:v*(1+a))));return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}
function poly(p,f,s,w){ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)ctx.lineTo(p[i][0],p[i][1]);ctx.closePath();if(f){ctx.fillStyle=f;ctx.fill()}if(s!==0){ctx.strokeStyle=s||OL;ctx.lineWidth=w||LW;ctx.lineJoin='round';ctx.stroke()}}
function vg(p,c,a){let t=1e9,b=-1e9;for(const q of p){t=Math.min(t,q[1]);b=Math.max(b,q[1])}const g=ctx.createLinearGradient(0,t,0,b);g.addColorStop(0,sh(c,a+.08));g.addColorStop(1,sh(c,a-.14));return g}
function prism(x0,y0,x1,y1,z0,z1,c,tc){const L=[P(x0,y1,z0),P(x1,y1,z0),P(x1,y1,z1),P(x0,y1,z1)],R=[P(x1,y0,z0),P(x1,y1,z0),P(x1,y1,z1),P(x1,y0,z1)];poly(L,vg(L,c,-.04));poly(R,vg(R,c,-.3));if(tc!==0)poly([P(x0,y0,z1),P(x1,y0,z1),P(x1,y1,z1),P(x0,y1,z1)],tc||sh(c,.24))}
function hgrad(x,rx,c,a,b){const g=ctx.createLinearGradient(x-rx,0,x+rx,0);g.addColorStop(0,sh(c,a));g.addColorStop(.38,sh(c,a*.3));g.addColorStop(1,sh(c,b));return g}
function cyl(cx,cy,r,z0,z1,c,tc){const[a,b]=P(cx,cy,z0),[d,e]=P(cx,cy,z1),rx=r*1.414*hw,ry=r*1.414*hh;ctx.beginPath();ctx.ellipse(a,b,rx,ry,0,0,Math.PI);ctx.lineTo(d-rx,e);ctx.lineTo(d+rx,e);ctx.closePath();ctx.fillStyle=hgrad(a,rx,c,.22,-.45);ctx.fill();ctx.strokeStyle=OL;ctx.lineWidth=LW;ctx.stroke();if(tc!==0){ctx.beginPath();ctx.ellipse(d,e,rx,ry,0,0,7);ctx.fillStyle=tc||sh(c,.25);ctx.fill();ctx.stroke()}}
function ringLines(cx,cy,r,z0,z1,n){ctx.strokeStyle='rgba(50,35,20,.28)';ctx.lineWidth=LW*.8;for(let i=1;i<n;i++){const[a,b]=P(cx,cy,z0+(z1-z0)*i/n);ctx.beginPath();ctx.ellipse(a,b,r*1.414*hw,r*1.414*hh,0,.15,Math.PI-.15);ctx.stroke()}}
function cone(cx,cy,r,z,h,c){const[a,b]=P(cx,cy,z),t=b-h*hw,rx=r*1.414*hw,ry=r*1.414*hh;ctx.beginPath();ctx.ellipse(a,b,rx,ry,0,0,Math.PI);ctx.lineTo(a,t);ctx.closePath();ctx.fillStyle=hgrad(a,rx,c,.3,-.4);ctx.fill();ctx.strokeStyle=OL;ctx.lineWidth=LW;ctx.stroke();circle(a,t,hw*.06,'#f2b632')}
function roof(x0,y0,x1,y1,z,h,c){const m=Math.min(x1-x0,y1-y0)/2,cy=(y0+y1)/2,A=P(x0,y0,z),B=P(x1,y0,z),C=P(x1,y1,z),D=P(x0,y1,z),R1=P(x0+m,cy,z+h),R2=P(x1-m,cy,z+h);
  poly([A,B,R2,R1],sh(c,.3));poly([A,D,R1],sh(c,.12));const sf=[D,C,R2,R1];poly(sf,vg(sf,c,.04));poly([B,C,R2],vg([B,C,R2],c,-.28));
  ctx.strokeStyle='rgba(60,10,0,.28)';ctx.lineWidth=LW*.8;for(let i=1;i<5;i++){const t=i/5;ctx.beginPath();ctx.moveTo(D[0]+(R1[0]-D[0])*t,D[1]+(R1[1]-D[1])*t);ctx.lineTo(C[0]+(R2[0]-C[0])*t,C[1]+(R2[1]-C[1])*t);ctx.stroke();ctx.beginPath();ctx.moveTo(C[0]+(R2[0]-C[0])*t,C[1]+(R2[1]-C[1])*t);ctx.lineTo(B[0]+(R2[0]-B[0])*t,B[1]+(R2[1]-B[1])*t);ctx.stroke()}
  ln(...R1,...R2,LW*2,'rgba(255,255,255,.35)')}
function gable(x0,y0,x1,y1,z,h,c,wc){const cy=(y0+y1)/2,A=P(x0,y0,z),B=P(x1,y0,z),C=P(x1,y1,z),D=P(x0,y1,z),R1=P(x0,cy,z+h),R2=P(x1,cy,z+h);poly([A,B,R2,R1],sh(c,.3));poly([B,C,R2],wc);const sf=[D,C,R2,R1];poly(sf,vg(sf,c,.04));
  ctx.strokeStyle='rgba(60,10,0,.28)';ctx.lineWidth=LW*.8;for(let i=1;i<4;i++){const t=i/4;ctx.beginPath();ctx.moveTo(D[0]+(R1[0]-D[0])*t,D[1]+(R1[1]-D[1])*t);ctx.lineTo(C[0]+(R2[0]-C[0])*t,C[1]+(R2[1]-C[1])*t);ctx.stroke()}ln(...R1,...R2,LW*2,'rgba(255,255,255,.35)')}
function circle(x,y,r,f,s,w){ctx.beginPath();ctx.arc(x,y,Math.max(.1,r),0,7);if(f){ctx.fillStyle=f;ctx.fill()}if(s){ctx.strokeStyle=s;ctx.lineWidth=w||LW;ctx.stroke()}}
function ln(x1,y1,x2,y2,w,c){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()}
function quadS(x0,x1,y,z0,z1,c,s){poly([P(x0,y,z0),P(x1,y,z0),P(x1,y,z1),P(x0,y,z1)],c,s)}
function quadE(y0,y1,x,z0,z1,c,s){poly([P(x,y0,z0),P(x,y1,z0),P(x,y1,z1),P(x,y0,z1)],c,s)}
function bricks(face,a0,a1,f,z0,z1,rows,col){ctx.strokeStyle=col||'rgba(70,50,25,.25)';ctx.lineWidth=LW*.7;const Q=face=='S'?(a,z)=>P(a,f,z):(a,z)=>P(f,a,z);ctx.beginPath();
  for(let r=0;r<rows;r++){const za=z0+(z1-z0)*r/rows,zb=z0+(z1-z0)*(r+1)/rows;if(r){const p=Q(a0,za),q=Q(a1,za);ctx.moveTo(...p);ctx.lineTo(...q)}const st=.32;for(let a=a0+(r%2?st/2:st);a<a1-.05;a+=st){const p=Q(a,za),q=Q(a,zb);ctx.moveTo(...p);ctx.lineTo(...q)}}ctx.stroke()}
function win(face,a0,a1,f,z0,z1){const c=NF>.05?`rgb(${Math.round(45+210*NF)},${Math.round(63+150*NF)},${Math.round(90+10*NF)})`:'#2d3f5a';if(face=='S')quadS(a0,a1,f,z0,z1,c);else quadE(a0,a1,f,z0,z1,c);
  const p=face=='S'?[P((a0+a1)/2,f,z0),P((a0+a1)/2,f,z1)]:[P(f,(a0+a1)/2,z0),P(f,(a0+a1)/2,z1)];ln(...p[0],...p[1],LW*.8,'rgba(60,35,15,.7)');if(NF>.05)glows.push([(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2,hw*1.1,NF])}
let glows=[];
function goldBall(sx,sy,r){const g=ctx.createRadialGradient(sx-r*.35,sy-r*.4,r*.1,sx,sy,r);g.addColorStop(0,'#fff7c2');g.addColorStop(.5,'#f5c21b');g.addColorStop(1,'#a8700a');circle(sx,sy,r,g,OL)}
function pile(cx,cy,z,n){const pts=[];for(let i=0;i<n;i++){const a=i*2.4,d=.06+.34*Math.sqrt(i/n);pts.push([cx+Math.cos(a)*d,cy+Math.sin(a)*d,z+(1-i/n)*.24])}pts.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);for(const p of pts){const[sx,sy]=P(...p);goldBall(sx,sy,hw*.13)}
  const[sx,sy]=P(cx,cy,z+.32);if(Math.sin(tm*3+cx*2)>.7)spark(sx-hw*.1,sy,hw*.2)}
function spark(x,y,r){ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(x,y-r);ctx.lineTo(x+r*.2,y-r*.2);ctx.lineTo(x+r,y);ctx.lineTo(x+r*.2,y+r*.2);ctx.lineTo(x,y+r);ctx.lineTo(x-r*.2,y+r*.2);ctx.lineTo(x-r,y);ctx.lineTo(x-r*.2,y-r*.2);ctx.fill()}
function sdir(cx,cy,z,a){const[a1,b1]=P(cx,cy,z),[a2,b2]=P(cx+Math.cos(a),cy+Math.sin(a),z),l=Math.hypot(a2-a1,b2-b1);return[(a2-a1)/l,(b2-b1)/l]}
function plat(x,y,s,c){if(c){prism(x+.06,y+.06,x+s-.06,y+s-.06,0,.13,c,0);return}prism(x+.04,y+.04,x+s-.04,y+s-.04,-.04,.16,'#7a5530',0);const tp=[P(x+.04,y+.04,.16),P(x+s-.04,y+.04,.16),P(x+s-.04,y+s-.04,.16),P(x+.04,y+s-.04,.16)];poly(tp,vg(tp,'#78bf45',.02),'rgba(40,70,15,.6)');
  ctx.strokeStyle='#5a9a2c';ctx.lineWidth=LW;ctx.beginPath();for(let i=0;i<s*3;i++){const a=((i*.618+x*.3)%1)*(s-.3)+.15,c=((i*.414+y*.7)%1)*(s-.3)+.15,[sx,sy]=P(x+a,y+c,.16);ctx.moveTo(sx-hw*.08,sy-hw*.1);ctx.lineTo(sx,sy);ctx.lineTo(sx+hw*.08,sy-hw*.12)}ctx.stroke();ln(...P(x+.04,y+s-.04,.16),...P(x+s-.04,y+s-.04,.16),LW*1.6,'#8fd65a')}
function rr(x,y,w,h,r){ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h)}
function withCtx(c,fn){const s=ctx;ctx=c;try{fn()}finally{ctx=s}}
function flag(x,y,z,h,col,big){const[fx,fy]=P(x,y,z),wv=Math.sin(tm*5+x)*hw*.08,s=big?1:.7;ln(fx,fy,fx,fy-hw*h,LW*1.6,'#3b2a1a');ctx.beginPath();ctx.moveTo(fx,fy-hw*h);ctx.quadraticCurveTo(fx+hw*.35*s,fy-hw*(h+.1)+wv,fx+hw*.75*s,fy-hw*(h-.08)+wv);ctx.lineTo(fx+hw*.7*s,fy-hw*(h-.32)+wv);ctx.quadraticCurveTo(fx+hw*.35*s,fy-hw*(h-.22)-wv,fx,fy-hw*(h-.42));ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=OL;ctx.lineWidth=LW;ctx.stroke();circle(fx,fy-hw*(h+.04),hw*.07,'#f2b632',OL)}
/* ---------- your art: sprite buildings ---------- */
const BSC=1.1,CHR={},CHF={},SPV={},SFL={},FIT={hut:.97,acamp:.98,airdef:.86,hall:.98,camp:.96,cannon:.92,bolt:.9,mine:.96,farm:.92,vault:.94},WSEG={slope:.69,b0:121.9,sl:.63},WSQ=.78;
function tintC(im,col){const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);if(col){x.globalCompositeOperation='source-atop';x.fillStyle=col;x.fillRect(0,0,c.width,c.height)}return c}
const IMG={},artReady=Promise.all(Object.keys(IMGSRC).filter(k=>!k.startsWith('splash')).map(k=>new Promise(r=>{const i=new Image();i.onload=()=>r([k,i]);i.onerror=()=>r([k,null]);i.src=IMGSRC[k]}))).then(list=>{for(const[k,i]of list)if(i)IMG[k]=i;for(const[k,i]of list){if(!i||/_\d$/.test(k)||k.startsWith('x_')||!(DEF[k]||k.startsWith('c_')||k=='wseg'||k=='wpil'))continue;
  if(k.startsWith('c_')){CHR[k.slice(2)]=tintC(i);CHF[k.slice(2)]=tintC(i,'rgba(255,255,255,.9)');continue}
  if(k=='wseg'||k=='wpil'){SPV[k]=[tintC(i),tintC(i,'rgba(236,178,40,.42)'),tintC(i,'rgba(140,80,220,.42)'),tintC(i,'rgba(70,190,240,.42)'),tintC(i,'rgba(25,20,35,.5)')];continue}
  const i2=IMG[k+'_2'],i3=IMG[k+'_3'];SPV[k]=i2&&i3?[tintC(i),tintC(i,'rgba(255,240,190,.10)'),tintC(i2),tintC(i2,'rgba(255,240,190,.10)'),tintC(i3)]:[tintC(i),tintC(i,'rgba(255,240,190,.10)'),tintC(i,'rgba(255,196,40,.18)'),tintC(i,'rgba(110,200,255,.16)'),tintC(i,'rgba(150,80,255,.18)')];SFL[k]=tintC(i,'rgba(255,255,255,.85)');
  const d=DEF[k],r=SPV[k][0];d.top=(2*d.s*FIT[k]*r.height/r.width-d.s*.5)*.86;if(k=='bolt')d.mz=d.top*.78;if(k=='cannon')d.mz=d.top*.7;if(k=='airdef')d.mz=d.top*.85}});
const ANC={};for(const k in V9GEO){FIT[k]=V9GEO[k][0];ANC[k]=V9GEO[k][1]}
const SPOT={acamp:[.5,.5],farm:[.6,.2],mine:[.74,.5],vault:[.45,.12],hall:[.5,.55],camp:[.5,.55]};
/* draw a packed 3D sprite (build site, scaffolding) anchored to its tiles */
function spr10(key,x,y,s){const im=IMG[key];if(!im)return;const m=W10[key.slice(2)]||[1,0],wp=2*s*hw*m[0],k=wp/im.width,hp=im.height*k,cx=P(x+s/2,y+s/2)[0],by=P(x+s,y+s)[1]+m[1]*hp;ctx.drawImage(im,cx-wp/2,by-hp,wp,hp)}
/* the 3D-rendered landscape and village plateau */
function terrain(){let ok=false;for(const part of['land','board']){const im=IMG['t_'+part],m=W10[part];if(!im||!m)continue;const pa=P(0,0),pb=P(G,G),sc=(pb[1]-pa[1])/(m[2]-m[1]);ctx.drawImage(im,pa[0]-m[0]*sc,pa[1]-m[1]*sc,im.width*sc,im.height*sc);ok=true}return ok}
function sprB(b,en,L,rv){const d=DEF[b.t],s=d.s,im=SPV[b.t][L-1],f=FIT[b.t],wp=2*s*hw*f*BSC,k=wp/im.width,hp=im.height*k,cx=P(b.x+s/2,b.y+s/2)[0],by=ANC[b.t]!=null?P(b.x+s,b.y+s)[1]+ANC[b.t]*hp:P(b.x+s,b.y+s)[1]-(1-f)*s*hh;
  let fl=1,sq=1;if(b.t=='cannon'){const a=b.ang||0;fl=Math.cos(a)-Math.sin(a)<0?-1:1}if(b.rc>0)sq=1-b.rc*.05;
  if(!thumbing){const[c0,c1]=P(b.x+s/2+.18,b.y+s/2+.18),rx=s*hw*1.02,g=ctx.createRadialGradient(c0,c1,0,c0,c1,rx);g.addColorStop(0,'rgba(18,34,8,.34)');g.addColorStop(.7,'rgba(18,34,8,.16)');g.addColorStop(1,'rgba(18,34,8,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(c0,c1,rx,s*hh*1.02,0,0,7);ctx.fill()}
  ctx.save();if(rv!=null&&rv<1){ctx.beginPath();ctx.rect(cx-wp,by-hp*rv,wp*2,hp*rv+hw*2);ctx.clip()}ctx.translate(cx,by);ctx.scale(fl,sq);ctx.drawImage(im,-wp/2,-hp,wp,hp);if(b.hit>0&&SFL[b.t]){ctx.globalAlpha=Math.min(.32,b.hit*3);ctx.drawImage(SFL[b.t],-wp/2,-hp,wp,hp);ctx.globalAlpha=1}ctx.restore();
  if(!thumbing&&mode=='home'&&(b.t=='hut'||b.t=='camp'||b.t=='hall')&&Math.random()<.03)smoke(b.x+s*.32,b.y+s*.28,d.top*(b.t=='hall'?1.35:1.1));
  const sp=SPOT[b.t],px=sp?cx+(sp[0]-.5)*wp:0,py=sp?by-hp+sp[1]*hp:0;
  if(b.t=='farm'){const pu=.5+.5*Math.sin(tm*2.4+b.x),r=hw*(1.1+.25*pu);ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,`rgba(200,120,255,${.3+.2*pu})`);g.addColorStop(1,'rgba(120,60,255,0)');ctx.fillStyle=g;ctx.fillRect(px-r,py-r,r*2,r*2);ctx.globalCompositeOperation='source-over';
    if(!thumbing&&Math.random()<.04)fxp.push({x:b.x+1.2+(Math.random()-.5)*.3,y:b.y+.8,z:d.top*.75,vx:0,vy:0,vz:.5,l:.9,r:.06,c:'#d9a0ff',g:1});if(NF>.05)glows.push([px,py,hw*1.6,NF*.6])}
  if((b.t=='mine'||b.t=='vault')&&Math.sin(tm*2.3+b.x*1.7)>.82)spark(px+Math.sin(tm*7)*hw*.2,py,hw*.22);
  if((b.t=='hall'||b.t=='camp'||b.t=='acamp')&&NF>.05)glows.push([px,py,hw*(b.t=='hall'?2.4:b.t=='acamp'?2:1.5),NF]);
  if(b.t=='acamp'&&!thumbing&&!(b.nw&&busy(b))&&Math.random()<.08)fxp.push({x:b.x+1.6,y:b.y+1.55,z:.6,vx:.05,vy:-.03,vz:.5,l:1.6,r:.08,c:'rgba(235,235,235,.5)',sm:1});
  if(L>=3&&Math.sin(tm*1.7+b.y*2)>.9)spark(cx+Math.sin(tm*3+b.x)*wp*.25,by-hp*.7,hw*.28)}
function wallSpr(x,y,L,nb){const pl=SPV.wpil[L-1],sg=SPV.wseg[L-1],wp=2*hw*.56,k=wp/pl.width,ky=k*WSQ,C=(a,c)=>P(a+.5,c+.5);
  const seg=(a,c,dir)=>{const[x0,y0]=C(a,c),[x1,y1]=C(x,y),sw=1.25*hw/k,xc=sg.width*.5,sx0=xc-sw/2,yg=WSEG.slope*xc+WSEG.b0;ctx.save();ctx.translate((x0+x1)/2,(y0+y1)/2+hh*.22);ctx.scale(dir,1);ctx.transform(1,.5-WSEG.sl,0,1,0,0);ctx.drawImage(sg,sx0,0,sw,sg.height,(sx0-xc)*k,-yg*ky,sw*k,sg.height*ky);ctx.restore()};
  if(nb(x-1,y))seg(x-1,y,1);if(nb(x,y-1))seg(x,y-1,-1);
  const[cx,cy]=C(x,y),h=pl.height*ky;ctx.drawImage(pl,cx-wp/2,cy+.56*hh-h,wp,h)}
function charThumb(k){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),im=CHR[k],s=Math.min(124/im.width,124/im.height),w=im.width*s,h=im.height*s;x.imageSmoothingQuality='high';x.drawImage(im,64-w/2,126-h,w,h);return c.toDataURL()}
function spriteThumb(t,l){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),im=t=='wall'?SPV.wpil[l-1]:SPV[t][l-1],s=Math.min(118/im.width,120/im.height),w=im.width*s,h=im.height*s;x.imageSmoothingQuality='high';x.drawImage(im,64-w/2,124-h,w,h);return c.toDataURL()}
function potion(x,y,r){ctx.fillStyle='#c98f4a';ctx.strokeStyle='#3a1468';ctx.lineWidth=1.4;rr(x-r*.28,y-r*1.05,r*.56,r*.3,r*.1);ctx.fill();ctx.stroke();const g=ctx.createRadialGradient(x-r*.3,y-r*.1,r*.1,x,y+r*.2,r*.9);g.addColorStop(0,'#f1d4ff');g.addColorStop(.5,'#a95cf5');g.addColorStop(1,'#5a1fa8');ctx.beginPath();ctx.moveTo(x-r*.22,y-r*.78);ctx.lineTo(x-r*.22,y-r*.5);ctx.arc(x,y+r*.15,r*.68,-Math.PI/2-.33,Math.PI*1.5+.33);ctx.lineTo(x+r*.22,y-r*.78);ctx.closePath();ctx.fillStyle=g;ctx.fill();ctx.stroke()}
/* ---------- buildings ---------- */
function scaffold(x,y,s,h){ctx.lineCap='round';const c='#8a5a2b',w=hw*.07;for(const[a,b]of[[.15,.15],[s-.15,.15],[.15,s-.15],[s-.15,s-.15]]){const p=P(x+a,y+b,0),q=P(x+a,y+b,h);ln(...p,...q,w,c)}
  for(const z of[h*.5,h]){const k=[[.15,.15],[s-.15,.15],[s-.15,s-.15],[.15,s-.15]].map(([a,b])=>P(x+a,y+b,z));for(let i=0;i<4;i++)ln(...k[i],...k[(i+1)%4],w*.8,c)}
  ln(...P(x+.15,y+s-.15,0),...P(x+s-.15,y+s-.15,h*.5),w*.7,c);ln(...P(x+s-.15,y+.15,0),...P(x+s-.15,y+s-.15,h*.5),w*.7,c);ctx.lineCap='butt'}
const KLOOK=[1,1,3,3,3,5,5];
function drawB(b,en,nb){const d=DEF[b.t],s=d.s,x=b.x,y=b.y,L=(b.t=='hut'||b.t=='altar')&&!thumbing?KLOOK[(mode=='raid'&&A?A.L:hallLvl())-1]||1:tier(b.t,b.lvl||1),R=ROOFC[L-1];
  if(b.dead){if(d.trap)return;poly([P(x+.08,y+.08),P(x+s-.08,y+.08),P(x+s-.08,y+s-.08),P(x+.08,y+s-.08)],'rgba(55,40,25,.5)',0);for(let i=0;i<s*s*3;i++){const a=x+.12+((i*.618)%1)*(s-.4),c=y+.12+((i*.381+.2)%1)*(s-.4);prism(a,c,a+.24,c+.2,0,.06+(i%3)*.07,i%3?'#8d8172':i%2?'#6f6559':'#7a5a3a')}return}
  if(d.trap&&en&&!b.shown)return;
  const nw=!en&&b.nw&&busy(b),site=IMG['x_site-'+s];
  if(nw&&site&&SPV[b.t]){const k=Math.max(0,1-(b.bt-NOW())/(b.bd*1000));spr10('x_site-'+s,x,y,s);spr10('x_scafb-'+s,x,y,s);sprB(b,en,tier(b.t,1),.12+.88*k);spr10('x_scaff-'+s,x,y,s);return}
  if(nw){plat(x,y,s);const k=Math.max(0,1-(b.bt-NOW())/(b.bd*1000));prism(x+.35,y+.35,x+s-.35,y+s-.35,.13,.13+k*.9,'#c9a978');scaffold(x,y,s,1.2);circle(...P(x+s-.4,y+s-.3,.13),hw*.001);prism(x+s-.55,y+s-.45,x+s-.2,y+s-.15,.13,.38,'#9a6a35');return}
  const sox=ox;if(b.hit>0)ox+=(Math.random()-.5)*hw*.16;
  if(!d.trap){const g=[P(x-.05,y-.05),P(x+s+.35,y-.05),P(x+s+.35,y+s+.2),P(x-.05,y+s+.2)];poly(g,'rgba(20,55,5,.2)',0)}
  if(b.t=='wall'&&SPV.wpil){wallSpr(x,y,L,nb);ox=sox;return}
  if(SPV[b.t]){const up=!en&&busy(b)&&!d.obs&&s>=2&&IMG['x_scafb-'+s];if(up)spr10('x_scafb-'+s,x,y,s);sprB(b,en,L);ox=sox;lvlDeco(b,en);if(up)spr10('x_scaff-'+s,x,y,s);else if(!en&&busy(b)&&!d.obs)scaffold(x,y,s,Math.min(d.top*.85,2.2));return}
  switch(b.t){
  case'wall':{const c=WALLC[L-1];if(nb(x-1,y)){prism(x-.2,y+.3,x+.2,y+.7,0,.46,c);bricks('S',x-.2,x+.2,y+.7,0,.46,2)}if(nb(x,y-1)){prism(x+.3,y-.2,x+.7,y+.2,0,.46,c);bricks('E',y-.2,y+.2,x+.7,0,.46,2)}
    prism(x+.18,y+.18,x+.82,y+.82,0,.6,c);bricks('S',x+.18,x+.82,y+.82,0,.6,3);bricks('E',y+.18,y+.82,x+.82,0,.6,3);prism(x+.12,y+.12,x+.88,y+.88,.6,.74,WALLC[L-1],WALLT[L-1]);if(L==3){const[a,c2]=P(x+.5,y+.5,.74);circle(a,c2,hw*.1,'#f2b632',OL)}break}
  case'hall':{plat(x,y,3);const tw=(a,c)=>{cyl(x+a,y+c,.3,.13,1.8,'#cdbf9f');ringLines(x+a,y+c,.3,.13,1.8,5);const[wx,wy]=P(x+a+.2,y+c+.2,1.3);circle(wx,wy,hw*.07,NF>.1?'#ffd36b':'#2d3f5a');cone(x+a,y+c,.4,1.8,.75,R)};
    if(L>=3)tw(.45,.45);
    const wc=L==3?'#dcd2e8':'#e8d7b0';prism(x+.4,y+.4,x+2.6,y+2.6,.13,1.25,wc);bricks('S',x+.4,x+2.6,y+2.6,.13,1.25,6);bricks('E',y+.4,y+2.6,x+2.6,.13,1.25,6);
    poly([P(x+1.12,y+2.6,.13),P(x+1.88,y+2.6,.13),P(x+1.88,y+2.6,.74),P(x+1.5,y+2.6,.96),P(x+1.12,y+2.6,.74)],'#5a3519');ln(...P(x+1.5,y+2.6,.13),...P(x+1.5,y+2.6,.92),LW,'#2a1606');
    if(NF>.05)glows.push([...P(x+1.5,y+2.7,.4),hw*1.8,NF]);
    for(const a of[.58,2.12])win('S',x+a,x+a+.3,y+2.6,.55,.95);for(const a of[.8,1.9])win('E',y+a,y+a+.3,x+2.6,.55,.95);
    prism(x+.32,y+.32,x+2.68,y+2.68,1.25,1.42,'#8a5a2b');roof(x+.2,y+.2,x+2.8,y+2.8,1.42,1.05,R);
    {const[a,c]=P(x+2.1,y+.9,1.9);if(!en&&tm%0.3<.02)smoke(x+2.1,y+.9,2.2)}
    prism(x+1.95,y+.75,x+2.25,y+1.05,1.5,2.05,'#9a8e7c');flag(x+1.5,y+1.5,2.45,1.1,en?'#d8392b':'#2f6fd6',1);
    if(L>=2){tw(2.55,.45);tw(.45,2.55)}if(L>=3)tw(2.55,2.55);
    if(L>=2){const[a,c]=P(x+1.5,y+2.65,1.15);circle(a,c,hw*.2,'#f2b632',OL);circle(a,c,hw*.1,R)}break}
  case'hut':{plat(x,y,2);prism(x+.32,y+.38,x+1.62,y+1.6,.13,.3,'#8f877a','#aaa294');bricks('S',x+.32,x+1.62,y+1.6,.13,.3,1);bricks('E',y+.38,y+1.6,x+1.62,.13,.3,1);
    prism(x+.4,y+.46,x+1.54,y+1.52,.3,.95,'#c08a52');ctx.strokeStyle='rgba(70,40,15,.45)';ctx.lineWidth=LW*.8;for(const z of[.43,.56,.69,.82])ln(...P(x+.4,y+1.52,z),...P(x+1.54,y+1.52,z),LW*.7,'rgba(70,40,15,.45)'),ln(...P(x+1.54,y+.46,z),...P(x+1.54,y+1.52,z),LW*.7,'rgba(70,40,15,.45)');
    for(const[a,c]of[[.4,1.52],[1.54,1.52],[1.54,.46]])ln(...P(x+a,y+c,.3),...P(x+a,y+c,.97),hw*.09,'#6b4423');
    poly([P(x+.78,y+1.52,.3),P(x+1.1,y+1.52,.3),P(x+1.1,y+1.52,.72),P(x+.94,y+1.52,.8),P(x+.78,y+1.52,.72)],'#5a3519');circle(...P(x+1.04,y+1.52,.52),hw*.04,'#f2b632');win('E',y+.75,y+1.1,x+1.54,.5,.74);
    prism(x+.62,y+.6,x+.86,y+.84,.95,1.55,'#8f877a','#a8a094');if(!en&&tm%.4<.02)smoke(x+.74,y+.72,1.62);roof(x+.28,y+.34,x+1.66,y+1.64,.95,.62,'#e07a2a');
    prism(x+1.62,y+1.2,x+1.92,y+1.8,.13,.36,'#a8763e','#c9935a');{const[a,c]=P(x+1.78,y+1.45,.37);ln(a-hw*.18,c,a+hw*.12,c-hw*.05,hw*.06,'#6b4423');ln(a+hw*.08,c-hw*.12,a+hw*.2,c+hw*.02,hw*.11,'#9aa0a8')}
    for(let k=0;k<3;k++)prism(x+.12,y+.5+k*.03,x+.3,y+1.45,.13+k*.07,.2+k*.07,k%2?'#d9a868':'#c9935a');break}
  case'mine':{plat(x,y,2);prism(x+.25,y+.25,x+1.75,y+1.75,.13,.55,'#8d7b66','#a3917a');bricks('S',x+.25,x+1.75,y+1.75,.13,.55,2,'rgba(40,30,20,.22)');prism(x+.4,y+.35,x+1.3,y+1.25,.55,.95,'#9c8770','#b49f86');
    poly([P(x+.5,y+1.75,.13),P(x+1.1,y+1.75,.13),P(x+1.1,y+1.75,.42),P(x+.8,y+1.75,.52),P(x+.5,y+1.75,.42)],'#1f1712');if(NF>.05)glows.push([...P(x+.8,y+1.8,.3),hw*1.2,NF*.8]);
    ctx.lineCap='round';const fr=[P(x+.5,y+1.75,.13),P(x+.5,y+1.75,.46),P(x+1.1,y+1.75,.46),P(x+1.1,y+1.75,.13)];for(let i=0;i<3;i++)ln(...fr[i],...fr[i+1],hw*.1,'#7a4b22');
    for(const o of[.62,.98])ln(...P(x+o,y+1.75,.13),...P(x+o,y+1.98,.12),LW*1.2,'#555');
    const A1=P(x+1.52,y+.45,.55),A2=P(x+1.52,y+.45,1.5),B1=P(x+1.52,y+1.15,.55),B2=P(x+1.52,y+1.15,1.5);ln(...A1,...A2,hw*.1,'#6b4423');ln(...B1,...B2,hw*.1,'#6b4423');ln(...A2,...B2,hw*.11,'#6b4423');
    {const[wx,wy]=P(x+1.52,y+.8,1.5);ctx.strokeStyle='#3b2a1a';ctx.lineWidth=LW*1.6;ctx.beginPath();ctx.ellipse(wx,wy,hw*.2,hw*.28,0,0,7);ctx.stroke();for(let k=0;k<3;k++){const a=tm*2+k*1.05;ln(wx-Math.cos(a)*hw*.2,wy-Math.sin(a)*hw*.28,wx+Math.cos(a)*hw*.2,wy+Math.sin(a)*hw*.28,LW,'#3b2a1a')}}
    ctx.lineCap='butt';pile(x+.85,y+.8,.95,3+2*L);if(L>=2)prism(x+1.25,y+1.4,x+1.7,y+1.72,.55,.75,'#6e4320');if(L>=2){const[a,c]=P(x+1.47,y+1.56,.8);goldBall(a,c,hw*.12);goldBall(a+hw*.15,c,hw*.1)}break}
  case'farm':{prism(x+.06,y+.06,x+1.94,y+1.94,0,.1,'#7a5530','#94683a');
    for(let i=0;i<4;i++){const a=y+.22+i*.4,cc=L==3?(i%2?'#c9d34a':'#dfe25a'):(i%2?'#d9b53c':'#ebcb50');prism(x+.18,a,x+1.12,a+.24,.1,.28+Math.sin(tm*2+i)*.015,cc);for(let j=0;j<4;j++){const[p,q]=P(x+.3+j*.24,a+.12,.3);ln(p,q,p+hw*.02,q-hw*.12,LW,'#a8862a')}}
    prism(x+1.25,y+1.25,x+1.8,y+1.8,.1,.34,'#c98d3a','#e7b85c');
    cyl(x+1.5,y+.75,.3,.1,1.2,'#efe4cc');ringLines(x+1.5,y+.75,.3,.1,1.2,4);quadS(x+1.38,x+1.62,y+1.17,.1,.42,'#5a3519');win('S',x+1.43,x+1.57,y+1.17,.7,.88);cone(x+1.5,y+.75,.36,1.2,.5,R);
    {const[hx,hy]=P(x+1.6,y+1.08,1.05);for(let k=0;k<4;k++){const a=tm*1.6*(L)+k*Math.PI/2,c=Math.cos(a),s2=Math.sin(a),l=hw*.95,w=hw*.22,i0=[hx+c*l*.15,hy+s2*l*.15],e=[hx+c*l,hy+s2*l];poly([i0,e,[e[0]-s2*w,e[1]+c*w],[i0[0]-s2*w*.6,i0[1]+c*w*.6]],'#f7efda');ln(i0[0]-s2*w*.3,i0[1]+c*w*.3,e[0]-s2*w*.5,e[1]+c*w*.5,LW*.7,'rgba(90,60,30,.5)')}circle(hx,hy,hw*.1,'#6b4423',OL)}break}
  case'vault':{plat(x,y,2);prism(x+.32,y+.32,x+1.68,y+1.68,.13,.9,'#62768b','#7d92a8');prism(x+.3,y+.3,x+1.7,y+1.7,.4,.52,L>=2?'#e8b93a':'#c79a2e',0);prism(x+.3,y+.3,x+1.7,y+1.7,.75,.82,L==3?'#9b6ad8':'#c79a2e',0);
    for(const[a,c]of[[.32,.32],[1.68,.32],[.32,1.68],[1.68,1.68]]){const[sx,sy]=P(x+a,y+c,.9);circle(sx,sy,hw*.09,'#f2c94c',OL)}
    {const[sx,sy]=P(x+1,y+1.68,.26);circle(sx,sy,hw*.15,'#f2c94c',OL);circle(sx,sy+hw*.02,hw*.05,'#3a2a10')}
    pile(x+1,y+1,.9,4+L*4);break}
  case'camp':{plat(x,y,2);prism(x+.3,y+.45,x+1.7,y+1.55,.13,.8,'#b98450');ctx.strokeStyle='rgba(70,40,15,.4)';ctx.lineWidth=LW*.8;for(const z of[.28,.43,.58])ln(...P(x+.3,y+1.55,z),...P(x+1.7,y+1.55,z),LW*.7,'rgba(70,40,15,.4)');
    poly([P(x+.82,y+1.55,.13),P(x+1.18,y+1.55,.13),P(x+1.18,y+1.55,.55),P(x+1,y+1.55,.64),P(x+.82,y+1.55,.55)],'#5a3519');win('S',x+.42,x+.65,y+1.55,.42,.62);win('S',x+1.35,x+1.58,y+1.55,.42,.62);
    {const[sx,sy]=P(x+1.7,y+1,.48);circle(sx,sy,hw*.22,en?'#c0392b':'#2f6fd6',OL);ln(sx-hw*.12,sy-hw*.12,sx+hw*.12,sy+hw*.12,LW*1.3,'#eef');ln(sx+hw*.12,sy-hw*.12,sx-hw*.12,sy+hw*.12,LW*1.3,'#eef')}
    gable(x+.2,y+.36,x+1.8,y+1.64,.8,.55,R,sh('#b98450',-.25));prism(x+.5,y+.6,x+.7,y+.8,1.0,1.35,'#8f8578');if(!en&&tm%.35<.02)smoke(x+.6,y+.7,1.45);
    flag(x+.25,y+1.75,0,1.35,en?'#d8392b':'#f2b632');for(let i=0;i<L;i++){const[a,c]=P(x+1.88,y+.4+i*.32,0);ln(a,c,a,c-hw*.5,LW*1.5,'#6b4423');circle(a,c-hw*.55,hw*.08,'#c9ced6',OL)}break}
  case'altar':{plat(x,y,2);prism(x+.12,y+.12,x+1.88,y+1.88,.13,.27,'#9a9284','#bdb5a5');prism(x+.32,y+.32,x+1.68,y+1.68,.27,.42,'#a8a092','#cac2b1');prism(x+.52,y+.52,x+1.48,y+1.48,.42,.57,'#b5ad9e','#ddd5c3');
    bricks('S',x+.12,x+1.88,y+1.88,.13,.27,1);bricks('E',y+.12,y+1.88,x+1.88,.13,.27,1);
    {const[a,c]=P(x+1,y+1,.575),pu=.6+.4*Math.sin(tm*2.2);ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(a,c,0,a,c,hw*.9);g.addColorStop(0,`rgba(255,180,60,${.55*pu})`);g.addColorStop(1,'rgba(255,90,20,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(a,c,hw*.9,hh*.9,0,0,7);ctx.fill();ctx.restore();
      ctx.strokeStyle=`rgba(255,170,60,${.5+.4*pu})`;ctx.lineWidth=LW*1.3;ctx.beginPath();ctx.ellipse(a,c,hw*.62,hh*.62,0,0,7);ctx.stroke();ctx.beginPath();ctx.ellipse(a,c,hw*.4,hh*.4,0,0,7);ctx.stroke();for(let k=0;k<6;k++){const an=k*1.047+tm*.4;ln(a+Math.cos(an)*hw*.4,c+Math.sin(an)*hh*.4,a+Math.cos(an)*hw*.62,c+Math.sin(an)*hh*.62,LW,'rgba(255,200,90,.8)')}if(NF>.05)glows.push([a,c,hw*1.6,NF])}
    for(const[a,c2]of[[.3,1.7],[1.7,.3],[1.7,1.7]]){const[p,q]=P(x+a,y+c2,.27);ln(p,q,p,q-hw*.95,hw*.1,'#3b2a1a');ln(p,q,p,q-hw*.95,hw*.05,'#e2b74f');const bx=q-hw*1.0;ctx.fillStyle='#5a3519';ctx.beginPath();ctx.moveTo(p-hw*.2,bx);ctx.lineTo(p+hw*.2,bx);ctx.lineTo(p+hw*.12,bx+hw*.14);ctx.lineTo(p-hw*.12,bx+hw*.14);ctx.closePath();ctx.fill();ctx.strokeStyle=OL;ctx.lineWidth=LW;ctx.stroke();
      const fl=hw*(.32+.06*Math.sin(tm*11+a*5));ctx.fillStyle='#ff8a1e';ctx.beginPath();ctx.moveTo(p-hw*.16,bx);ctx.quadraticCurveTo(p-hw*.12,bx-fl*.7,p,bx-fl);ctx.quadraticCurveTo(p+hw*.12,bx-fl*.7,p+hw*.16,bx);ctx.fill();ctx.fillStyle='#ffe07a';ctx.beginPath();ctx.moveTo(p-hw*.07,bx);ctx.quadraticCurveTo(p,bx-fl*.6,p+hw*.07,bx);ctx.fill();if(NF>.05)glows.push([p,bx-fl*.4,hw*1.3,NF]);if(!thumbing&&Math.random()<.05)fxp.push({x:x+a,y:y+c2,z:1.25,vx:0,vy:0,vz:.8,l:.5,r:.05,c:'#ffb02a',g:1})}
    if(!en&&!busy(b)&&mode=='home'){drawU({t:Object.keys(HS).filter(k=>hallLvl()>=HS[k].kl).pop()||'hero',x:x+1,y:y+1.05,hp:1,max:1,dir:1,lg:0,zb:.57,idle:1},1)}break}
  case'lab':{plat(x,y,2);prism(x+.28,y+.34,x+1.72,y+1.66,.13,.82,'#b9b0a0');bricks('S',x+.28,x+1.72,y+1.66,.13,.82,5);bricks('E',y+.34,y+1.66,x+1.72,.13,.82,5);
    poly([P(x+.82,y+1.66,.13),P(x+1.18,y+1.66,.13),P(x+1.18,y+1.66,.58),P(x+1,y+1.66,.68),P(x+.82,y+1.66,.58)],'#4a2c6a');ln(...P(x+1,y+1.66,.13),...P(x+1,y+1.66,.66),LW,'#2a1640');
    win('S',x+.42,x+.66,y+1.66,.42,.66);win('E',y+.6,y+.84,x+1.72,.42,.66);win('E',y+1.12,y+1.36,x+1.72,.42,.66);
    prism(x+.22,y+.28,x+1.78,y+1.72,.82,.94,R,sh(R,.15));
    cyl(x+1.52,y+.55,.17,.94,1.55,'#c77a3a');ringLines(x+1.52,y+.55,.17,.94,1.55,3);{const[a,c]=P(x+1.52,y+.55,1.55);ctx.beginPath();ctx.ellipse(a,c,.17*1.414*hw,.17*1.414*hh,0,0,7);ctx.fillStyle='#5a2f12';ctx.fill();if(!en&&!thumbing&&Math.random()<.06)fxp.push({x:x+1.52,y:y+.55,z:1.6,vx:.1,vy:-.05,vz:.6,l:1.4,r:.1,c:'rgba(200,140,255,.55)',sm:1})}
    {const[a,c]=P(x+.95,y+1.05,.94),rx=.6*1.414*hw,ry=.6*1.414*hh,dh=hw*1.05;cyl(x+.95,y+1.05,.62,.94,1.02,'#e2b74f');
      ctx.save();ctx.beginPath();ctx.ellipse(a,c-hw*.08,rx,ry,0,0,Math.PI);ctx.ellipse(a,c-hw*.08,rx,dh,0,Math.PI,0);ctx.closePath();const gg=ctx.createRadialGradient(a-rx*.3,c-dh*.6,rx*.1,a,c-dh*.3,rx*1.2);gg.addColorStop(0,'rgba(235,250,255,.75)');gg.addColorStop(1,'rgba(120,200,230,.45)');ctx.fillStyle=gg;ctx.fill();ctx.clip();
      const lv=c-dh*.35+Math.sin(tm*2)*hw*.03,lq=ctx.createLinearGradient(0,lv,0,c+ry);lq.addColorStop(0,'#d78cff');lq.addColorStop(1,'#6a22b8');ctx.fillStyle=lq;ctx.fillRect(a-rx,lv,rx*2,c+ry-lv);
      for(let k=0;k<6;k++){const bp=(tm*.5+k*.17)%1,bx=a+Math.sin(k*2.1+tm)*rx*.5,by=c+ry*.6-bp*(c+ry*.6-lv);circle(bx,by,hw*(.04+.02*(k%3)),'rgba(255,240,255,.8)')}ctx.restore();
      ctx.beginPath();ctx.ellipse(a,c-hw*.08,rx,dh,0,Math.PI,0);ctx.strokeStyle='#2b1a10';ctx.lineWidth=LW*1.4;ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=LW*1.6;ctx.beginPath();ctx.ellipse(a,c-hw*.08,rx*.75,dh*.8,0,Math.PI*1.15,Math.PI*1.45);ctx.stroke();
      circle(a,c-hw*.08-dh,hw*.09,'#e2b74f',OL);ctx.save();ctx.globalCompositeOperation='lighter';const gl=ctx.createRadialGradient(a,c-dh*.3,0,a,c-dh*.3,rx*1.5);gl.addColorStop(0,`rgba(200,120,255,${.25+.1*Math.sin(tm*3)})`);gl.addColorStop(1,'rgba(150,60,255,0)');ctx.fillStyle=gl;ctx.fillRect(a-rx*1.5,c-dh*1.8,rx*3,dh*2.5);ctx.restore();if(NF>.05)glows.push([a,c-dh*.4,hw*1.8,NF])}
    {const[p,q]=P(x+.36,y+1.82,.16);ctx.fillStyle='#8a5a2b';rr(p-hw*.3,q-hw*.12,hw*.6,hw*.12,2);ctx.fill();for(const[o,col]of[[-.18,'#7be07b'],[0,'#ff7a5a'],[.18,'#8fd0ff']]){circle(p+hw*o,q-hw*.2,hw*.08,col,OL);ln(p+hw*o,q-hw*.28,p+hw*o,q-hw*.36,hw*.05,'#e8e2d4')}}
    break}
  case'bolt':{plat(x,y,2);cyl(x+1,y+1,.6,.13,1.05,'#a69b8a');ringLines(x+1,y+1,.6,.13,1.05,5);win('S',x+.92,x+1.08,y+1.6,.5,.72);
    cyl(x+1,y+1,.72,1.05,1.2,'#c2b7a4');
    const mer=f=>{for(let k=0;k<8;k++){const a=k*Math.PI/4+.39,c=Math.cos(a),s2=Math.sin(a);if((c+s2<0)!==f)continue;const mx=x+1+c*.6,my=y+1+s2*.6;prism(mx-.1,my-.1,mx+.1,my+.1,1.18,1.42,L==3?'#e2b74f':'#c9bfac')}};
    mer(true);{const[cx,cy]=P(x+1,y+1,1.3),[dx,dy]=sdir(x+1,y+1,1.3,b.ang||0),px=-dy,py=dx,rc=b.rc>0?b.rc*hw*.3:0;ctx.lineCap='round';
      ln(cx-dx*(hw*.4+rc),cy-dy*(hw*.4+rc),cx+dx*hw*.55,cy+dy*hw*.55,hw*.22,'#3b220e');ln(cx-dx*(hw*.4+rc),cy-dy*(hw*.4+rc),cx+dx*hw*.55,cy+dy*hw*.55,hw*.13,L>=2?'#b0743a':'#8a5426');
      const fx=cx+dx*hw*.3,fy=cy+dy*hw*.3,a1=[fx+px*hw*.6-dx*hw*.18,fy+py*hw*.6-dy*hw*.18],a2=[fx-px*hw*.6-dx*hw*.18,fy-py*hw*.6-dy*hw*.18];
      ctx.strokeStyle='#3b220e';ctx.lineWidth=hw*.13;ctx.beginPath();ctx.moveTo(...a1);ctx.quadraticCurveTo(fx+dx*hw*.2,fy+dy*hw*.2,...a2);ctx.stroke();
      ctx.strokeStyle='#f3ead2';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(...a1);ctx.lineTo(cx-dx*(hw*.2+rc),cy-dy*(hw*.2+rc));ctx.lineTo(...a2);ctx.stroke();
      if(!(b.rc>.5))ln(cx-dx*hw*.15,cy-dy*hw*.15,cx+dx*hw*.75,cy+dy*hw*.75,hw*.06,'#e3e7ec');ctx.lineCap='butt'}
    mer(false);if(L>=2)flag(x+1.55,y+1.55,1.42,.7,en?'#d8392b':'#2f6fd6');break}
  case'cannon':{cyl(x+1,y+1,.82,0,.24,'#948d80','#b8b1a2');ringLines(x+1,y+1,.82,0,.24,2);prism(x+.72,y+.72,x+1.28,y+1.28,.24,.48,'#7a4b25');
    const[cx,cy]=P(x+1,y+1,.62),[dx,dy]=sdir(x+1,y+1,.62,b.ang||0),px=-dy,py=dx,rc=b.rc>0?b.rc*hw*.35:0,bx=cx-dx*rc,by=cy-dy*rc;
    for(const sg of[1,-1]){circle(bx+px*hw*.36*sg,by+py*hw*.2*sg+hw*.08,hw*.2,'#5a3416',OL);circle(bx+px*hw*.36*sg,by+py*hw*.2*sg+hw*.08,hw*.06,'#c9a060')}
    circle(bx-dx*hw*.22,by-dy*hw*.22,hw*.25,'#26282d',OL);ctx.lineCap='round';
    const e=[bx+dx*hw*.85,by+dy*hw*.85];ln(bx-dx*hw*.2,by-dy*hw*.2,...e,hw*.46,'#121316');ln(bx-dx*hw*.2,by-dy*hw*.2,...e,hw*.34,'#33363d');
    ln(bx-dx*hw*.1,by-dy*hw*.1-hw*.07,e[0]-dx*hw*.1,e[1]-dy*hw*.1-hw*.07,hw*.09,'#868b96');
    if(L>=2){const m=[bx+dx*hw*.35,by+dy*hw*.35];ln(m[0]-px*hw*.17,m[1]-py*hw*.17,m[0]+px*hw*.17,m[1]+py*hw*.17,hw*.1,L==3?'#b98ef0':'#e2b74f')}
    circle(e[0],e[1],hw*.15,'#121316');ctx.lineCap='butt';break}
  case'mortar':{plat(x,y,2);for(let k=0;k<12;k++){const an=k/12*Math.PI*2,mx=x+1+Math.cos(an)*.86,my=y+1+Math.sin(an)*.86;if(Math.cos(an)+Math.sin(an)>.6)continue;const[a,c]=P(mx,my,.2);ctx.fillStyle=k%2?'#cdb682':'#bfa571';ctx.beginPath();ctx.ellipse(a,c,hw*.22,hw*.13,0,0,7);ctx.fill();ctx.strokeStyle=OL;ctx.lineWidth=LW*.8;ctx.stroke()}cyl(x+1,y+1,.78,.13,.5,'#9a9080','#7d7466');ringLines(x+1,y+1,.78,.13,.5,3);{const[a,c]=P(x+1,y+1,.5);ctx.beginPath();ctx.ellipse(a,c,.58*1.414*hw,.58*1.414*hh,0,0,7);ctx.fillStyle='#4a4238';ctx.fill()}
    for(let k=0;k<5;k++){const[a,c]=P(x+1.35+(k%2)*.12,y+.45+k*.08,.52);circle(a,c,hw*.09,'#2a2b30',OL)}
    for(let k=0;k<12;k++){const an=k/12*Math.PI*2;if(!(Math.cos(an)+Math.sin(an)>.6))continue;const[a,c]=P(x+1+Math.cos(an)*.86,y+1+Math.sin(an)*.86,.2);ctx.fillStyle=k%2?'#cdb682':'#bfa571';ctx.beginPath();ctx.ellipse(a,c,hw*.22,hw*.13,0,0,7);ctx.fill();ctx.strokeStyle=OL;ctx.lineWidth=LW*.8;ctx.stroke()}
    {const an=b.ang||.8,tx=x+1+Math.cos(an)*.28,ty=y+1+Math.sin(an)*.28,[a,c]=P(x+1,y+1,.55),[e,f]=P(tx,ty,1.15),rc=b.rc>0?b.rc*hw*.2:0;ctx.lineCap='round';ln(a,c+rc,e,f+rc,hw*.62,'#121316');ln(a,c+rc,e,f+rc,hw*.5,'#3d4048');ln(a-hw*.1,c+rc,e-hw*.1,f+rc,hw*.1,'#8a8f99');
      ctx.beginPath();ctx.ellipse(e,f+rc,hw*.26,hw*.18,0,0,7);ctx.fillStyle='#0b0b0d';ctx.fill();ctx.strokeStyle='#5b5f68';ctx.lineWidth=LW*1.5;ctx.stroke();if(L>=2)circle(a,c,hw*.12,L==3?'#b98ef0':'#e2b74f',OL);ctx.lineCap='butt'}break}
  case'airdef':{plat(x,y,2);prism(x+.3,y+.3,x+1.7,y+1.7,.13,.38,'#8b8478','#a8a194');bricks('S',x+.3,x+1.7,y+1.7,.13,.38,1);cyl(x+1,y+1,.48,.38,.72,'#6d7b8b');
    {const[cx,cy]=P(x+1,y+1,.8),[dx,dy]=sdir(x+1,y+1,.8,b.ang||0),px=-dy,py=dx;ctx.lineCap='round';
      for(const o of[-1,0,1]){const bx=cx+px*hw*.22*o,by=cy+py*hw*.22*o-(b.rc>0?b.rc*hw*.2:0);const e=[bx+dx*hw*.45,by+dy*hw*.45-hw*.75];ln(bx,by,...e,hw*.22,'#1d1f24');ln(bx,by,...e,hw*.15,'#e8e2d4');if(!(b.rc>.4&&o==0))circle(e[0],e[1],hw*.09,'#d8392b',OL)}
      ctx.lineCap='butt';circle(cx,cy,hw*.18,L>=2?'#f2b632':'#5d6a78',OL)}break}
  case'bomb':{const[a,c]=P(x+.5,y+.5,.05);ctx.globalAlpha=en?1:.92;circle(a,c+hw*.06,hw*.3,'#2a2b30',OL);circle(a-hw*.1,c-hw*.04,hw*.08,'#6b6f78');ln(a+hw*.12,c-hw*.18,a+hw*.25,c-hw*.35,LW*1.5,'#a87a3a');circle(a+hw*.27,c-hw*.38,hw*.06,Math.sin(tm*12)>0?'#ffd34d':'#ff7a2a');ctx.globalAlpha=1;break}
  case'spring':{prism(x+.18,y+.18,x+.82,y+.82,0,.08,'#8a5a2b','#b07a3f');ctx.strokeStyle='#9aa0a8';ctx.lineWidth=LW*1.4;for(let i=0;i<3;i++){const[a,c]=P(x+.5,y+.5,.12+i*.07);ctx.beginPath();ctx.ellipse(a,c,hw*.3,hh*.3,0,0,7);ctx.stroke()}break}
  }
  ox=sox;lvlDeco(b,en);
  if(!en&&busy(b))scaffold(x,y,s,d.top*.85);
}
const LVC=['#c0392b','#2f6fd6','#f2b632','#3fd0e8','#b06cff'];
function lvlDeco(b,en){const L=tier(b.t,b.lvl||1),d=DEF[b.t],s=d.s,x=b.x,y=b.y;if(L<2||d.trap||b.t=='wall'||b.dead)return;
  if(L>=4){const[a,c]=P(x+s/2,y+s/2,.02);ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(a,c,0,a,c,s*hw*.95);g.addColorStop(0,L==5?'rgba(190,120,255,0)':'rgba(90,200,255,0)');g.addColorStop(.75,L==5?`rgba(190,120,255,${.16+.06*Math.sin(tm*2+x)})`:`rgba(90,200,255,${.14+.05*Math.sin(tm*2+x)})`);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(a,c,s*hw*.95,s*hh*.95,0,0,7);ctx.fill();ctx.restore()}
  const col=LVC[L-1],pole=(px,py)=>{const[a,c]=P(px,py,.13),h=hw*(.55+.08*s),wv=Math.sin(tm*5+px*3)*hw*.05;ln(a,c,a,c-h,LW*1.5,'#3b2a1a');circle(a,c-h,hw*.05,'#f2d27a');ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(a,c-h+hw*.03);ctx.lineTo(a-hw*.24,c-h+hw*.1+wv);ctx.lineTo(a-hw*.18,c-h+hw*.2+wv);ctx.lineTo(a-hw*.28,c-h+hw*.32+wv);ctx.lineTo(a,c-h+hw*.3);ctx.closePath();ctx.fill();ctx.strokeStyle=OL;ctx.lineWidth=LW*.8;ctx.stroke()};
  pole(x+.12,y+s-.12);if(L>=3)pole(x+s-.12,y+.12);
  if(L==5&&!thumbing&&Math.random()<.03)fxp.push({x:x+Math.random()*s,y:y+Math.random()*s,z:.3,vx:0,vy:0,vz:.7,l:1,r:.06,c:'#e2c8ff',g:1})}
function bubble(b){const d=DEF[b.t],s=d.s,[tx,ty]=P(b.x+s/2,b.y+s/2,d.top+.25);
  if(mode=='raid'){if(b.stun>0&&b.frz&&!b.dead){const x=b.x,y=b.y;poly([P(x,y,.05),P(x+s,y,.05),P(x+s,y+s,.05),P(x,y+s,.05)],'rgba(170,230,255,.35)','rgba(220,245,255,.8)',LW*1.4);for(let i=0;i<4;i++){const[a,c]=P(x+.3+(i%2)*(s-.6),y+.3+(i>>1)*(s-.6),.1);poly([[a,c-hw*.45],[a+hw*.12,c-hw*.1],[a,c],[a-hw*.12,c-hw*.1]],'rgba(200,245,255,.85)','#5fb4d8',LW)}}
    if(b.stun>0&&!b.dead)for(let i=0;i<3;i++){const a=tm*5+i*2.1;spark(tx+Math.cos(a)*hw*.5,ty-hw*.3+Math.sin(a)*hw*.18,hw*.16)}if(!b.dead&&b.hp<b.max&&!d.trap){const bw=Math.max(s*hw*.8,hw*1.1);ctx.fillStyle='#1a0f08';rr(tx-bw/2,ty-6,bw,8,4);ctx.fill();ctx.fillStyle=b.hp/b.max>.4?'#5cd65c':'#ef5b3a';rr(tx-bw/2+1.5,ty-4.5,(bw-3)*b.hp/b.max,5,3);ctx.fill()}return}
  if(busy(b)){const rem=(b.bt-NOW())/1000,k=1-rem/b.bd,bw=Math.max(s*hw*.95,hw*1.6);ctx.fillStyle='#1a0f08';rr(tx-bw/2,ty-8,bw,11,5);ctx.fill();ctx.fillStyle='#7be04a';rr(tx-bw/2+2,ty-6,(bw-4)*Math.max(.02,k),7,3);ctx.fill();
    ctx.font=`400 ${Math.max(12,hw*.5)}px 'Lilita One',sans-serif`;ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#1a0f08';ctx.strokeText(fmt(rem),tx,ty-12);ctx.fillStyle='#fff';ctx.fillText(fmt(rem),tx,ty-12);return}
  if(d.prod&&b.st>=10){const bob=Math.sin(tm*3+b.x)*hw*.08,qy=ty-hw*.3+bob;ctx.fillStyle='#fffaf0';ctx.strokeStyle='#2b1a10';ctx.lineWidth=2;ctx.beginPath();ctx.arc(tx,qy,hw*.42,0,7);ctx.moveTo(tx-hw*.12,qy+hw*.38);ctx.lineTo(tx,qy+hw*.6);ctx.lineTo(tx+hw*.12,qy+hw*.38);ctx.fill();ctx.stroke();
    if(d.prod=='gold')goldBall(tx,qy,hw*.24);else potion(tx,qy+hw*.04,hw*.3)}}
/* ---------- characters ---------- */
function chibi(k,col,skin,wk,noLegs){if(!noLegs){ctx.fillStyle='#3a2a1c';rr(-k*.3,-k*.42+wk,k*.22,k*.42-wk,k*.08);ctx.fill();ctx.stroke();rr(k*.06,-k*.42-wk,k*.22,k*.42+wk,k*.08);ctx.fill();ctx.stroke()}
  const g=ctx.createLinearGradient(0,-k*1.12,0,-k*.34);g.addColorStop(0,sh(col,.28));g.addColorStop(1,sh(col,-.3));ctx.fillStyle=g;rr(-k*.45,-k*1.12,k*.9,k*.78,k*.3);ctx.fill();ctx.stroke();
  ctx.fillStyle='#6b4423';ctx.fillRect(-k*.44,-k*.56,k*.88,k*.1);circle(0,-k*.51,k*.07,'#f2b632');
  const hg=ctx.createRadialGradient(-k*.12,-k*1.58,k*.05,0,-k*1.45,k*.46);hg.addColorStop(0,sh(skin,.25));hg.addColorStop(1,sh(skin,-.12));circle(0,-k*1.45,k*.44,hg,INK,ctx.lineWidth);
  ctx.fillStyle=INK;rr(k*.1,-k*1.56,k*.09,k*.15,k*.04);ctx.fill();rr(k*.28,-k*1.56,k*.09,k*.15,k*.04);ctx.fill();ctx.fillStyle='rgba(230,90,80,.35)';circle(k*.05,-k*1.33,k*.07,'rgba(230,90,80,.35)')}
function legs2(k,wk,c,bt){ctx.fillStyle=c;rr(-k*.3,-k*.5+wk,k*.24,k*.5-wk,k*.08);ctx.fill();ctx.stroke();rr(k*.06,-k*.5-wk,k*.24,k*.5+wk,k*.08);ctx.fill();ctx.stroke();ctx.fillStyle=bt;rr(-k*.34,-k*.15,k*.32,k*.15,k*.05);ctx.fill();ctx.stroke();rr(k*.02,-k*.15,k*.32,k*.15,k*.05);ctx.fill();ctx.stroke()}
function torso2(k,c,y0,y1,wt,wb){const g=ctx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,sh(c,.22));g.addColorStop(1,sh(c,-.3));ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-k*wt,y0+k*.14);ctx.quadraticCurveTo(-k*wt,y0,-k*(wt-.14),y0);ctx.lineTo(k*(wt-.14),y0);ctx.quadraticCurveTo(k*wt,y0,k*wt,y0+k*.14);ctx.lineTo(k*wb,y1);ctx.lineTo(-k*wb,y1);ctx.closePath();ctx.fill();ctx.stroke()}
function head2(x,y,r,c){const g=ctx.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r);g.addColorStop(0,sh(c,.22));g.addColorStop(1,sh(c,-.15));circle(x,y,r,g,INK,ctx.lineWidth)}
function eyes2(x,y,k,c){for(const o of[0,.15]){ctx.fillStyle=c||INK;ctx.beginPath();ctx.ellipse(x+o*k,y,k*.035,k*.045,0,0,7);ctx.fill()}ctx.strokeStyle=INK;ctx.lineWidth=k*.04;ctx.beginPath();ctx.moveTo(x-k*.05,y-k*.1);ctx.lineTo(x+k*.05,y-k*.07);ctx.moveTo(x+k*.1,y-k*.07);ctx.lineTo(x+k*.2,y-k*.1);ctx.stroke();ctx.lineWidth=Math.max(1,k*.09)}
function stoneFist(x,y,r){const g=ctx.createLinearGradient(0,y-r/2,0,y+r/2);g.addColorStop(0,'#b4afa6');g.addColorStop(1,'#66625b');ctx.fillStyle=g;rr(x-r/2,y-r/2,r,r,r*.25);ctx.fill();ctx.stroke();ctx.strokeStyle='rgba(40,30,20,.6)';ctx.lineWidth=r*.07;ctx.beginPath();ctx.moveTo(x-r*.2,y-r*.35);ctx.lineTo(x,y-r*.05);ctx.lineTo(x-r*.1,y+r*.3);ctx.stroke();ctx.strokeStyle=INK;ctx.lineWidth=Math.max(1,r*.2)}
/* v14: troops walk and run. Each picture is cut at the hips into body, left leg and right leg; legs swing, the body bobs and leans, runners kick up dust. Fliers flap, floaters sway */
const RIGP={knight:[.5,.66],archer:[.5,.66],brute:[.54,.72],hero:[.5,.76],sapper:[.52,.7],bear:[.58,.72],iron:[.5,.55],warden:[.52,.58],pilfer:[.5,.8],gobshot:[.5,.76],foxrider:[.5,.8],stag:[.55,.62],void:[.5,.72],builder:[.5,.8]},RIGC=new Map();
function rigOf(img,key){let r=RIGC.get(img);if(r)return r;const p=RIGP[key];if(!p||!img||!img.width)return null;const W0=img.width,H0=img.height,hy=Math.round(H0*p[1]),sx=Math.round(W0*p[0]),ov=Math.round(H0*.035);
  const mk=(x,y,w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w);c.height=Math.max(1,h);c.getContext('2d').drawImage(img,x,y,w,h,0,0,w,h);return c};
  r={top:mk(0,0,W0,hy+ov),L:mk(0,hy-ov,sx,H0-hy+ov),R:mk(sx,hy-ov,W0-sx,H0-hy+ov),hy,sx,ov};RIGC.set(img,r);return r}
function puppet(u,img,w,h,k,mv,fl){const s=w/img.width,air=isAir(u),key=u.t,st=U[key]||HS[key]||{};
  if(!fl&&!u.th){const d=u._px==null?0:Math.hypot(u.x-u._px,u.y-u._py);u._px=u.x;u._py=u.y;u._run=(st.spd||1)>=1.45;if(mv&&d<1)u._ph=(u._ph||0)+d*(u._run?9:11);else if(!mv)u._ph=0;
    if(mv&&!air&&u._run&&!thumbing){const c=Math.cos(u._ph||0);if((u._lc||0)*c<0&&Math.random()<.7)fxp.push({x:u.x+(Math.random()-.5)*.2,y:u.y+(Math.random()-.5)*.2,z:.04,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,vz:.25,l:.55,r:.06,c:'rgba(196,168,118,.55)',sm:1});u._lc=c}}
  const ph=u._ph||0,run=u._run,lt=u.lg>0?.18*Math.min(1,u.lg*4):0,br=1+Math.sin(tm*2.6+u.x*3)*.018;
  if(u.th){ctx.drawImage(img,-w/2,-h,w,h);return}
  if(air){const fp=Math.sin(tm*(key=='jade'||key=='wyrm'?7:10)+u.x*5),cut=Math.round(img.height*.55);ctx.rotate((mv?.06:0)+lt);
    ctx.drawImage(img,0,cut,img.width,img.height-cut,-w/2,-h+cut*s,w,(img.height-cut)*s);
    ctx.save();ctx.translate(0,-h+cut*s);ctx.scale(1,1+fp*.14);ctx.drawImage(img,0,0,img.width,cut+1,-w/2,-cut*s,w,(cut+1)*s);ctx.restore();return}
  const r=RIGP[key]&&rigOf(img,key);
  if(!r){ctx.rotate(Math.sin(tm*2+u.x)*.04+(mv?.05:0)+lt);ctx.scale(1+Math.sin(tm*3+u.y)*.02,br);ctx.drawImage(img,-w/2,-h,w,h);return}
  const A=mv?(run?.42:.3):0,a=Math.sin(ph)*A,bob=mv?Math.abs(Math.cos(ph))*k*(run?.1:.06):0,lean=mv?(run?.12:.05):0,hyS=-h+r.hy*s,ovS=r.ov*s,lift=k*.08;
  ctx.rotate(lt);ctx.translate(0,-bob);
  const leg=(c,x0,ang,up)=>{ctx.save();ctx.translate(-w/2+(x0+c.width/2)*s,hyS);ctx.rotate(ang);ctx.translate(0,-up);ctx.drawImage(c,-c.width*s/2,-ovS,c.width*s,c.height*s);ctx.restore()};
  leg(r.L,0,a,mv?Math.max(0,Math.sin(ph))*lift:0);leg(r.R,r.sx,-a,mv?Math.max(0,-Math.sin(ph))*lift:0);
  ctx.save();ctx.translate(0,hyS);ctx.rotate(lean+(mv?Math.sin(ph)*.035:0));ctx.scale(1,mv?1:br);ctx.drawImage(r.top,-w/2,-r.hy*s,w,r.top.height*s);ctx.restore()}
function drawU(u,sc){const air=isAir(u),th=u.th,z=(u.zb||0)+(air&&!th?1.35+Math.sin(tm*3+u.x)*.1:0),[gx,gy]=P(u.x,u.y,u.zb||0),[sx,sy]=P(u.x,u.y,z);
  const base={brute:1.4,hero:1.3,drake:1.2,knight:1.05,healer:1.1,sapper:.92,builder:.85,pilfer:.85,gobshot:.9,iron:1.1,foxrider:1.2,warden:1.15,dusk:1.15,stag:1.3,void:1.25,wyrm:1.6,jade:1.9,bear:1.45,fox:1.45,wraith:1.4,phoenix:1.5}[u.t]||1,k=hw*.56*(sc||1)*base*(CHR[u.t]&&!u.th?1.18:1),mv=u.mv&&!u.lg,wk=mv?Math.sin(tm*14+u.x*7)*k*.12:0,f=u.dir||1,lg=(u.lg>0?u.lg:0)*k*1.6;
  ctx.fillStyle='rgba(15,40,5,.32)';ctx.beginPath();ctx.ellipse(gx,gy,k*(air?.5:.62),k*(air?.2:.28),0,0,7);ctx.fill();
  if(u.rg>0){ctx.fillStyle='rgba(194,92,242,.35)';ctx.beginPath();ctx.ellipse(gx,gy,k*.9,k*.4,0,0,7);ctx.fill()}
  ctx.save();ctx.translate(sx+f*lg,sy-(mv&&!CHR[u.t]?Math.abs(wk)*.6:0));ctx.scale(f,1);ctx.lineWidth=Math.max(1,k*.09);ctx.strokeStyle=INK;ctx.lineJoin='round';ctx.lineCap='round';
  if(u.t=='builder'&&CHR.builder0)CHR.builder=u.work&&Math.sin(tm*12+u.x*3)>0?CHR.builder1:CHR.builder0;
  const ci=CHR[u.t];if(ci){const h=k*({builder:2.3,brute:2.15,drake:2.3,hero:2.55,sapper:2.7,healer:2.5,wyrm:1.9,jade:2.1,void:1.7,fox:2.1,stag:2.6,foxrider:2.5}[u.t]||2.45),w=h*ci.width/ci.height,tl=(mv?Math.sin(tm*14+u.x*7)*.07:0)+(u.lg>0?.18*Math.min(1,u.lg*4):0);puppet(u,ci,w,h,k,mv);if(u.hf>0&&!u.th){ctx.globalAlpha=.55;puppet(u,CHF[u.t],w,h,k,mv,1);ctx.globalAlpha=1}}
  else switch(u.t){
  case'knight':{const sk='#e2a87e',sw=u.lg>0?u.lg*1.6:0;legs2(k,wk,'#6b4a2e','#2e2116');
    stoneFist(-k*.5,-k*.92,k*.34);torso2(k,sk,-k*1.38,-k*.5,.5,.32);ln(-k*.38,-k*1.3,k*.3,-k*.62,k*.13,'#5a3519');ln(k*.36,-k*1.3,-k*.2,-k*.62,k*.09,'#5a3519');
    ctx.fillStyle='#9b1f1a';ctx.beginPath();ctx.moveTo(-k*.32,-k*.58);ctx.lineTo(k*.32,-k*.58);ctx.lineTo(k*.2,-k*.22);ctx.lineTo(-k*.06,-k*.28);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#4a2c14';ctx.fillRect(-k*.33,-k*.66,k*.66,k*.1);
    head2(k*.05,-k*1.66,k*.3,sk);circle(-k*.13,-k*1.98,k*.11,'#241710',INK);ctx.fillStyle='#c0281e';ctx.fillRect(-k*.02,-k*1.76,k*.36,k*.09);
    ctx.fillStyle='#241710';ctx.beginPath();ctx.moveTo(-k*.16,-k*1.62);ctx.quadraticCurveTo(k*.05,-k*1.28,k*.34,-k*1.58);ctx.quadraticCurveTo(k*.1,-k*1.5,-k*.16,-k*1.62);ctx.fill();eyes2(k*.13,-k*1.72,k,'#fff');
    stoneFist(k*(.48+sw*.35),-k*(.98+sw*.2),k*.4);break}
  case'archer':{const sk='#f0c6a0',tl='#178f8b';legs2(k,wk,'#5a3a22','#2e1e12');
    ctx.fillStyle=sh(tl,-.2);ctx.beginPath();ctx.moveTo(-k*.2,-k*1.45);ctx.quadraticCurveTo(-k*.85,-k*.8,-k*.62,-k*.28+Math.sin(tm*4+u.x)*k*.04);ctx.lineTo(-k*.05,-k*.55);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.save();ctx.translate(-k*.42,-k*1.05);ctx.rotate(-.35);ctx.fillStyle='#7a4a24';rr(-k*.09,-k*.36,k*.18,k*.6,k*.05);ctx.fill();ctx.stroke();for(const o of[-.04,.04])circle(o*k,-k*.42,k*.05,'#7ff6ff');ctx.restore();
    torso2(k,'#8a5a32',-k*1.32,-k*.48,.36,.28);ctx.fillStyle='#4a2c14';ctx.fillRect(-k*.3,-k*.66,k*.6,k*.09);circle(k*.2,-k*.6,k*.08,'#c9a060',INK);
    head2(k*.05,-k*1.58,k*.27,sk);ctx.fillStyle='#232e33';ctx.beginPath();ctx.moveTo(-k*.2,-k*1.56);ctx.lineTo(k*.33,-k*1.56);ctx.quadraticCurveTo(k*.3,-k*1.32,k*.05,-k*1.31);ctx.quadraticCurveTo(-k*.2,-k*1.35,-k*.2,-k*1.56);ctx.fill();
    eyes2(k*.13,-k*1.64,k);ln(k*.0,-k*1.78,k*.12,-k*1.66,k*.05,'#c46a2a');
    ctx.fillStyle=tl;ctx.beginPath();ctx.arc(k*.04,-k*1.6,k*.35,Math.PI*.82,Math.PI*1.95);ctx.lineTo(k*.3,-k*1.72);ctx.quadraticCurveTo(k*.05,-k*1.86,-k*.18,-k*1.66);ctx.lineTo(-k*.3,-k*1.25);ctx.closePath();ctx.fill();ctx.stroke();
    {const rc=u.lg>0?u.lg*k*.4:0;ctx.save();ctx.translate(-rc,0);ln(k*.08,-k*.98,k*.78,-k*1.04,k*.13,'#5a3416');ctx.strokeStyle='#4a2a10';ctx.lineWidth=k*.09;ctx.beginPath();ctx.arc(k*.6,-k*1.02,k*.3,-1.25,1.25);ctx.stroke();
      ctx.strokeStyle='#f3ead2';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(k*.6+Math.cos(-1.25)*k*.3,-k*1.02+Math.sin(-1.25)*k*.3);ctx.lineTo(k*.3,-k*1.02);ctx.lineTo(k*.6+Math.cos(1.25)*k*.3,-k*1.02+Math.sin(1.25)*k*.3);ctx.stroke();
      if(!(u.lg>0)){ctx.shadowColor='#5ff';ctx.shadowBlur=thumbing?6:k*.5;ln(k*.28,-k*1.02,k*.95,-k*1.02,k*.08,'#9ffcff');ctx.shadowBlur=0}circle(k*.15,-k*.98,k*.08,sk,INK);circle(k*.5,-k*1.02,k*.08,sk,INK);ctx.restore()}break}
  case'brute':{const sg=(x,y,r)=>{const g=ctx.createRadialGradient(x-r*.3,y-r*.4,r*.1,x,y,r);g.addColorStop(0,'#b9b4aa');g.addColorStop(1,'#5f5b55');circle(x,y,r,g,INK)},sw=u.lg>0?u.lg*1.5:0,pu=.6+.4*Math.sin(tm*4+u.x);
    sg(-k*.3,-k*.24+wk*.5,k*.26);sg(k*.26,-k*.24-wk*.5,k*.26);sg(-k*.72,-k*.92,k*.3);
    {const g=ctx.createRadialGradient(-k*.2,-k*1.3,k*.1,0,-k*1.0,k*.85);g.addColorStop(0,'#b5b0a6');g.addColorStop(1,'#5a5650');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,-k*1.0,k*.74,k*.64,0,0,7);ctx.fill();ctx.stroke()}
    ctx.strokeStyle='rgba(30,25,20,.55)';ctx.lineWidth=k*.04;ctx.beginPath();ctx.moveTo(-k*.5,-k*1.2);ctx.lineTo(-k*.3,-k*1.0);ctx.lineTo(-k*.42,-k*.7);ctx.moveTo(k*.3,-k*.55);ctx.lineTo(k*.45,-k*.75);ctx.stroke();ctx.strokeStyle=INK;ctx.lineWidth=Math.max(1,k*.09);
    {const g=ctx.createRadialGradient(k*.08,-k*1.02,0,k*.08,-k*1.02,k*.22);g.addColorStop(0,'#e8fbff');g.addColorStop(.5,'#4fb7ff');g.addColorStop(1,'#1a4fa8');circle(k*.08,-k*1.02,k*.17,g,INK);if(!thumbing){ctx.globalCompositeOperation='lighter';circle(k*.08,-k*1.02,k*.32*pu,'rgba(80,180,255,.25)');ctx.globalCompositeOperation='source-over'}}
    for(const[a,c,r]of[[-.48,-1.5,.2],[-.25,-1.6,.17],[.32,-1.58,.18]]){ctx.fillStyle='#6fae3a';ctx.beginPath();ctx.ellipse(a*k,c*k,r*k,r*k*.6,0,0,7);ctx.fill()}
    ctx.fillStyle='#8b8780';rr(-k*.08,-k*1.88,k*.44,k*.32,k*.1);ctx.fill();ctx.stroke();ctx.shadowColor='#7fd8ff';ctx.shadowBlur=thumbing?4:k*.3;ln(k*.08,-k*1.73,k*.16,-k*1.71,k*.06,'#bff0ff');ln(k*.23,-k*1.73,k*.31,-k*1.71,k*.06,'#bff0ff');ctx.shadowBlur=0;
    sg(k*(.62+sw*.35),-k*(.72+sw*.15),k*.27);
    {const g=ctx.createLinearGradient(k*.3,0,k*.78,0);g.addColorStop(0,'#2a5bb0');g.addColorStop(1,'#4f8ff0');ctx.fillStyle=g;rr(k*.28,-k*1.6,k*.4,k*1.15,k*.1);ctx.fill();ctx.lineWidth=k*.08;ctx.strokeStyle='#2b2d33';ctx.stroke();ctx.lineWidth=Math.max(1,k*.09);ctx.strokeStyle=INK;
      for(const yy of[-1.5,-.55])for(const xx of[.36,.6])circle(k*xx,k*yy,k*.035,'#c9ced6');ctx.shadowColor='#7fd8ff';ctx.shadowBlur=thumbing?4:k*.3;poly([[k*.48,-k*1.2],[k*.58,-k*1.02],[k*.48,-k*.84],[k*.38,-k*1.02]],'#9fe8ff',0);ctx.shadowBlur=0}
    if(!u.th&&u.hp<u.max*.5){ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(110,200,255,${.45+.3*pu})`;ctx.lineWidth=k*.08;ctx.beginPath();ctx.ellipse(0,-k*1.0,k*1.05,k*1.15,0,0,7);ctx.stroke();ctx.globalCompositeOperation='source-over';ctx.strokeStyle=INK}break}
  case'drake':{const fl=Math.sin(tm*9+u.x),br='#8a5a2c';
    const wing=(c,o,s2)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(o,-k*.95);ctx.quadraticCurveTo(-k*.4+o,-k*(1.6+fl*.4)*s2,-k*1.05+o,-k*(1.75+fl*.5)*s2);ctx.lineTo(-k*.85+o,-k*(1.5+fl*.35)*s2);ctx.lineTo(-k*1.0+o,-k*(1.42+fl*.3)*s2);ctx.lineTo(-k*.75+o,-k*(1.22+fl*.2)*s2);ctx.lineTo(-k*.85+o,-k*(1.1+fl*.12)*s2);ctx.quadraticCurveTo(-k*.4+o,-k*.9,-k*.2+o,-k*.7);ctx.closePath();ctx.fill();ctx.stroke()};
    wing(sh(br,-.25),k*.15,1);
    ctx.fillStyle='#6b4423';ctx.beginPath();ctx.moveTo(-k*.4,-k*.75);ctx.lineTo(-k*.95,-k*.55);ctx.lineTo(-k*.9,-k*.4);ctx.lineTo(-k*.4,-k*.55);ctx.closePath();ctx.fill();ctx.stroke();ln(-k*.92,-k*.55,-k*.88,-k*.42,k*.08,'#f4f0e6');
    ln(k*0,-k*.5,-k*.02,-k*.24,k*.06,'#f2b632');ln(k*.14,-k*.5,k*.16,-k*.24,k*.06,'#f2b632');
    if(!(u.lg>0)&&!u.bombT){const g=ctx.createRadialGradient(k*.02,-k*.16,k*.02,k*.07,-k*.08,k*.22);g.addColorStop(0,'#777');g.addColorStop(1,'#111');circle(k*.07,-k*.08,k*.2,g,INK);ln(k*.18,-k*.24,k*.28,-k*.36,k*.05,'#a87a3a');circle(k*.3,-k*.38,k*(.06+Math.random()*.04),Math.random()<.5?'#ffd34d':'#ff7a2a')}
    {const g=ctx.createLinearGradient(0,-k*1.05,0,-k*.45);g.addColorStop(0,sh(br,.2));g.addColorStop(1,sh(br,-.3));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,-k*.75,k*.52,k*.33,-.15,0,7);ctx.fill();ctx.stroke()}
    ctx.fillStyle='#c08a3a';ctx.beginPath();ctx.ellipse(k*.18,-k*.66,k*.3,k*.2,-.2,0,7);ctx.fill();ctx.stroke();ln(k*.0,-k*.7,k*.36,-k*.78,k*.03,'#7a5216');
    circle(k*.48,-k*1.04,k*.22,'#f4f0e6',INK);poly([[k*.64,-k*1.1],[k*.9,-k*1.0],[k*.84,-k*.9],[k*.66,-k*.94]],'#f2b632',INK,ctx.lineWidth);
    ctx.fillStyle='#c0873a';ctx.beginPath();ctx.arc(k*.48,-k*1.06,k*.25,Math.PI*1.02,Math.PI*1.98);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='#d8392b';ctx.beginPath();ctx.ellipse(k*.32,-k*1.42,k*.1,k*.26,-.9,0,7);ctx.fill();ctx.stroke();circle(k*.58,-k*1.04,k*.06,'#ffd34d',INK);circle(k*.6,-k*1.04,k*.025,INK);
    wing('#a8723c',0,1.04);ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=k*.05;ctx.beginPath();ctx.moveTo(-k*.85,-k*(1.1+fl*.12)*1.04);ctx.lineTo(-k*1.0,-k*(1.42+fl*.3)*1.04);ctx.stroke();ctx.strokeStyle=INK;ctx.lineWidth=Math.max(1,k*.09);break}
  case'hero':{const sw=u.lg>0?-1.1*Math.min(1,u.lg*4):(u.idle?.35:.15),wv=Math.sin(tm*4)*k*.05,sk='#e6b089';
    ctx.fillStyle='#9b1f1a';ctx.beginPath();ctx.moveTo(-k*.38,-k*1.38);ctx.quadraticCurveTo(-k*1.0,-k*.7,-k*.85,-k*.08+wv);ctx.lineTo(-k*.05,-k*.3);ctx.closePath();ctx.fill();ctx.stroke();
    legs2(k,u.idle?0:wk,'#2c2a30','#1c1a1e');torso2(k,'#4a4c56',-k*1.42,-k*.5,.56,.36);
    ctx.strokeStyle='#e2b74f';ctx.lineWidth=k*.06;ctx.beginPath();ctx.moveTo(-k*.3,-k*1.25);ctx.lineTo(k*.3,-k*.75);ctx.stroke();ctx.strokeStyle=INK;ctx.lineWidth=Math.max(1,k*.09);ctx.fillStyle='#e2b74f';ctx.fillRect(-k*.36,-k*.68,k*.72,k*.11);
    for(let i=0;i<5;i++)circle(-k*.42+i*k*.21,-k*1.36-(i%2)*k*.05,k*.16,'#7a5232',INK);
    head2(k*.05,-k*1.72,k*.3,sk);ctx.fillStyle='#e0661e';ctx.beginPath();ctx.moveTo(-k*.2,-k*1.7);ctx.quadraticCurveTo(-k*.05,-k*1.3,k*.18,-k*.98);ctx.quadraticCurveTo(k*.3,-k*1.3,k*.36,-k*1.66);ctx.quadraticCurveTo(k*.1,-k*1.54,-k*.2,-k*1.7);ctx.fill();ctx.stroke();
    circle(k*.14,-k*1.24,k*.05,'#f2b632',INK);circle(k*.17,-k*1.1,k*.045,'#f2b632',INK);
    ctx.shadowColor='#ffb02a';ctx.shadowBlur=thumbing?4:k*.3;eyes2(k*.13,-k*1.8,k,'#ffb02a');ctx.shadowBlur=0;
    ctx.fillStyle='#1e1e22';rr(-k*.24,-k*2.06,k*.58,k*.13,k*.04);ctx.fill();ctx.stroke();
    for(let i=0;i<4;i++){const xx=-k*.18+i*k*.16,hh2=k*(.2+.06*Math.sin(tm*9+i*1.7));poly([[xx-k*.07,-k*2.05],[xx,-k*2.05-hh2],[xx+k*.07,-k*2.05]],'#ff8a1e',0);poly([[xx-k*.035,-k*2.05],[xx,-k*2.05-hh2*.55],[xx+k*.035,-k*2.05]],'#ffe066',0)}
    ctx.save();ctx.translate(k*.42,-k*1.25);ctx.rotate(sw);ln(0,k*.35,k*.1,-k*.85,k*.16,INK);ln(0,k*.35,k*.1,-k*.85,k*.09,'#5a3519');
      ctx.fillStyle='#3d3a38';rr(-k*.22,-k*1.18,k*.62,k*.4,k*.08);ctx.fill();ctx.stroke();ctx.shadowColor='#ff7a1a';ctx.shadowBlur=thumbing?6:k*.4;ctx.strokeStyle='#ff9a2a';ctx.lineWidth=k*.05;ctx.beginPath();ctx.moveTo(-k*.15,-k*1.1);ctx.lineTo(k*.02,-k*.98);ctx.lineTo(k*.12,-k*1.08);ctx.lineTo(k*.3,-k*.88);ctx.stroke();ctx.shadowBlur=0;ctx.strokeStyle=INK;ctx.lineWidth=Math.max(1,k*.09);ctx.restore();
    if(!thumbing&&!u.th&&Math.random()<.08)fxp.push({x:u.x+.3,y:u.y-.2,z:(u.zb||0)+1.6,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,vz:.8,l:.6,r:.04,c:'#ff9a2a',g:1});break}
  case'sapper':chibi(k,U.sapper.col,'#f3c79c',wk);ctx.fillStyle='#4a3a2a';ctx.beginPath();ctx.arc(0,-k*1.55,k*.45,Math.PI*1.05,-.05);ctx.fill();
    circle(k*.12,-k*1.5,k*.14,'#9fd6ff',INK);circle(k*.36,-k*1.5,k*.12,'#9fd6ff',INK);
    {const bx=0,by=-k*2.25,g=ctx.createRadialGradient(bx-k*.15,by-k*.15,k*.05,bx,by,k*.45);g.addColorStop(0,'#666');g.addColorStop(1,'#111');circle(bx,by,k*.45,g,INK);ln(bx+k*.25,by-k*.35,bx+k*.4,by-k*.6,k*.08,'#a87a3a');circle(bx+k*.42,by-k*.64,k*(.1+Math.random()*.06),Math.random()<.5?'#ffd34d':'#ff7a2a')}
    ln(-k*.35,-k*1.0,-k*.2,-k*1.9,k*.14,'#f3c79c');ln(k*.35,-k*1.0,k*.2,-k*1.9,k*.14,'#f3c79c');break;
  case'healer':{const fl=Math.sin(tm*10)*.35;ctx.fillStyle='#fff';for(const sg of[-1,1]){ctx.save();ctx.translate(-k*.1,-k*1.0);ctx.rotate(sg*(.9+fl)-Math.PI/2);ctx.beginPath();ctx.ellipse(0,-k*.55,k*.22,k*.6,0,0,7);ctx.fill();ctx.stroke();ctx.restore()}
    ctx.fillStyle='#f6f2e4';ctx.beginPath();ctx.moveTo(-k*.42,-k*.2);ctx.lineTo(-k*.32,-k*1.1);ctx.lineTo(k*.32,-k*1.1);ctx.lineTo(k*.45,-k*.2);ctx.closePath();ctx.fill();ctx.stroke();ln(-k*.4,-k*.4,k*.42,-k*.4,k*.1,'#f2b632');
    const hg=ctx.createRadialGradient(-k*.12,-k*1.58,k*.05,0,-k*1.45,k*.44);hg.addColorStop(0,'#ffe0c0');hg.addColorStop(1,'#e8b48a');circle(0,-k*1.45,k*.42,hg,INK,ctx.lineWidth);ctx.fillStyle='#4cae32';ctx.beginPath();ctx.arc(0,-k*1.52,k*.46,Math.PI*.95,Math.PI*2.05);ctx.lineTo(k*.1,-k*1.3);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle=INK;rr(k*.12,-k*1.48,k*.08,k*.12,k*.04);ctx.fill();rr(k*.28,-k*1.48,k*.08,k*.12,k*.04);ctx.fill();
    ln(k*.5,-k*.3,k*.55,-k*1.7,k*.1,'#8a5426');const gg=ctx.createRadialGradient(k*.56,-k*1.82,0,k*.56,-k*1.82,k*.4);gg.addColorStop(0,'rgba(200,255,180,1)');gg.addColorStop(1,'rgba(120,230,90,0)');circle(k*.56,-k*1.82,k*.4,gg);circle(k*.56,-k*1.82,k*.14,'#9dff7a',INK);break}
  case'builder':{chibi(k,'#3c74c4','#f3c79c',wk);ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(0,-k*1.58,k*.47,Math.PI,0);ctx.lineTo(k*.62,-k*1.55);ctx.lineTo(-k*.47,-k*1.55);ctx.closePath();ctx.fill();ctx.stroke();
    {const sw=u.work?Math.sin(tm*12)*.9:0;ctx.save();ctx.translate(k*.45,-k*.85);ctx.rotate(sw);ln(0,0,k*.5,-k*.5,k*.13,'#6b4423');ctx.fillStyle='#9aa0a8';rr(k*.35,-k*.75,k*.32,k*.18,k*.05);ctx.fill();ctx.stroke();ctx.restore()}break}
  }
  ctx.restore();if(!u.th&&u.hp<u.max){ctx.fillStyle='#1a0f08';ctx.fillRect(sx-k*.6,sy-k*2.5,k*1.2,5);ctx.fillStyle=u.hero?'#ffd34d':'#5cd65c';ctx.fillRect(sx-k*.6+1,sy-k*2.5+1,(k*1.2-2)*Math.max(0,u.hp/u.max),3)}}
/* ---------- scenery ---------- */
const RIV=[[G+2.6,-14],[G+3.4,-6],[G+2.7,1],[G+3.6,7],[G+3.1,13],[G+4.3,19],[G+3.6,26],[G+4.4,34]];
const rivD=(x,y)=>{let m=1e9;for(let i=0;i<RIV.length-1;i++){const[a,b]=RIV[i],[c,d]=RIV[i+1],dx=c-a,dy=d-b,t=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy)));m=Math.min(m,Math.hypot(x-a-dx*t,y-b-dy*t))}return m};
const DEC=[];for(let i=0;i<620;i++){const x=-11+rng()*(G+22),y=-11+rng()*(G+22);if(x>-1.6&&y>-1.6&&x<G+1.6&&y<G+1.6)continue;if(Math.hypot(x+5,y-6)<3.6||Math.hypot(x-6,y+5)<3)continue;if(rivD(x,y)<1.7||(Math.abs(y-G/2-1)<1.1&&x>G))continue;const r=rng();DEC.push({x,y,k:r<.52?'tree':r<.66?'pine':r<.84?'bush':'rock',s:.75+rng()*.5})}
for(const[x,y,n]of[[-3,-2.5,4],[G+1.8,-3,3],[-3.2,G+2,4],[6,G+2.8,3],[G+6,4,3]])for(let i=0;i<n;i++)DEC.push({x:x+(rng()-.5)*1.8,y:y+(rng()-.5)*1.8,k:'rock',s:1+rng()*.9});
const TUF=[];for(let i=0;i<140;i++)TUF.push([rng()*G,rng()*G,rng()<.18,rng()]);
const FF=[];for(let i=0;i<26;i++)FF.push([rng()*G,rng()*G,rng()*6]);
function blob(x,y,r,c1,c2,c3){const g=ctx.createRadialGradient(x-r*.4,y-r*.5,r*.1,x,y,r);g.addColorStop(0,c1||'#a8e35c');g.addColorStop(.6,c2||'#55a530');g.addColorStop(1,c3||'#367420');circle(x,y,r,g,'rgba(25,55,10,.75)')}
function drawDec(d){const[sx,sy]=P(d.x,d.y);if(sx<-hw*3||sx>W+hw*3||sy<-hw*2||sy>H+hw*4)return;
  if(d.k=='rock'){boulder(d.x,d.y,d.s);return}
  ctx.fillStyle='rgba(15,45,5,.28)';ctx.beginPath();ctx.ellipse(sx+hw*.2,sy,hw*.6*d.s,hh*.6*d.s,0,0,7);ctx.fill();
  if(d.k=='tree'){prism(d.x-.07,d.y-.07,d.x+.07,d.y+.07,0,.55*d.s,'#6b4423');const[tx,ty]=P(d.x,d.y,1.05*d.s);for(const[a,c,r]of[[0,-.32,.5],[-.34,.02,.42],[.34,.02,.42],[0,.14,.4]])blob(tx+a*hw*d.s,ty+c*hw*d.s,r*hw*d.s)}
  else if(d.k=='pine'){prism(d.x-.06,d.y-.06,d.x+.06,d.y+.06,0,.35*d.s,'#5a3a1c');for(let i=0;i<3;i++){const[tx,ty]=P(d.x,d.y,(.35+i*.42)*d.s),w=hw*(.62-i*.15)*d.s,h=hw*.7*d.s;const g=ctx.createLinearGradient(tx-w,0,tx+w,0);g.addColorStop(0,'#4f9a4a');g.addColorStop(1,'#1f5a2a');poly([[tx-w,ty],[tx,ty-h],[tx+w,ty]],g,'rgba(15,45,10,.8)')}}
  else{blob(sx-hw*.16*d.s,sy-hw*.18*d.s,hw*.3*d.s);blob(sx+hw*.16*d.s,sy-hw*.12*d.s,hw*.27*d.s);if(d.s>1.1){circle(sx,sy-hw*.35*d.s,hw*.06,'#ff7a9a');circle(sx+hw*.2,sy-hw*.25*d.s,hw*.05,'#fff')}}}
function boulder(x,y,s){const[sx,sy]=P(x,y),r=hw*.42*s,sd=(x*7.3+y*3.1)%1;ctx.fillStyle='rgba(15,40,5,.3)';ctx.beginPath();ctx.ellipse(sx+r*.2,sy+r*.05,r*1.15,r*.5,0,0,7);ctx.fill();
  const pts=[];for(let i=0;i<9;i++){const a=Math.PI+i/8*Math.PI,w=1+Math.sin(i*2.3+sd*9)*.16;pts.push([sx+Math.cos(a)*r*w,sy+Math.sin(a)*r*1.05*w-r*.05])}pts.push([sx+r*.95,sy+r*.15],[sx,sy+r*.35],[sx-r*.95,sy+r*.15]);
  const g=ctx.createLinearGradient(sx-r,sy-r,sx+r,sy+r*.4);g.addColorStop(0,'#c8c3b8');g.addColorStop(.5,'#9a958b');g.addColorStop(1,'#5f5a53');poly(pts,g,'rgba(40,35,30,.75)',LW);
  ctx.fillStyle='rgba(255,255,255,.18)';ctx.beginPath();ctx.moveTo(sx-r*.6,sy-r*.55);ctx.quadraticCurveTo(sx-r*.1,sy-r*1.05,sx+r*.35,sy-r*.7);ctx.quadraticCurveTo(sx-r*.1,sy-r*.6,sx-r*.6,sy-r*.55);ctx.fill();
  ctx.strokeStyle='rgba(50,45,40,.45)';ctx.lineWidth=LW*.8;ctx.beginPath();ctx.moveTo(sx+r*.15,sy-r*.75);ctx.lineTo(sx+r*.3,sy-r*.2);ctx.lineTo(sx+r*.7,sy);ctx.stroke();if(s>1.2){ctx.fillStyle='#6fae3e';ctx.beginPath();ctx.ellipse(sx-r*.3,sy-r*.78,r*.3,r*.12,-.3,0,7);ctx.fill()}}
function river(x){const pt=RIV.map(([a,b])=>P(a,b));const st=(w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.lineJoin='round';x.lineCap='round';x.beginPath();x.moveTo(...pt[0]);for(let i=1;i<pt.length-1;i++){const m=[(pt[i][0]+pt[i+1][0])/2,(pt[i][1]+pt[i+1][1])/2];x.quadraticCurveTo(...pt[i],...m)}x.lineTo(...pt[pt.length-1]);x.stroke()};
  st(hw*3.1,'#6f9a3a');st(hw*2.7,'#cdb682');st(hw*2.25,'#2f7fb8');st(hw*1.6,'#3f98cf');st(hw*.8,'#62b7e3');x.setLineDash([hw*.4,hw*1.6]);st(hw*.12,'rgba(255,255,255,.5)');x.setLineDash([])}
function bridge(){const y0=G/2+.45,y1=G/2+1.55,x0=G+2.1,x1=G+5.4;prism(x0,y0,x1,y1,.02,.16,'#8a5a2b','#b07a3f');ctx.strokeStyle='rgba(60,35,15,.55)';ctx.lineWidth=LW*.8;ctx.beginPath();for(let a=x0+.2;a<x1;a+=.25){ctx.moveTo(...P(a,y0,.16));ctx.lineTo(...P(a,y1,.16))}ctx.stroke();
  for(const yy of[y0+.06,y1-.06]){for(let a=x0+.1;a<=x1;a+=.85){ln(...P(a,yy,.16),...P(a,yy,.55),hw*.09,'#5a3519')}ln(...P(x0+.1,yy,.52),...P(x1-.1,yy,.52),hw*.08,'#9a6a35')}}
function cliff(){const L=-.7,Hh=G+.7,dz=.6,seg=36;const face=(f)=>{for(let i=0;i<seg;i++){const t0=i/seg,t1=(i+1)/seg,a=L+(Hh-L)*t0,b=L+(Hh-L)*t1,j0=Math.sin(i*1.9)*.12,j1=Math.sin((i+1)*1.9)*.12,
    q=f?[P(a,Hh),P(b,Hh),P(b,Hh,-dz-j1),P(a,Hh,-dz-j0)]:[P(Hh,a),P(Hh,b),P(Hh,b,-dz-j1),P(Hh,a,-dz-j0)];const c=f?(i%3?'#8a7e6c':'#958a77'):(i%3?'#6c6253':'#776c5b');poly(q,vg(q,c,0),0)}
    ctx.strokeStyle='rgba(40,30,20,.3)';ctx.lineWidth=LW*.8;for(const z of[.18,.36,.5]){ctx.beginPath();for(let i=0;i<=seg;i++){const a=L+(Hh-L)*i/seg,p=f?P(a,Hh,-z-Math.sin(i*1.3)*.04):P(Hh,a,-z-Math.sin(i*1.3)*.04);i?ctx.lineTo(...p):ctx.moveTo(...p)}ctx.stroke()}};
  face(1);face(0);const lip=[P(L,Hh),P(Hh,Hh),P(Hh,L)];ctx.strokeStyle='#5d9b33';ctx.lineWidth=hw*.22;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(...lip[0]);ctx.lineTo(...lip[1]);ctx.lineTo(...lip[2]);ctx.stroke();ctx.strokeStyle='#8acb50';ctx.lineWidth=hw*.1;ctx.stroke();
  for(let i=0;i<14;i++){const t=(i*.071+.03)%1;const[f,a]=[i%2,L+(Hh-L)*t],[sx,sy]=f?P(a,Hh,-.05):P(Hh,a,-.05);ctx.fillStyle='#5d9b33';ctx.beginPath();ctx.ellipse(sx,sy+hw*.12,hw*.18,hw*.22,0,0,7);ctx.fill()}}
function pond(cx,cy,rx,ry){const pts=[];for(let i=0;i<24;i++){const a=i/24*Math.PI*2,w=1+Math.sin(i*1.7)*.08;pts.push(P(cx+Math.cos(a)*rx*w,cy+Math.sin(a)*ry*w))}poly(pts.map(([a,b])=>[a,b+hw*.06]),'#c9b27a',0);poly(pts,'#e3cf95',0);
  const ip=[];for(let i=0;i<24;i++){const a=i/24*Math.PI*2,w=1+Math.sin(i*1.7)*.08;ip.push(P(cx+Math.cos(a)*(rx-.35)*w,cy+Math.sin(a)*(ry-.35)*w))}const[c0,c1]=P(cx,cy);const g=ctx.createRadialGradient(c0,c1,0,c0,c1,rx*hw*1.4);g.addColorStop(0,'#3f8fd0');g.addColorStop(1,'#6fc3ea');poly(ip,g,'rgba(20,60,100,.4)');
  for(const[a,b]of[[.5,-.3],[-.6,.4],[.2,.7]]){const[p,q]=P(cx+a,cy+b);ctx.fillStyle='#5aa832';ctx.beginPath();ctx.ellipse(p,q,hw*.22,hh*.22,0,.4,Math.PI*2-.2);ctx.lineTo(p,q);ctx.fill()}}
function buildBG(){if(IMG.t_land){bgC=null;return}bgS=Math.min(3,dpr*1.5);const c=document.createElement('canvas');c.width=Math.round(W*bgS);c.height=Math.round(H*bgS);const x=c.getContext('2d');x.setTransform(bgS,0,0,bgS,0,0);bgC=c;const R2=mul32(4242);
  withCtx(x,()=>{const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,'#62ad3a');g.addColorStop(1,'#3a7d22');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    for(let i=0;i<60;i++){const[a,b]=P(-12+R2()*(G+24),-12+R2()*(G+24));const r=hw*(1.5+R2()*3.5),gg=ctx.createRadialGradient(a,b,0,a,b,r);gg.addColorStop(0,R2()<.5?'rgba(140,200,80,.32)':'rgba(30,85,15,.3)');gg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gg;ctx.fillRect(a-r,b-r,r*2,r*2)}
    ctx.lineWidth=Math.max(1,LW*.8);for(let i=0;i<1600;i++){const a=R2()*W,b=R2()*H;ctx.strokeStyle=R2()<.5?'rgba(170,220,100,.35)':'rgba(30,80,15,.3)';ctx.beginPath();ctx.moveTo(a-hw*.07,b-hw*.12);ctx.lineTo(a,b);ctx.lineTo(a+hw*.06,b-hw*.14);ctx.stroke()}
    pond(-5,6,2.6,1.9);pond(6,-5,1.8,1.4);
    cliff();
    ctx.strokeStyle='#a98c58';ctx.lineWidth=hw*1.05;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(...P(G+14,G/2+1));ctx.lineTo(...P(G+1.3,G/2+1));ctx.stroke();ctx.strokeStyle='#d9bf86';ctx.lineWidth=hw*.75;ctx.stroke();
    ctx.fillStyle='rgba(120,90,50,.35)';for(let i=0;i<40;i++){const[a,b]=P(G+1.4+R2()*13,G/2+1+(R2()-.5)*.6);ctx.beginPath();ctx.ellipse(a,b,hw*.07,hw*.04,0,0,7);ctx.fill()}ctx.lineCap='butt';
    river(ctx);bridge();
    for(let k=0;k<5;k++){const xa=G+.7+k*.13,z=-k*.12;prism(xa,G/2+.4,xa+.16,G/2+1.6,z-.12,z,'#a59d8f','#cfc6b4')}
    poly([P(-.7,-.7),P(G+.7,-.7),P(G+.7,G+.7),P(-.7,G+.7)],'#6aa93e',0);
    for(let y=0;y<G;y++)for(let x=0;x<G;x++){const n=(Math.sin(x*1.3+y*.7)+Math.sin(x*.4-y*1.1))*.035+(R2()-.5)*.03;poly([P(x,y),P(x+1,y),P(x+1,y+1),P(x,y+1)],sh((x+y)%2?'#8acb50':'#82c449',n),0)}
    ctx.lineWidth=Math.max(1,LW*.75);for(let i=0;i<900;i++){const[a,b]=P(R2()*G,R2()*G);ctx.strokeStyle=R2()<.55?'rgba(190,240,120,.45)':'rgba(60,120,30,.35)';ctx.beginPath();ctx.moveTo(a-hw*.06,b-hw*.1);ctx.lineTo(a,b);ctx.lineTo(a+hw*.05,b-hw*.12);ctx.stroke()}
    for(const[x0,y0,fl,r]of TUF){const[sx,sy]=P(x0,y0);if(fl){circle(sx,sy,hw*.07,r<.5?'#fff6d8':'#ffb3c7');circle(sx+hw*.15,sy+hw*.04,hw*.06,'#ffd34d')}else{ctx.strokeStyle='#a5dc66';ctx.lineWidth=LW;ctx.beginPath();ctx.moveTo(sx-hw*.1,sy-hw*.15);ctx.lineTo(sx,sy);ctx.lineTo(sx+hw*.1,sy-hw*.18);ctx.stroke()}}
    {const e=[P(0,0),P(G,0),P(G,G),P(0,G)];const gi=ctx.createLinearGradient(0,e[0][1],0,e[2][1]);gi.addColorStop(0,'rgba(255,250,210,.10)');gi.addColorStop(1,'rgba(20,50,0,.08)');poly(e,gi,'rgba(50,100,25,.45)',LW*1.5)}
    for(let i=0;i<4*G;i++){const t=(i%G)+.5,e=[[t,0],[G,t],[t,G],[0,t]][Math.floor(i/G)];const[sx,sy]=P(e[0],e[1]);circle(sx,sy,hw*.05,'rgba(40,90,20,.25)')}
    DEC.filter(d=>d.x+d.y<G).sort((a,b)=>a.x+a.y-b.x-b.y).forEach(drawDec);
    const sun=ctx.createRadialGradient(W*.15,-H*.1,0,W*.15,-H*.1,W*.9);sun.addColorStop(0,'rgba(255,240,180,.22)');sun.addColorStop(1,'rgba(255,240,180,0)');ctx.fillStyle=sun;ctx.fillRect(0,0,W,H)})}
function riverFX(){for(let i=0;i<RIV.length-1;i++){const[a,b]=RIV[i],[c,d]=RIV[i+1];for(let k=0;k<4;k++){const t=((tm*.06+k/4+i*.37)%1),x=a+(c-a)*t+Math.sin(tm+k)*.25,y=b+(d-b)*t;const[sx,sy]=P(x,y,IMG.t_land?-.8:0);if(!visible(...[sx,sy].map((v,j)=>v),0)&&false)continue;ctx.globalAlpha=.35+.25*Math.sin(tm*3+k+i);ctx.strokeStyle='#e8f8ff';ctx.lineWidth=LW;ctx.beginPath();ctx.ellipse(sx,sy,hw*.3,hh*.18,-.3,0,Math.PI);ctx.stroke()}}ctx.globalAlpha=1}
const DECF=DEC.filter(d=>d.x+d.y>=G&&(d.x>G+1.6||d.y>G+1.6)).sort((a,b)=>a.x+a.y-b.x-b.y);
