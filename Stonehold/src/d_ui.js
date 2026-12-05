/* ---------- effects ---------- */
let thumbing=false,flashes=[],wx={k:'clear',t:40},drops=[],leaves=[],clouds=[[-4,3],[8,-6],[16,10]];
function burst(x,y,col,n,sz,z0){for(let i=0;i<n;i++)fxp.push({x,y,z:z0==null?.3:z0,vx:(Math.random()-.5)*2.4,vy:(Math.random()-.5)*2.4,vz:1+Math.random()*2.5,l:.6+Math.random()*.5,r:(sz||.12)*(.5+Math.random()),c:col})}
function smoke(x,y,z,big){if(thumbing)return;fxp.push({x:x+(Math.random()-.5)*.1,y:y+(Math.random()-.5)*.1,z,vx:.15,vy:-.1,vz:.5+Math.random()*.3,l:big?2:1.6,r:big?.22:.09,c:big?'rgba(70,65,60,.55)':'rgba(235,235,235,.6)',sm:1})}
function flash(x,y,z,r){flashes.push({x,y,z,r,l:.25})}
function fx(dt){for(const f of fxp){f.x+=f.vx*dt;f.y+=f.vy*dt;f.z=f.sm||f.g?f.z+f.vz*dt:Math.max(0,f.z+f.vz*dt);if(!f.sm&&!f.g)f.vz-=7*dt;if(f.sm)f.r+=dt*.18;f.l-=dt}fxp=fxp.filter(f=>f.l>0);if(fxp.length>700)fxp.splice(0,fxp.length-700);
  for(const t of txt){t.z+=dt*1.2;t.l-=dt}txt=txt.filter(t=>t.l>0);for(const f of flashes)f.l-=dt;flashes=flashes.filter(f=>f.l>0);shake=Math.max(0,shake-dt*12)}
/* ---------- builders ---------- */
const crew=[];
function crewTick(dt){const hs=S.bs.filter(b=>b.t=='hut'),jobs=S.bs.filter(busy);if(landJob()){const p=LAND[S.landJob.i];jobs.push({t:'oak',x:(p.x0+p.x1)/2-1,y:(p.y0+p.y1)/2-1})}while(crew.length<hs.length)crew.push({x:hs[crew.length].x+1,y:hs[crew.length].y+2.1,dir:1});crew.length=hs.length;
  crew.forEach((c,i)=>{const j=jobs[i],h=hs[i];let tx,ty;if(j){const s=DEF[j.t].s;tx=j.x+s+.25;ty=j.y+s*.5+(i%2?.4:-.2)}else{tx=h.x+1+Math.sin(tm*.3+i)*.4;ty=h.y+2.15}
    const d=Math.hypot(tx-c.x,ty-c.y);c.work=!!j&&d<.15;c.mv=d>.05;if(d>.05){const m=Math.min(d,1.8*dt);c.dir=(tx-c.x)-(ty-c.y)>=0?1:-1;c.x+=(tx-c.x)/d*m;c.y+=(ty-c.y)/d*m}else if(j)c.dir=-1;
    if(c.work&&Math.random()<dt*3){sfx('build');burst(c.x-.3,c.y,'#e8d8b0',2,.05,.3)}})}
/* ---------- render ---------- */
const toS=(x,y)=>[(x-W/2)*view.z+W/2+view.x,(y-H/2)*view.z+H/2+view.y];
function visible(x,y,m){const[a,b]=toS(x,y);return a>-m&&a<W+m&&b>-m&&b<H+m*1.6}
function dayNight(){if(!S.set.dn)return 0;const p=(performance.now()/1000/300)%1;return p<.5?0:p<.6?(p-.5)*10:p<.86?1:p<.96?1-(p-.86)*10:0}
function draw(){NF=dayNight();glows=[];ctx.setTransform(dpr,0,0,dpr,0,0);ctx.imageSmoothingQuality='high';ctx.clearRect(0,0,W,H);ctx.fillStyle='#3f8726';ctx.fillRect(0,0,W,H);
  const sk=shake>0?[(Math.random()-.5)*shake,(Math.random()-.5)*shake]:[0,0];
  ctx.translate(W/2+view.x+sk[0],H/2+view.y+sk[1]);ctx.scale(view.z,view.z);ctx.translate(-W/2,-H/2);
  if(!terrain()&&bgC)ctx.drawImage(bgC,0,0,W,H);riverFX();
  const raid=mode=='raid',dm=raid&&(A.kind=='def'||A.kind=='test'),en=raid&&!dm,bs=raid?A.bs:S.bs,wl=new Set(bs.filter(b=>b.t=='wall'&&!b.dead).map(b=>b.x+','+b.y)),nb=(x,y)=>wl.has(x+','+y),m=hw*4*view.z;
  groundFX(bs);
  if(raid&&!A.over&&!A.ai){for(let i=0;i<G*G;i++)if(A.nd[i]){const x=i%G,y=Math.floor(i/G);poly([P(x,y),P(x+1,y),P(x+1,y+1),P(x,y+1)],'rgba(150,30,10,.12)',0)}}
  if(raid)for(const z of A.zones){if(z.k=='lava'){const[a,b]=P(z.x,z.y),k=Math.min(1,(5-z.t)*4)*Math.min(1,z.t*2),rx=z.r*1.414*hw,ry=z.r*1.414*hh;ctx.globalAlpha=k;const g=ctx.createRadialGradient(a,b,0,a,b,rx);g.addColorStop(0,'rgba(255,220,90,.85)');g.addColorStop(.45,'rgba(255,110,20,.7)');g.addColorStop(1,'rgba(120,20,0,.15)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(a,b,rx,ry,0,0,7);ctx.fill();
      ctx.strokeStyle='rgba(60,10,0,.6)';ctx.lineWidth=LW*1.5;for(let i=0;i<6;i++){const an=i*1.05+z.x;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(a+Math.cos(an)*rx*.8,b+Math.sin(an)*ry*.8);ctx.stroke()}ctx.globalAlpha=1;continue}
    if(z.k=='soul'){const[a,b]=P(z.x,z.y),k=Math.min(1,(5-z.t)*4)*Math.min(1,z.t*2),rx=z.r*1.414*hw,ry=z.r*1.414*hh;ctx.globalAlpha=k;const g=ctx.createRadialGradient(a,b,0,a,b,rx);g.addColorStop(0,'rgba(170,255,200,.55)');g.addColorStop(.5,'rgba(40,160,110,.45)');g.addColorStop(1,'rgba(10,40,30,.1)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(a,b,rx,ry,0,0,7);ctx.fill();
      ctx.strokeStyle='rgba(200,255,220,.7)';ctx.lineWidth=LW*1.6;for(let i=0;i<3;i++){const st=tm*2+i*2.1;ctx.beginPath();ctx.ellipse(a,b,rx*(.35+i*.22),ry*(.35+i*.22),0,st,st+2.2);ctx.stroke()}
      for(let i=0;i<5;i++){const an=tm*1.4+i*1.256,px=a+Math.cos(an)*rx*.6,py=b+Math.sin(an)*ry*.6-hw*.5-Math.sin(tm*3+i)*hw*.15;circle(px,py,hw*.16,'rgba(235,255,240,.85)');ctx.fillStyle='#173a2a';circle(px-hw*.05,py-hw*.02,hw*.04,'#173a2a');circle(px+hw*.05,py-hw*.02,hw*.04,'#173a2a')}ctx.globalAlpha=1;continue}
    const[a,b]=P(z.x,z.y),c=SP[z.k].col,pl=1+Math.sin(tm*6)*.04;ctx.beginPath();ctx.ellipse(a,b,z.r*1.414*hw*pl,z.r*1.414*hh*pl,0,0,7);ctx.fillStyle=c+'33';ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=LW*2;ctx.stroke();if(Math.random()<.5)fxp.push({x:z.x+(Math.random()-.5)*z.r*1.4,y:z.y+(Math.random()-.5)*z.r*1.4,z:0,vx:0,vy:0,vz:1,l:.8,r:.07,c,g:1})}
  if(!raid&&sel>=0&&S.bs[sel]){const b=S.bs[sel],s=DEF[b.t].s,a=.55+Math.sin(tm*5)*.3;poly([P(b.x-.1,b.y-.1),P(b.x+s+.1,b.y-.1),P(b.x+s+.1,b.y+s+.1),P(b.x-.1,b.y+s+.1)],`rgba(255,255,255,${a*.25})`,`rgba(255,255,255,${a})`,3);
    if(DEF[b.t].def){const r=DEF[b.t].range,[c0,c1]=P(b.x+s/2,b.y+s/2);ctx.beginPath();ctx.ellipse(c0,c1,r*1.414*hw,r*1.414*hh,0,0,7);ctx.fillStyle='rgba(255,255,255,.08)';ctx.fill();ctx.setLineDash([8,6]);ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=2;ctx.stroke();ctx.setLineDash([])}}
  let ph=null;const pt=place||(moving>=0?S.bs[moving].t:null);
  if(!raid&&pt&&hv){const s=DEF[pt].s,o=Math.floor((s-1)/2),x=hv.x-o,y=hv.y-o,ok=fits(S.bs,pt,x,y,moving>=0?moving:undefined);ph={t:pt,x,y,lvl:moving>=0?S.bs[moving].lvl:1,st:0,ok};poly([P(x,y),P(x+s,y),P(x+s,y+s),P(x,y+s)],ok?'rgba(120,255,120,.4)':'rgba(255,60,40,.45)',ok?'#e9ffe0':'#ff9a8a',2)}
  const Lst=[];bs.forEach((b,i)=>{if(!raid&&i===moving)return;const s=DEF[b.t].s;if(!visible(...P(b.x+s/2,b.y+s/2),m))return;Lst.push({k:b.x+b.y+s-(DEF[b.t].trap?1:0),f:()=>drawB(b,en,nb)})});
  if(ph)Lst.push({k:ph.x+ph.y+DEF[ph.t].s,f:()=>{ctx.globalAlpha=.75;drawB(ph,false,nb);ctx.globalAlpha=1}});
  if(!raid){campTroops(Lst);landDraw(Lst)}
  if(raid)for(const u of A.units)Lst.push({k:u.x+u.y+(isAir(u)?3:0),f:()=>drawU(u)});else for(const c of crew)Lst.push({k:c.x+c.y,f:()=>drawU({t:'builder',x:c.x,y:c.y,hp:1,max:1,dir:c.dir,mv:c.mv,work:c.work,lg:0})});
  Lst.sort((a,b)=>a.k-b.k).forEach(o=>o.f());if(!raid){flyFX();if(typeof tutArrow=='function')tutArrow()}
  if(!IMG.t_land)for(const d of DECF)if(visible(...P(d.x,d.y),m))drawDec(d);
  bs.forEach(b=>{if(DEF[b.t].trap||b.dead)return;if(!raid&&b===S.bs[moving])return;bubble(b)});
  if(raid){for(const p of A.proj){const[sx,sy]=P(p.x,p.y,p.z);if(p.k=='cannon'||p.k=='mortar'){const r=hw*(p.k=='mortar'?.22:.15);circle(sx,sy,r,'#1d1e21');circle(sx-r*.35,sy-r*.35,r*.35,'#777');const[gx,gy]=P(p.x,p.y);ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(gx,gy,r,r*.5,0,0,7);ctx.fill()}
      else if(p.k=='sbolt'){const[ex,ey]=P(p.tx,p.ty,p.zt),a=Math.atan2(ey-sy,ex-sx);ctx.lineCap='round';ctx.shadowColor='#5ff';ctx.shadowBlur=10;ln(sx,sy,sx-Math.cos(a)*hw*.55,sy-Math.sin(a)*hw*.55,3,'#bffcff');ctx.shadowBlur=0;ctx.lineCap='butt'}
      else if(p.k=='tbomb'){const r=hw*.2;const[gx,gy]=P(p.x,p.y);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(gx,gy,r,r*.5,0,0,7);ctx.fill();const g=ctx.createRadialGradient(sx-r*.3,sy-r*.3,r*.1,sx,sy,r);g.addColorStop(0,'#777');g.addColorStop(1,'#111');circle(sx,sy,r,g,INK);circle(sx+r*.6,sy-r*.9,r*.35,Math.random()<.5?'#ffd34d':'#ff7a2a')}
      else if(p.k=='orb'){const r=hw*(p.spl?.26:.17),g=ctx.createRadialGradient(sx,sy,0,sx,sy,r*2.4);g.addColorStop(0,'#fff');g.addColorStop(.3,p.c||'#fff');g.addColorStop(1,'rgba(0,0,0,0)');ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.beginPath();ctx.arc(sx,sy,r*2.4,0,7);ctx.fill();ctx.globalCompositeOperation='source-over';if(Math.random()<.5)fxp.push({x:p.x,y:p.y,z:p.z,vx:0,vy:0,vz:.2,l:.3,r:.06,c:p.c,g:1})}
      else if(p.k=='airdef'){const[ex,ey]=P(p.tx,p.ty,p.zt),a=Math.atan2(ey-sy,ex-sx);ctx.lineCap='round';ln(sx,sy,sx-Math.cos(a)*hw*.4,sy-Math.sin(a)*hw*.4,hw*.14,'#e8e2d4');circle(sx,sy,hw*.08,'#d8392b');ctx.lineCap='butt'}
      else{const[ex,ey]=P(p.tx,p.ty,p.zt),a=Math.atan2(ey-sy,ex-sx);ctx.lineCap='round';ln(sx,sy,sx-Math.cos(a)*hw*.5,sy-Math.sin(a)*hw*.5,p.k=='arrow'?2:3,p.k=='arrow'?'#5a3416':'#2b1a10');ctx.lineCap='butt'}}
    for(const ar of A.arcs){const[x0,y0]=P(...ar.a),[x1,y1]=P(...ar.b);ctx.strokeStyle='#dffcff';ctx.lineWidth=2.5;ctx.shadowColor='#5ff';ctx.shadowBlur=12;ctx.beginPath();ctx.moveTo(x0,y0);for(let i=1;i<6;i++)ctx.lineTo(x0+(x1-x0)*i/6+(Math.random()-.5)*hw*.5,y0+(y1-y0)*i/6+(Math.random()-.5)*hw*.5);ctx.lineTo(x1,y1);ctx.stroke();ctx.shadowBlur=0}
    for(const r of A.rings){const[a,b]=P(r.x,r.y);ctx.globalAlpha=Math.max(0,r.l*2.5);ctx.strokeStyle=r.c;ctx.lineWidth=LW*3;ctx.beginPath();ctx.ellipse(a,b,r.r*1.414*hw,r.r*1.414*hh,0,0,7);ctx.stroke();ctx.globalAlpha=1}
    for(const bo of A.bolts){if(!bo.hit&&bo.d>.05)continue;const[gx,gy]=P(bo.x,bo.y);let x=gx,y=gy-H;ctx.strokeStyle='#e8f6ff';ctx.lineWidth=3;ctx.shadowColor='#8fd0ff';ctx.shadowBlur=14;ctx.beginPath();ctx.moveTo(x+(Math.random()-.5)*40,y);for(let i=1;i<=10;i++)ctx.lineTo(gx+(Math.random()-.5)*hw*(10-i)*.25,y+(gy-y)*i/10);ctx.stroke();ctx.shadowBlur=0}}
  for(const f of fxp){const[sx,sy]=P(f.x,f.y,f.z);ctx.globalAlpha=Math.max(0,Math.min(1,f.l*1.5))*(f.sm?.8:1);if(f.g){ctx.globalCompositeOperation='lighter'}circle(sx,sy,f.r*hw,f.c);ctx.globalCompositeOperation='source-over'}ctx.globalAlpha=1;
  ctx.globalCompositeOperation='lighter';for(const f of flashes){const[sx,sy]=P(f.x,f.y,f.z),r=f.r*hw*1.6*(1.2-f.l*2),g=ctx.createRadialGradient(sx,sy,0,sx,sy,Math.max(1,r));g.addColorStop(0,`rgba(255,240,180,${f.l*3})`);g.addColorStop(1,'rgba(255,120,30,0)');ctx.fillStyle=g;ctx.fillRect(sx-r,sy-r,r*2,r*2)}ctx.globalCompositeOperation='source-over';
  if(NF<.9&&!raid){for(const c of clouds){const[a,b]=P(c[0],c[1]),r=hw*5;const g=ctx.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,`rgba(20,40,10,${.1*(1-NF)})`);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(a,b,r,r*.5,0,0,7);ctx.fill()}}
  if(NF>0){ctx.setTransform(dpr,0,0,dpr,0,0);const dk=Math.sin(Math.min(1,NF)*Math.PI);ctx.fillStyle=`rgba(255,120,50,${.1*dk*(1-NF*.5)})`;ctx.fillRect(0,0,W,H);ctx.fillStyle=`rgba(16,22,70,${.5*NF})`;ctx.fillRect(0,0,W,H);
    ctx.translate(W/2+view.x,H/2+view.y);ctx.scale(view.z,view.z);ctx.translate(-W/2,-H/2);ctx.globalCompositeOperation='lighter';
    for(const[gx,gy,r,a]of glows){const g=ctx.createRadialGradient(gx,gy,0,gx,gy,r);g.addColorStop(0,`rgba(255,190,90,${.55*a})`);g.addColorStop(1,'rgba(255,150,60,0)');ctx.fillStyle=g;ctx.fillRect(gx-r,gy-r,r*2,r*2)}
    for(const f of FF){const x=f[0]+Math.sin(tm*.5+f[2])*.8,y=f[1]+Math.cos(tm*.4+f[2])*.8,[a,b]=P(x,y,.6+Math.sin(tm+f[2])*.3),al=NF*(.5+.5*Math.sin(tm*3+f[2]));const g=ctx.createRadialGradient(a,b,0,a,b,hw*.4);g.addColorStop(0,`rgba(230,255,140,${al})`);g.addColorStop(1,'rgba(200,255,100,0)');ctx.fillStyle=g;ctx.fillRect(a-hw*.4,b-hw*.4,hw*.8,hw*.8)}
    ctx.globalCompositeOperation='source-over'}
  ctx.font=`400 ${Math.max(15,hw*.7)}px 'Lilita One',sans-serif`;ctx.textAlign='center';for(const t of txt){const[sx,sy]=P(t.x,t.y,t.z);ctx.globalAlpha=Math.min(1,t.l*2);ctx.lineWidth=4;ctx.strokeStyle='#2b1a10';ctx.strokeText(t.s,sx,sy);ctx.fillStyle=t.c;ctx.fillText(t.s,sx,sy)}ctx.globalAlpha=1;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  if(wx.k=='rain'){ctx.fillStyle='rgba(40,60,90,.16)';ctx.fillRect(0,0,W,H);ctx.strokeStyle='rgba(200,220,255,.55)';ctx.lineWidth=1.2;ctx.beginPath();for(const d of drops){ctx.moveTo(d[0],d[1]);ctx.lineTo(d[0]-3,d[1]+12)}ctx.stroke()}
  if(wx.k=='leaves')for(const f of leaves){ctx.save();ctx.translate(f[0],f[1]);ctx.rotate(f[2]);ctx.fillStyle=f[3];ctx.beginPath();ctx.ellipse(0,0,6,3,0,0,7);ctx.fill();ctx.restore()}
  if(mode=='home')birdsFX();{const wl=ctx.createLinearGradient(0,0,W,H);wl.addColorStop(0,'rgba(255,214,140,.13)');wl.addColorStop(.45,'rgba(255,214,140,0)');wl.addColorStop(1,'rgba(25,35,70,.13)');ctx.fillStyle=wl;ctx.fillRect(0,0,W,H)}
  const vg=ctx.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,W*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(10,20,0,.35)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H)}
/* v14: one joined-up village: earthy yards under buildings and stone paths from the Keep to every building */
function groundFX(bs){const hall=bs.find(b=>b.t=='hall'&&!b.dead),big=bs.filter(b=>{const d=DEF[b.t];return d&&!b.dead&&!d.trap&&!d.obs&&b.t!='wall'});if(!big.length)return;
  for(const b of big){const s=DEF[b.t].s,e=.32;poly([P(b.x-e,b.y-e),P(b.x+s+e,b.y-e),P(b.x+s+e,b.y+s+e),P(b.x-e,b.y+s+e)],'rgba(160,128,78,.30)',0)}
  if(!hall)return;const hs=DEF.hall.s,hx=hall.x+hs/2,hy=hall.y+hs/2;ctx.lineJoin='round';ctx.lineCap='round';
  const path=()=>{ctx.beginPath();for(const b of big){if(b===hall)continue;const s=DEF[b.t].s,bx=b.x+s/2,by=b.y+s/2;ctx.moveTo(...P(hx,hy));ctx.lineTo(...P(bx,hy));ctx.lineTo(...P(bx,by))}};
  path();ctx.strokeStyle='rgba(96,74,44,.45)';ctx.lineWidth=hw*.62;ctx.stroke();path();ctx.strokeStyle='rgba(206,186,140,.9)';ctx.lineWidth=hw*.48;ctx.stroke();
  ctx.setLineDash([hw*.12,hw*.22]);ctx.strokeStyle='rgba(150,128,90,.55)';ctx.lineWidth=hw*.2;ctx.stroke();ctx.setLineDash([])}
/* butterflies over the village and a flock of birds now and then */
function flyFX(){if(thumbing)return;const cols=['#ffd34d','#ff8fd0','#9fdcff','#fff'];for(let i=0;i<4;i++){const t=tm*.35+i*1.7,x=G/2+Math.sin(t*1.3+i)*5,y=G/2+Math.cos(t*.9+i*2)*5,z=.8+Math.sin(t*3)*.25,[a,b]=P(x,y,z),fl=Math.abs(Math.sin(tm*14+i))*hw*.16+hw*.03;
  ctx.fillStyle=cols[i];ctx.beginPath();ctx.ellipse(a-fl*.6,b,fl,hw*.09,-.4,0,7);ctx.ellipse(a+fl*.6,b,fl,hw*.09,.4,0,7);ctx.fill()}}
let BIRDS=null;
function birdsFX(){if(!BIRDS||tm-BIRDS.t0>BIRDS.dur){BIRDS={t0:tm+8+Math.random()*14,dur:9,y:H*(.15+Math.random()*.35),d:Math.random()<.5?1:-1,n:3+rnd(3)}}const p=(tm-BIRDS.t0)/BIRDS.dur;if(p<0||p>1)return;
  ctx.lineWidth=2;ctx.lineCap='round';for(let i=0;i<BIRDS.n;i++){const x=BIRDS.d>0?-40+p*(W+80)-i*18:W+40-p*(W+80)+i*18,y=BIRDS.y+i*9+Math.sin(tm*2+i)*4,f=Math.sin(tm*12+i*1.3)*5;
    ctx.strokeStyle='rgba(15,25,35,.75)';ctx.beginPath();ctx.moveTo(x-8,y-f);ctx.quadraticCurveTo(x-3,y-2,x,y);ctx.quadraticCurveTo(x+3,y-2,x+8,y-f);ctx.stroke();
    ctx.fillStyle='rgba(10,30,5,.15)';ctx.beginPath();ctx.ellipse(x+30,y+90,5,2,0,0,7);ctx.fill()}}
const CAMPSLOT=(()=>{const o=[];for(const[r,n]of[[.78,6],[1.18,9]])for(let i=0;i<n;i++){const a=-.95+i*(3.3/(n-1));o.push([Math.cos(a)*r,Math.sin(a)*r])}return o})();
function campTroops(Lst){const cs=S.bs.filter((b,i)=>b.t=='acamp'&&!(b.nw&&busy(b))&&i!==moving);if(!cs.length)return;const ro=[];for(const k in U)for(let i=0;i<(S.army[k]||0);i++)ro.push(k);if(!ro.length)return;
  ro.sort((a,b)=>U[b].house-U[a].house);const used=cs.map(()=>0),lists=cs.map(()=>[]);let ci=0;
  for(const k of ro){let tries=0;while(tries<cs.length&&used[ci]+U[k].house>ACAP[cs[ci].lvl-1]){ci=(ci+1)%cs.length;tries++}used[ci]+=U[k].house;lists[ci].push(k);ci=(ci+1)%cs.length}
  cs.forEach((b,c)=>{const show=lists[c].slice(0,CAMPSLOT.length),cx=b.x+1.6,cy=b.y+1.55;show.forEach((k,i)=>{const[dx,dy]=CAMPSLOT[i],ux=cx+dx,uy=cy+dy,big=U[k].house>=8;
      Lst.push({k:b.x+b.y+3.01+(ux+uy)*.001,f:()=>drawU({t:k,x:ux,y:uy,hp:1,max:1,dir:dx-dy<=0?1:-1,lg:Math.sin(tm*1.3+i*2.7)>.985?.2:0,mv:false},big?.5:.62)})})})}
function weather(dt){if(!S.set.wx){wx.k='clear';return}wx.t-=dt;if(wx.t<=0){const r=Math.random();wx.k=r<.55?'clear':r<.8?'rain':'leaves';wx.t=40+Math.random()*60;drops=[];leaves=[]}
  if(wx.k=='rain'){while(drops.length<140)drops.push([Math.random()*W*1.1,Math.random()*H]);for(const d of drops){d[0]-=dt*120;d[1]+=dt*700;if(d[1]>H){d[1]=-10;d[0]=Math.random()*W*1.1;if(Math.random()<.3)fxp.push({x:Math.random()*G,y:Math.random()*G,z:0,vx:0,vy:0,vz:.6,l:.25,r:.06,c:'rgba(220,235,255,.7)'})}}}
  if(wx.k=='leaves'){while(leaves.length<26)leaves.push([Math.random()*W,-Math.random()*H,Math.random()*6,['#e08a2a','#d8572a','#f2b632','#b5642a'][rnd(4)]]);for(const f of leaves){f[0]+=Math.sin(tm+f[2])*30*dt+20*dt;f[1]+=45*dt;f[2]+=dt*2;if(f[1]>H+10){f[1]=-10;f[0]=Math.random()*W}}}
  for(const c of clouds){c[0]+=dt*.25;c[1]-=dt*.08;if(c[0]>G+10){c[0]=-10;c[1]=Math.random()*G}}}
/* ---------- camera + input ---------- */
function resize(){if(document.documentElement.classList.contains('hud')){const bd=$('#board');W=Math.max(280,bd.clientWidth);H=Math.max(300,bd.clientHeight)}else{const r=$('#board').clientWidth-10;W=Math.max(280,Math.min(r,990));H=Math.round(W<560?Math.min(W*1.2,Math.max(W*.8,innerHeight*.58)):W*.62);if(W<560&&document.documentElement.classList.contains('inraid')){const row=$('#panel .row'),t=row&&row.querySelector('.tile'),rb=t?t.getBoundingClientRect().bottom+scrollY:0,other=rb?rb-(cv.offsetHeight||H):300;H=Math.round(Math.max(H,Math.min(W*1.75,innerHeight-Math.min(other,420)-14)))}}dpr=window.devicePixelRatio||1;cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';
  hw=W*.96/(2*G);hh=hw/2;ox=W/2;oy=H*.5-G*hh+hw*.4;LW=Math.max(1,hw*.07);buildBG();if(!resize.did){resize.did=1;view.z=W<560?(H>W*1.4?1.9:1.6):1.3}clampV()}
function clampV(){view.z=Math.max(1,Math.min(3,view.z));const mx=W*(view.z-1)/2+W*.12,my=H*(view.z-1)/2+H*.12;view.x=Math.max(-mx,Math.min(mx,view.x));view.y=Math.max(-my,Math.min(my,view.y))}
function zoomAt(f,cx,cy){const z0=view.z,z1=Math.max(1,Math.min(3,z0*f)),wx=(cx-W/2-view.x)/z0,wy=(cy-H/2-view.y)/z0;view.z=z1;view.x=cx-W/2-wx*z1;view.y=cy-H/2-wy*z1;clampV()}
function cpos(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]}
function tileOf(cx,cy){const wx=(cx-W/2-view.x)/view.z+W/2,wy=(cy-H/2-view.y)/view.z+H/2,a=(wx-ox)/hw,b=(wy-oy)/hh,fx=(a+b)/2,fy=(b-a)/2;return{x:Math.floor(fx),y:Math.floor(fy),fx,fy}}
const inB=t=>t.x>=0&&t.y>=0&&t.x<G&&t.y<G;
const ptrs=new Map();let drag=null,pinch=null,holdT=null,holdI=null;
cv.addEventListener('pointerdown',e=>{au();cv.setPointerCapture(e.pointerId);const p=cpos(e);ptrs.set(e.pointerId,p);
  if(ptrs.size==2){const[a,b]=[...ptrs.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),z:view.z};drag=null;clearTimeout(holdT);clearInterval(holdI);return}
  drag={sx:p[0],sy:p[1],vx:view.x,vy:view.y,moved:false,held:false};hv=tileOf(...p);
  if(mode=='raid'&&A&&!A.over&&!A.ai){clearTimeout(holdT);holdT=setTimeout(()=>{if(drag&&!drag.moved){drag.held=true;deploy(hv);holdI=setInterval(()=>{if(hv&&inB(hv)&&A&&!A.over)deploy(hv)},140)}},260)}});
cv.addEventListener('pointermove',e=>{const p=cpos(e);if(ptrs.has(e.pointerId))ptrs.set(e.pointerId,p);
  if(pinch&&ptrs.size==2){const[a,b]=[...ptrs.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);zoomAt(pinch.z*d/pinch.d/view.z,(a[0]+b[0])/2,(a[1]+b[1])/2);return}
  hv=tileOf(...p);if(drag){const dx=p[0]-drag.sx,dy=p[1]-drag.sy;if(!drag.moved&&Math.hypot(dx,dy)>8&&!drag.held){drag.moved=true;clearTimeout(holdT)}if(drag.moved){view.x=drag.vx+dx;view.y=drag.vy+dy;clampV()}}});
function pend(e){ptrs.delete(e.pointerId);clearTimeout(holdT);clearInterval(holdI);if(pinch){if(ptrs.size<2)pinch=null;drag=null;return}if(drag&&!drag.moved&&!drag.held)tap(tileOf(...cpos(e)));drag=null}
cv.addEventListener('pointerup',pend);cv.addEventListener('pointercancel',e=>{ptrs.delete(e.pointerId);drag=null;pinch=null;clearTimeout(holdT);clearInterval(holdI)});
cv.addEventListener('pointerleave',()=>{if(!drag)hv=null});
cv.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.deltaY<0?1.12:1/1.12,...cpos(e))},{passive:false});
function tap(t){hv=t;
  if(mode=='raid'){if(inB(t)){deploy(t);try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}}return}
  if(!inB(t)){if(!place&&moving<0){sel=-1;panel()}return}
  if(moving>=0){const b=S.bs[moving],s=DEF[b.t].s,o=Math.floor((s-1)/2),x=t.x-o,y=t.y-o;if(fits(S.bs,b.t,x,y,moving)){b.x=x;b.y=y;sel=moving;moving=-1;sfx('build');burst(x+s/2,y+s/2,'#fff',8,.1,.2);save();panel()}else{toast("It doesn't fit there");sfx('no')}return}
  if(place){const d=DEF[place],o=Math.floor((d.s-1)/2),x=t.x-o,y=t.y-o;if(count(place)>=lim(place)){toast('Limit reached, upgrade your keep');place=null;panel();return}
    if(!landOK(x,y,d.s)){toast('Clear this land first, tap the forest');sfx('no');return}if(!fits(S.bs,place,x,y)){toast('That spot is taken');sfx('no');return}if(d.bt&&freeB()<=0){toast('All builders are busy');sfx('no');return}if(!pay(d.cost[0],d.cost[1]))return;
    const b={t:place,x,y,lvl:1,st:0};if(d.bt){b.bt=NOW()+d.bt*1000;b.bd=d.bt;b.nw=1}S.bs.push(b);sfx('build');burst(x+d.s/2,y+d.s/2,'#fff',10,.12,.2);
    if(!((place=='wall'||d.trap)&&count(place)<lim(place)))place=null;save();panel();return}
  const lp=landAt(t.x,t.y);if(lp&&!S.land[lp.i]){sel=-1;panel();landModal(lp);sfx('click');return}
  const i=occ(S.bs,1)[t.y*G+t.x];if(i>=0){const b=S.bs[i];if(DEF[b.t].prod&&b.st>=1&&!busy(b))collect(b);sel=i;sfx('click')}else sel=-1;panel()}
function collect(b){const r=DEF[b.t].prod,n=Math.min(Math.floor(b.st),cap()-S[r]);if(n<=0){toast('Storage full, build a vault');return}try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}S[r]+=n;b.st-=n;S.fcol=1;sfx('coin');
  txt.push({x:b.x+1,y:b.y+1,z:DEF[b.t].top+.5,s:'+'+n,c:r=='gold'?'#ffd84a':'#e7b8ff',l:1.1});for(let i=0;i<8;i++)fxp.push({x:b.x+1,y:b.y+1,z:DEF[b.t].top,vx:(Math.random()-.5)*1.5,vy:(Math.random()-.5)*1.5,vz:3+Math.random()*2,l:.8,r:.13,c:r=='gold'?'#f5c518':'#b56cff'});save();resHTML()}
/* ---------- thumbnails ---------- */
function mkThumb(s,fn){const c=document.createElement('canvas');c.width=c.height=128;const sv=[hw,hh,ox,oy,LW,NF];hw=128/(2*Math.max(s,2))*.8;hh=hw/2;LW=Math.max(1,hw*.07);ox=64;oy=128*.9-s*hw;NF=0;thumbing=true;withCtx(c.getContext('2d'),fn);thumbing=false;[hw,hh,ox,oy,LW,NF]=sv;return c.toDataURL()}
function mkThumbU(fn){const c=document.createElement('canvas');c.width=c.height=128;const sv=[hw,hh,ox,oy,LW,NF];hw=22;hh=11;LW=1.6;ox=64;oy=120-hw;NF=0;thumbing=true;withCtx(c.getContext('2d'),fn);thumbing=false;[hw,hh,ox,oy,LW,NF]=sv;return c.toDataURL()}
const TH={},THU={};
function thumbs(){const g=glows;for(const t in DEF)for(let l=1;l<=5;l++)TH[t+l]=(SPV[t]||(t=='wall'&&SPV.wpil))?spriteThumb(t,l):mkThumb(DEF[t].s,()=>drawB({t,x:0,y:0,lvl:l,st:0,shown:1},false,()=>false));
  for(const k of[...Object.keys(U),...Object.keys(HS)])THU[k]=CHR[k]?charThumb(k):mkThumbU(()=>drawU({t:k,x:1,y:1,hp:1,max:1,dir:1,lg:0,th:1},{knight:3.5,archer:3.6,sapper:3.0,brute:3.0,healer:3.2,drake:3.3,hero:2.7}[k]));
  for(const k in SP)THU[k]=spellIcon(k);glows=g}
function spellIcon(k){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),col=SP[k].col;
  const sh2=x.createRadialGradient(64,118,4,64,118,40);sh2.addColorStop(0,'rgba(0,0,0,.35)');sh2.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=sh2;x.fillRect(20,104,88,24);
  const glass=()=>{x.beginPath();x.moveTo(54,22);x.lineTo(54,44);x.bezierCurveTo(28,52,18,72,22,90);x.bezierCurveTo(28,114,100,114,106,90);x.bezierCurveTo(110,72,100,52,74,44);x.lineTo(74,22);x.closePath()};
  glass();x.fillStyle='rgba(220,235,255,.35)';x.fill();
  x.save();glass();x.clip();const lq=x.createLinearGradient(0,56,0,112);lq.addColorStop(0,sh(col,.35));lq.addColorStop(1,sh(col,-.45));x.fillStyle=lq;x.beginPath();x.moveTo(10,62);x.quadraticCurveTo(64,54,118,62);x.lineTo(118,120);x.lineTo(10,120);x.fill();
  x.globalCompositeOperation='lighter';const gl=x.createRadialGradient(64,84,2,64,84,44);gl.addColorStop(0,sh(col,.2));gl.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gl;x.fillRect(10,40,108,80);
  for(const[bx,by,br]of[[44,92,4],[78,80,3],[70,100,5],[56,74,2.5]]){x.beginPath();x.arc(bx,by,br,0,7);x.fillStyle='rgba(255,255,255,.45)';x.fill()}x.globalCompositeOperation='source-over';
  x.fillStyle='#fff';x.strokeStyle=sh(col,-.6);x.lineWidth=3;x.lineJoin='round';x.beginPath();
  if(k=='zap'){x.moveTo(70,62);x.lineTo(50,88);x.lineTo(62,88);x.lineTo(56,106);x.lineTo(80,78);x.lineTo(67,78);x.closePath()}
  else if(k=='heal'){x.moveTo(64,100);x.bezierCurveTo(34,82,42,62,56,66);x.quadraticCurveTo(62,68,64,74);x.quadraticCurveTo(66,68,72,66);x.bezierCurveTo(86,62,94,82,64,100)}
  else if(k=='frz'){x.restore();x.save();glass();x.clip();x.strokeStyle='#fff';x.lineWidth=5;x.lineCap='round';for(let i=0;i<3;i++){const an=i*Math.PI/3;x.beginPath();x.moveTo(64-Math.cos(an)*20,84-Math.sin(an)*20);x.lineTo(64+Math.cos(an)*20,84+Math.sin(an)*20);x.stroke()}x.lineWidth=3;for(let i=0;i<6;i++){const an=i*Math.PI/3,ex=64+Math.cos(an)*13,ey=84+Math.sin(an)*13;for(const d of[-.7,.7]){x.beginPath();x.moveTo(ex,ey);x.lineTo(ex+Math.cos(an+d)*7,ey+Math.sin(an+d)*7);x.stroke()}}x.beginPath()}
  else if(k=='quake'){x.moveTo(52,64);x.lineTo(62,78);x.lineTo(54,86);x.lineTo(68,98);x.lineTo(62,108);x.lineTo(76,96);x.lineTo(66,86);x.lineTo(74,78);x.lineTo(64,64);x.closePath()}
  else{x.moveTo(64,62);x.quadraticCurveTo(82,78,76,94);x.quadraticCurveTo(72,104,64,104);x.quadraticCurveTo(50,104,50,90);x.quadraticCurveTo(52,80,58,78);x.quadraticCurveTo(58,86,64,86);x.quadraticCurveTo(70,76,64,62)}
  x.fill();x.stroke();x.restore();
  glass();x.lineWidth=5;x.strokeStyle='#2b1a10';x.stroke();x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(36,80,5,14,.35,0,7);x.fill();
  const ck=x.createLinearGradient(50,0,78,0);ck.addColorStop(0,'#c98f4a');ck.addColorStop(1,'#7a4a1c');x.fillStyle=ck;rr2(x,48,10,32,16,4);x.fill();x.lineWidth=4;x.stroke();x.fillStyle='#e2b74f';x.fillRect(52,40,24,5);x.strokeRect(52,40,24,5);
  return c.toDataURL()}
function rr2(x,a,b,w,h,r){x.beginPath();if(x.roundRect)x.roundRect(a,b,w,h,r);else x.rect(a,b,w,h)}
