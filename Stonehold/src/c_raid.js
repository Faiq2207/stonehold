/* ---------- battle ---------- */
function genBase(L,seed,v,extra){const bs=genBase0(L,seed,v,extra);for(const b of bs){b.x+=OFS;b.y+=OFS}return bs}
function genBase0(L,seed,v,extra){const R=mul32(seed),r=n=>Math.floor(R()*n),bs=[{t:'hall',x:7,y:7,lvl:L}],lv=t=>Math.max(1,(MAXB[t]?MAXB[t][L-1]:1)-r(2)),nL=t=>LIM[t][L-1];
  const ring=(a,b,gap)=>{const wl=lv('wall');for(let i=a;i<=b;i++)for(let j=a;j<=b;j++)if((i==a||i==b||j==a||j==b)&&!(gap&&(i+j)%gap==0)&&fits(bs,'wall',i,j))bs.push({t:'wall',x:i,y:j,lvl:wl})};
  if(v==0)ring(4,12,L==1?3:0);if(v==1){ring(4,12,L==1?4:0);ring(6,10,0)}if(v==3)ring(2,15,L==1?3:0);
  const put=(t,n,a,b)=>{for(let k=0;k<n;k++)for(let q=0;q<400;q++){const x=a+r(b-a),y=a+r(b-a);if(fits(bs,t,x,y)){bs.push({t,x,y,lvl:lv(t)});break}}};
  const ia=v==0?5:v==3?3:2,ib=v==0?11:v==3?14:15;
  put('bolt',Math.min(6,nL('bolt')+(extra||0)),ia,ib);put('cannon',nL('cannon')+(v==2?1:0),ia,ib);put('mortar',nL('mortar'),ia,ib);put('airdef',nL('airdef'),ia,ib);
  put('vault',nL('vault'),2,15);put('mine',Math.min(5,nL('mine')),2,15);put('farm',Math.min(5,nL('farm')),2,15);put('camp',1,2,15);put('acamp',Math.min(2,nL('acamp')),1,15);put('hut',2,2,15);
  put('bomb',Math.min(8,nL('bomb')),3,14);put('spring',Math.min(4,nL('spring')),3,14);return bs}
function sim(f){const m=Math.random;if(A&&A.rng)Math.random=A.rng;try{return f()}finally{Math.random=m}}
const cleanBase=bs=>(bs||[]).filter(b=>b&&DEF[b.t]&&!DEF[b.t].obs).map(b=>({t:b.t,x:b.x|0,y:b.y|0,lvl:Math.max(1,Math.min(b.t=='hall'?MAXK:absMax(b.t),b.lvl|0)),off:b.off?1:0})).filter(b=>b.x>=0&&b.y>=0&&b.x+DEF[b.t].s<=G&&b.y+DEF[b.t].s<=G);
const myBase=()=>S.bs.filter(b=>!(b.nw&&busy(b))&&!DEF[b.t].obs).map(b=>({t:b.t,x:b.x,y:b.y,lvl:b.lvl,off:busy(b)?1:0}));
function makeRaid(kind,o){o=o||{};const rep=kind=='replay'?o.rep:null;if(rep){o=Object.assign({},rep.o);kind=rep.kind}
  let bs,L,seed=rep?rep.seed:(o.seed||rnd(1e9));const def=kind=='def'||kind=='test';
  if(rep&&rep.base)bs=cleanBase(rep.base);
  else if(def){L=hallLvl();bs=o.base?cleanBase(o.base):myBase()}
  else if(o.base)bs=cleanBase(o.base);
  else bs=genBase(o.L||1,seed,o.v||0,o.extra||0);
  L=def?hallLvl():(o.L||1);if(rep)L=rep.L||L;
  {const ok=[];for(const b of bs)if(fits(ok,b.t,b.x,b.y))ok.push(b);bs=ok;if(!bs.some(b=>b.t=='hall'))bs.unshift({t:'hall',x:7+OFS,y:7+OFS,lvl:L})}
  const MR=Math.random,R=mul32(seed*7+13);Math.random=R;try{
  bs.forEach(b=>{b.max=b.hp=hpOf(b);b.cd=Math.random();b.ang=Math.random()*6;if(DEF[b.t].trap){b.armed=1;b.shown=def?1:0}});
  const nd=new Uint8Array(G*G);bs.forEach(b=>{if(DEF[b.t].trap)return;const s=DEF[b.t].s;for(let y=b.y-1;y<=b.y+s;y++)for(let x=b.x-1;x<=b.x+s;x++)if(x>=0&&y>=0&&x<G&&y<G)nd[y*G+x]=1});
  A={kind,o,seed,L,bs,rng:R,tick:0,acc:0,acts:[],rep,spd:1,units:[],proj:[],zones:[],bolts:[],arcs:[],rings:[],time:def?90:150,total:bs.filter(b=>b.t!='wall'&&!DEF[b.t].trap).length,des:0,hallDead:false,started:false,over:false,occ:occ(bs),nd,ver:0,pt:0,
    army:{},spells:{},heroes:{},hst:{},st:{},spl:{},name:o.name||'',loot:o.loot||{gold:250+300*L+rnd(200),grain:250+300*L+rnd(200)}};
  const LV=rep?rep.lv||{}:o.lv?o.lv:null,lvx=k=>LV?(LV[k]||1):lvOf(k);
  const tl=k=>def&&!LV?Math.min(TMAX,(o.L||1)+1):lvx(k);for(const k in U)A.st[k]=scaled(k,tl(k));for(const k in SP)A.spl[k]=def&&!LV?Math.min(SMAX,o.L||1):lvx(k);
  if(def){const L2=o.L||1,pool=['knight','archer','sapper','pilfer'].concat(L2>=2?['brute','archer','gobshot','iron']:[]).concat(L2>=3?['healer','warden','foxrider','dusk']:[]).concat(L2>=4?['void','stag']:[]).concat(L2>=5?['wyrm']:[]).concat(L2>=6?['jade']:[]);let budget=14+9*(o.L||1);A.ai={list:[],t:2,side:rnd(4)};while(budget>0){const k=pool[rnd(pool.length)];if(U[k].house<=budget){A.ai.list.push(k);budget-=U[k].house}else budget--}}
  else if(rep){A.army={...rep.army};A.spells={...rep.spells};for(const k in rep.heroes||{}){const l=rep.heroes[k];A.heroes[k]={lvl:l,dep:false};A.hst[k]=scaled(k,l)}}
  else{A.army={...S.army};A.spells={...S.spells};for(const k in S.cc)A.army[k]=(A.army[k]||0)+S.cc[k];A.ccUsed=nSpells(S.cc)>0;S.cc={};for(const k in U)S.army[k]=0;for(const k in SP)S.spells[k]=0;for(const k in HS)if(heroOK(k)){A.heroes[k]={lvl:lvOf(k),dep:false};A.hst[k]=scaled(k,lvOf(k))}
    A.start={army:{...A.army},spells:{...A.spells},heroes:Object.fromEntries(Object.entries(A.heroes).map(([k,h])=>[k,h.lvl])),lv:{...S.lv}}}
  if(rep)A.playback=rep.acts;
  }finally{Math.random=MR}
  A.sel=nextSel();mode='raid';sel=-1;place=null;moving=-1;view.z=Math.max(1,view.z);save();sfx('horn');panel()}
const pct=()=>Math.round(A.des/A.total*100);
const stars=()=>(pct()>=50)+(A.hallDead?1:0)+(pct()>=100);
const stOf=u=>(HS[u.t]?A.hst[u.t]:A.st[u.t])||U[u.t]||HS[u.t];
const heroLeft=()=>Object.values(A.heroes).filter(h=>!h.dep).length;
function spawn(k,x,y){const st=stOf({t:k});const u={t:k,x,y,hp:st.hp,max:st.hp,cd:0,tg:null,wall:null,lg:0,dir:1,path:null,pi:0,ver:-1,jx:(Math.random()-.5)*.4,jy:(Math.random()-.5)*.4,rg:0};if(HS[k])u.hero=1;A.units.push(u);burst(x,y,'rgba(255,255,255,.85)',8,.1,.05);return u}
function deploy(t,k2){if(A.over||A.ai||(A.playback&&k2==null))return;const k=k2||A.sel;if(!k)return;if(k2==null)A.acts.push([A.tick,k,+t.fx.toFixed(3),+t.fy.toFixed(3)]);sim(()=>deploy2(t,k))}
function deploy2(t,k){const ts={x:Math.floor(t.fx),y:Math.floor(t.fy),fx:t.fx,fy:t.fy};t=ts;
  if(SP[k]){if(A.spells[k]<=0)return;A.spells[k]--;A.started=true;castSpell(k,t.fx,t.fy);if(!A.playback&&!A.ai)stat('spells');if(A.spells[k]<=0)A.sel=nextSel();panel();return}
  if(t.x<0||t.y<0||t.x>=G||t.y>=G)return;if(A.nd[t.y*G+t.x]){if(!A.playback){toast('Too close to a building, drop troops on the open grass');sfx('no');A.acts.pop()}return}
  if(HS[k]){const h=A.heroes[k];if(!h||h.dep)return;h.dep=true;h.u=spawn(k,t.fx,t.fy);A.started=true;sfx('horn');A.sel=nextSel();panel();return}
  if(A.army[k]<=0)return;A.army[k]--;spawn(k,t.fx+(Math.random()-.5)*.3,t.fy+(Math.random()-.5)*.3);A.started=true;sfx('pop');if(A.army[k]<=0)A.sel=nextSel();panel()}
function nextSel(){return Object.keys(U).find(k=>A.army[k]>0)||Object.keys(A.heroes).find(k=>!A.heroes[k].dep)||Object.keys(SP).find(k=>A.spells[k]>0)||null}
function castSpell(k,x,y){const l=A.spl[k]||1;
  if(k=='quake'){const r=2.3;for(const b of A.bs)if(!b.dead&&!DEF[b.t].trap&&edge({x,y},b)<r)hit(b,b.max*(.12+.03*(l-1))*(b.t=='wall'?4:1));A.rings.push({x,y,r:.3,l:.7,c:'#e8c48a'},{x,y,r:.1,l:.5,c:'#8a6a3a'});shake=Math.max(shake,9);for(let i=0;i<14;i++)burst(x+(Math.random()-.5)*3,y+(Math.random()-.5)*3,'#9a7a52',2,.12,.05);sfx('crash');sfx('boom');return}
  if(k=='frz'){A.zones.push({k,x,y,r:1.9,t:3.5+.5*(l-1),lvl:l});sfx('freeze');burst(x,y,'#dff6ff',20,.1,.4);return}
  if(k=='zap'){sfx('zap');for(let i=0;i<3;i++)A.bolts.push({x:x+(Math.random()-.5)*.8,y:y+(Math.random()-.5)*.8,d:i*.22,l:.35,hit:0,dmg:95*mulL(A.spl.zap||1)})}else{const l=A.spl[k]||1;A.zones.push({k,x,y,r:2,t:7+(k=='rage'?.5*(l-1):0),lvl:l});sfx('heal')}}
const edge=(u,b)=>{const s=DEF[b.t].s;return Math.hypot(Math.max(b.x-u.x,0,u.x-(b.x+s)),Math.max(b.y-u.y,0,u.y-(b.y+s)))};
const RES=new Set(['mine','farm','vault']);
function pick(u){const st=stOf(u);let c=A.bs.map((b,i)=>[b,i]).filter(([b])=>!b.dead&&b.t!='wall'&&!DEF[b.t].trap);
  if(st.pref=='def'){const d=c.filter(([b])=>DEF[b.t].def);if(d.length)c=d}
  if(st.pref=='res'){const d=c.filter(([b])=>RES.has(b.t));if(d.length)c=d}
  if(st.pref=='wall'){const w=A.bs.map((b,i)=>[b,i]).filter(([b])=>!b.dead&&b.t=='wall');if(w.length)c=w}
  let best=-1,bd=1e9;for(const[b,i]of c){const e=edge(u,b);if(e<bd){bd=e;best=i}}return best}
function findPath(u,ti,range){const tb=A.bs[ti],sx=Math.max(0,Math.min(G-1,Math.floor(u.x))),sy=Math.max(0,Math.min(G-1,Math.floor(u.y))),s=sy*G+sx,ts=DEF[tb.t].s,tcx=tb.x+ts/2,tcy=tb.y+ts/2;
  const N=G*G,g=new Float32Array(N).fill(1e9),came=new Int16Array(N).fill(-1),cl=new Uint8Array(N),open=[s];g[s]=0;
  const hop=stOf(u).hop,cost=i=>{const o=A.occ[i];if(o<0)return 1;const b=A.bs[o];if(b.t=='wall')return hop?1.4:o===ti?1e9:9;return 1e9};
  const goal=i=>{const x=i%G+.5,y=Math.floor(i/G)+.5;return edge({x,y},tb)<=range+.25};
  let it=0;while(open.length&&it++<N*2){let bi=0,bf=1e9;for(let j=0;j<open.length;j++){const i=open[j],x=i%G+.5,y=Math.floor(i/G)+.5,f=g[i]+Math.hypot(x-tcx,y-tcy)*.9;if(f<bf){bf=f;bi=j}}
    const cur=open.splice(bi,1)[0];if(cl[cur])continue;cl[cur]=1;
    if(goal(cur)){const p=[];let c=cur;while(c!==s&&c>=0){p.push(c);c=came[c]}return p.reverse()}
    const cx=cur%G,cy=Math.floor(cur/G);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=G||ny>=G)continue;const ni=ny*G+nx;if(cl[ni])continue;
      let c=cost(ni);if(c>=1e9)continue;if(dx&&dy){if(cost(cy*G+nx)>=9||cost(ny*G+cx)>=9)continue;c*=1.414}const ng=g[cur]+c;if(ng<g[ni]){g[ni]=ng;came[ni]=cur;open.push(ni)}}}
  return null}
function hit(b,d,q){if(b.dead||DEF[b.t].trap)return;b.hp-=d;if(!q)b.hit=.12;if(b.hp<=0){b.dead=true;const s=DEF[b.t].s;burst(b.x+s/2,b.y+s/2,'#a8977e',20,.24,.5);burst(b.x+s/2,b.y+s/2,'#f2b632',6,.1,.6);flash(b.x+s/2,b.y+s/2,.4,s*.8);
    for(let i=0;i<6;i++)smoke(b.x+s/2+(Math.random()-.5)*s*.6,b.y+s/2+(Math.random()-.5)*s*.6,.3,1);A.occ=occ(A.bs);A.ver++;sfx(b.t=='wall'?'hit':'crash');shake=Math.max(shake,b.t=='wall'?1.5:s*2.5);
    if(b.t=='wall'&&!A.ai&&!A.playback)stat('walls');
    if(b.t!='wall'){A.des++;if(A.kind!='def'&&A.kind!='test'){txt.push({x:b.x+s/2,y:b.y+s/2,z:1,s:Math.round(pct())+'%',c:'#fff',l:.9})}}if(b.t=='hall')A.hallDead=true}}
function hurtU(u,d){if(u.spr)return;const ar=stOf(u).armor;if(ar)d*=1-ar;if(u.t=='brute'&&u.hp<u.max*.5){d*=.5;if(Math.random()<.3)fxp.push({x:u.x,y:u.y,z:1,vx:(Math.random()-.5),vy:(Math.random()-.5),vz:1,l:.35,r:.07,c:'#8fdcff',g:1})}u.hp-=d;u.hf=.1}
function shoot(o){const l=Math.hypot(o.tx-o.x,o.ty-o.y)||.01;o.d0=l;o.z=o.zs;A.proj.push(o)}
function zoneAt(u,k){return A.zones.some(z=>z.k==k&&Math.hypot(u.x-z.x,u.y-z.y)<z.r)}
function aiTick(dt){const ai=A.ai;ai.t-=dt;if(ai.t>0||!ai.list.length)return;ai.t=.3+Math.random()*.35;
  for(let tries=0;tries<20;tries++){const s=ai.side,p=1+Math.random()*(G-2),pos=[[p,.6],[G-.6,p],[p,G-.6],[.6,p]][s];const tx=Math.floor(pos[0]),ty=Math.floor(pos[1]);if(!A.nd[ty*G+tx]){spawn(ai.list.shift(),pos[0],pos[1]);A.started=true;if(Math.random()<.15)ai.side=rnd(4);return}}ai.side=rnd(4)}
function raidTick(dt){A.time-=dt;if(A.ai)aiTick(dt);
  for(const z of A.zones){z.t-=dt;if(z.k=='lava'){for(const b of A.bs)if(!b.dead&&!DEF[b.t].trap&&edge(z,b)<z.r){hit(b,(DEF[b.t].def?75:35)*(z.f||1)*dt,1);if(Math.random()<dt*3){const s=DEF[b.t].s;fxp.push({x:b.x+Math.random()*s,y:b.y+Math.random()*s,z:.3,vx:0,vy:0,vz:1.2,l:.7,r:.1,c:Math.random()<.5?'#ffb02a':'#ff5a1a',g:1})}}
    if(Math.random()<dt*14)fxp.push({x:z.x+(Math.random()-.5)*z.r*1.4,y:z.y+(Math.random()-.5)*z.r*1.4,z:0,vx:0,vy:0,vz:1.4,l:.6,r:.09,c:'#ff8a1e',g:1})}
    if(z.k=='frz'){for(const b of A.bs)if(!b.dead&&DEF[b.t].def&&edge(z,b)<z.r){b.stun=Math.max(b.stun||0,.12);b.frz=1}}
    if(z.k=='soul'){const f=z.f||1;for(const b of A.bs)if(!b.dead&&!DEF[b.t].trap&&edge(z,b)<z.r)hit(b,(b.t=='wall'?20:60)*f*dt,1);for(const v of A.units)if(Math.hypot(v.x-z.x,v.y-z.y)<z.r&&v.hp<v.max)v.hp=Math.min(v.max,v.hp+50*f*dt);
      if(Math.random()<dt*18){const a=Math.random()*6.3,d=Math.random()*z.r;fxp.push({x:z.x+Math.cos(a)*d,y:z.y+Math.sin(a)*d,z:.1,vx:-Math.sin(a)*.6,vy:Math.cos(a)*.6,vz:1.1,l:.9,r:.1,c:Math.random()<.6?'#9dffb0':'#e8fff0',g:1})}}}
  A.zones=A.zones.filter(z=>z.t>0);for(const a of A.arcs)a.l-=dt;A.arcs=A.arcs.filter(a=>a.l>0);for(const r of A.rings){r.l-=dt;r.r+=dt*6}A.rings=A.rings.filter(r=>r.l>0);
  for(const bo of A.bolts){bo.d-=dt;if(bo.d<=0&&!bo.hit){bo.hit=1;flash(bo.x,bo.y,.5,1.4);shake=Math.max(shake,3);for(const b of A.bs)if(!b.dead&&edge({x:bo.x,y:bo.y},b)<1.3)hit(b,bo.dmg||95);burst(bo.x,bo.y,'#bfe6ff',10,.08,.2)}if(bo.hit)bo.l-=dt}A.bolts=A.bolts.filter(b=>b.l>0);
  for(const b of A.bs){if(b.hit>0)b.hit-=dt;if(b.rc>0)b.rc-=dt*3;if(b.stun>0){b.stun-=dt;if(b.stun<=0)b.frz=0}const d=DEF[b.t];if(b.dead)continue;
    if(d.trap){if(!b.armed)continue;for(const u of A.units){if(isAir(u))continue;if(Math.hypot(u.x-b.x-.5,u.y-b.y-.5)<(b.t=='bomb'?.7:.55)){b.armed=0;b.shown=1;
      if(b.t=='bomb'){flash(b.x+.5,b.y+.5,.2,1.6);sfx('boom');shake=Math.max(shake,4);burst(b.x+.5,b.y+.5,'#ff9a3a',14,.12,.2);for(const v of A.units)if(!(isAir(v))&&Math.hypot(v.x-b.x-.5,v.y-b.y-.5)<d.rad)hurtU(v,d.dmg*(1+.4*(b.lvl-1)))}
      else{const vic=A.units.filter(v=>!v.hero&&!(isAir(v))&&U[v.t].house<=5&&Math.hypot(v.x-b.x-.5,v.y-b.y-.5)<.9).slice(0,b.lvl+1);for(const v of vic){v.spr=1;v.hp=0;fxp.push({x:v.x,y:v.y,z:.2,vx:(Math.random()-.5)*3,vy:(Math.random()-.5)*3,vz:7,l:1.2,r:.16,c:U[v.t].col})}sfx('spring');b.dead=true}break}}continue}
    if(!d.def||b.off||b.stun>0)continue;const cx=b.x+1,cy=b.y+1;b.cd-=dt;let tu=null,bd=d.range;
    for(const u of A.units){const air=isAir(u);if(air&&!d.air||!air&&!d.gr)continue;const r=Math.hypot(u.x-cx,u.y-cy);if(r<bd&&(!d.min||r>d.min)){bd=r;tu=u}}
    if(tu){b.ang=Math.atan2(tu.y-cy,tu.x-cx);if(b.cd<=0){b.cd=d.cd;b.rc=1;const dm=d.dmg*(1+.3*(b.lvl-1));
      if(b.t=='mortar'){shoot({x:cx,y:cy,tx:tu.x,ty:tu.y,dmg:dm,k:'mortar',sp:4,zs:1.1,zt:0,arc:3});sfx('boom')}
      else shoot({x:cx,y:cy,u:tu,tx:tu.x,ty:tu.y,dmg:dm,k:b.t,sp:b.t=='cannon'?7:b.t=='airdef'?9:13,zs:d.mz,zt:U[tu.t]&&U[tu.t].air?1.4:.35,arc:b.t=='cannon'?.9:.15});
      sfx(b.t=='cannon'?'boom':b.t=='airdef'?'fire':'twang')}}}
  for(const u of A.units){const st=stOf(u),air=st.air;if(u.lg>0)u.lg-=dt*1.6;if(u.hf>0)u.hf-=dt;u.mv=false;
    u.rg=Math.max(0,(u.rg||0)-dt);const rage=u.rg>0||zoneAt(u,'rage');if(rage)u.rg=Math.max(u.rg,.05);if(zoneAt(u,'heal'))u.hp=Math.min(u.max,u.hp+55*mulL(A.spl.heal||1)*dt);
    const rl=(A.spl.rage||1)-1,sp=st.spd*(rage?1.6+.05*rl:1)*dt,dm=(st.dmg||0)*(rage?1.8+.1*rl:1);
    if(st.aura){for(const v of A.units)if(v!==u&&v.hp<v.max&&Math.hypot(v.x-u.x,v.y-u.y)<2.2)v.hp=Math.min(v.max,v.hp+st.aura*dt);if(Math.random()<dt*5){const a=Math.random()*6.3;fxp.push({x:u.x+Math.cos(a)*1.4,y:u.y+Math.sin(a)*1.4,z:.1,vx:0,vy:0,vz:.9,l:.8,r:.08,c:'#b8ff7a',g:1})}}
    if(u.t=='healer'){const al=A.units.filter(v=>v!==u&&!(isAir(v)));if(!al.length){continue}let tg=al[0],bd=1e9;for(const v of al){const s=(v.max-v.hp)/v.max*3-Math.hypot(v.x-u.x,v.y-u.y)*.1;if(-s<bd){bd=-s;tg=v}}
      const dd=Math.hypot(tg.x-u.x,tg.y-u.y);u.dir=(tg.x-u.x)-(tg.y-u.y)>=0?1:-1;if(dd>1.2){u.x+=(tg.x-u.x)/dd*sp;u.y+=(tg.y-u.y)/dd*sp;u.mv=true}
      u.cd-=dt;if(u.cd<=0){u.cd=st.cd;let any=0;for(const v of al)if(Math.hypot(v.x-tg.x,v.y-tg.y)<1.5&&v.hp<v.max){v.hp=Math.min(v.max,v.hp+st.heal);any=1;fxp.push({x:v.x,y:v.y,z:.8,vx:0,vy:0,vz:1.5,l:.6,r:.1,c:'#9dff7a',g:1})}if(any)sfx('heal')}continue}
    if(u.tg==null||u.tg<0||A.bs[u.tg].dead){u.tg=pick(u);u.wall=null;u.path=null}if(u.wall!=null&&A.bs[u.wall].dead){u.wall=null}
    if(u.tg<0)continue;let ti=u.wall!=null?u.wall:u.tg,b=A.bs[ti],s=DEF[b.t].s,cx=b.x+s/2,cy=b.y+s/2;
    const atk=()=>{u.dir=(cx-u.x)-(cy-u.y)>=0?1:-1;u.cd-=dt;if(u.cd>0)return;u.cd=st.cd;
      if(u.t=='archer'){shoot({x:u.x,y:u.y,tx:cx,ty:cy,k:'sbolt',sp:12,b:ti,dmg:dm,zs:.6,zt:.5,arc:.2});sfx('arrow');u.lg=.12}
      else if(u.t=='sapper'){flash(u.x,u.y,.3,1.5);sfx('boom');shake=Math.max(shake,3);burst(u.x,u.y,'#ff9a3a',14,.12,.2);for(const w of A.bs)if(!w.dead&&edge(u,w)<st.boom)hit(w,w.t=='wall'?dm*st.wm:dm);u.hp=0;u.boom=1}
      else if(u.t=='drake'){const dive=!u.dove&&RES.has(b.t);u.dove=1;shoot({x:u.x,y:u.y,tx:cx,ty:cy,k:'tbomb',sp:4.5,b:ti,dmg:dm*(dive?3:1),dive,zs:1.3,zt:.1,arc:0});sfx('twang');u.lg=.35;if(dive)txt.push({x:u.x,y:u.y,z:2,s:'Siege Dive!',c:'#ffb02a',l:1.1})}
      else if(st.shot=='arrow'){shoot({x:u.x,y:u.y,tx:cx,ty:cy,k:'arrow',sp:13,b:ti,dmg:dm,zs:.6,zt:.5,arc:.35});sfx('arrow');u.lg=.15}
      else if(st.shot=='orb'){shoot({x:u.x,y:u.y,tx:cx,ty:cy,k:'orb',c:st.oc,sp:air?8:10,b:ti,dmg:dm,spl:st.splash||0,frz:st.freeze||0,zs:air?1.3:.8,zt:.4,arc:air?0:.35});sfx(st.freeze?'freeze':'fire');u.lg=.2}
      else{hit(b,dm*(st.resx&&RES.has(b.t)?st.resx:1));u.lg=.25;if(st.cleave){for(const w of A.bs)if(w!==b&&!w.dead&&w.t!='wall'&&!DEF[w.t].trap&&edge(u,w)<st.cleave)hit(w,dm*.6,1);A.rings.push({x:u.x,y:u.y,r:.2,l:.25,c:'#fff6d8'})}if(st.leech){u.hp=Math.min(u.max,u.hp+dm*st.leech);if(Math.random()<.5)fxp.push({x:u.x,y:u.y,z:.6,vx:0,vy:0,vz:1,l:.5,r:.08,c:'#6fa8ff',g:1})}if(Math.random()<.5)sfx('hit');if(u.t=='knight'&&(u.hc=(u.hc||0)+1)%3==0){let n=0;for(const w of A.bs)if(!w.dead&&DEF[w.t].def&&edge({x:cx,y:cy},w)<1.8){w.stun=Math.max(w.stun||0,1.6);n++}A.rings.push({x:u.x,y:u.y,r:.2,l:.35,c:'#e6dccb'});burst(u.x,u.y,'#9a8e7c',6,.08,.05);shake=Math.max(shake,1.5);sfx('hit')}}};
    if(air){if(edge(u,b)<=st.range)atk();else{const l=Math.hypot(cx-u.x,cy-u.y);u.x+=(cx-u.x)/l*sp;u.y+=(cy-u.y)/l*sp;u.mv=true;u.dir=(cx-u.x)-(cy-u.y)>=0?1:-1}continue}
    if(edge(u,b)<=st.range){atk();continue}
    if(!u.path||u.ver!==A.ver){u.path=findPath(u,u.tg,st.range);u.pi=0;u.ver=A.ver;u.wall=null}
    let wx,wy;if(u.path&&u.pi<u.path.length){const ni=u.path[u.pi],o=A.occ[ni];if(o>=0&&A.bs[o].t=='wall'&&o!==u.tg&&!st.hop){u.wall=o;ti=o;b=A.bs[o];s=1;cx=b.x+.5;cy=b.y+.5;if(edge(u,b)<=Math.max(st.range,.6)){atk();continue}wx=cx;wy=cy}
      else{wx=ni%G+.5+(u.pi<u.path.length-1?u.jx:0);wy=Math.floor(ni/G)+.5+(u.pi<u.path.length-1?u.jy:0);if(Math.hypot(wx-u.x,wy-u.y)<.2){u.pi++;continue}}}
    else{wx=cx;wy=cy}
    const l=Math.hypot(wx-u.x,wy-u.y)||1;u.x+=(wx-u.x)/l*Math.min(sp,l);u.y+=(wy-u.y)/l*Math.min(sp,l);u.mv=true;u.dir=(wx-u.x)-(wy-u.y)>=0?1:-1}
  for(const p of A.proj){if(p.u&&p.u.hp>0){p.tx=p.u.x;p.ty=p.u.y}const dx=p.tx-p.x,dy=p.ty-p.y,l=Math.hypot(dx,dy),m=p.sp*dt;
    if(p.k=='airdef'&&Math.random()<.6)fxp.push({x:p.x,y:p.y,z:p.z,vx:0,vy:0,vz:.2,l:.35,r:.08,c:'rgba(220,220,220,.8)'});
    if(l<=m){p.done=1;if(p.k=='arrow')hit(A.bs[p.b],p.dmg);else if(p.k=='sbolt'){const t=A.bs[p.b];hit(t,p.dmg);let nb=null,bd=2.6;for(const w of A.bs){if(w===t||w.dead||w.t=='wall'||DEF[w.t].trap)continue;const e=edge({x:p.tx,y:p.ty},w);if(e<bd){bd=e;nb=w}}
      if(nb){const s=DEF[nb.t].s;hit(nb,p.dmg*.5);A.arcs.push({a:[p.tx,p.ty,.5],b:[nb.x+s/2,nb.y+s/2,.6],l:.22})}burst(p.tx,p.ty,'#9ffcff',4,.05,.5)}
    else if(p.k=='orb'){const t=A.bs[p.b];if(t&&!t.dead){hit(t,p.dmg);if(p.frz&&DEF[t.t].def){t.stun=Math.max(t.stun||0,p.frz);t.frz=1}}if(p.spl){for(const w of A.bs)if(w!==t&&!w.dead&&!DEF[w.t].trap&&edge({x:p.tx,y:p.ty},w)<p.spl){hit(w,p.dmg*.45,1);if(p.frz&&DEF[w.t].def){w.stun=Math.max(w.stun||0,p.frz*.6);w.frz=1}}flash(p.tx,p.ty,.3,p.spl*1.2)}burst(p.tx,p.ty,p.c||'#fff',p.spl?10:5,.08,.4)}
    else if(p.k=='tbomb'){const t=A.bs[p.b];flash(p.tx,p.ty,.2,p.dive?2:1.3);sfx('boom');shake=Math.max(shake,p.dive?5:2.5);burst(p.tx,p.ty,'#ff9a3a',12,.12,.2);hit(t,p.dmg);for(const w of A.bs)if(w!==t&&!w.dead&&edge({x:p.tx,y:p.ty},w)<U.drake.splash)hit(w,p.dmg*.4)}else if(p.k=='cannon'||p.k=='mortar'){const r=p.k=='mortar'?1.2:.6;flash(p.tx,p.ty,.15,r);burst(p.tx,p.ty,'#8a7a66',8,.12,.1);if(p.k=='mortar'){sfx('boom');shake=Math.max(shake,2)}for(const u of A.units)if(!(isAir(u))&&Math.hypot(u.x-p.tx,u.y-p.ty)<r)hurtU(u,p.dmg)}else if(p.u&&p.u.hp>0){hurtU(p.u,p.dmg);if(p.k=='airdef')flash(p.tx,p.ty,1.4,.5)}}
    else{p.x+=dx/l*m;p.y+=dy/l*m;const t=Math.min(1,Math.max(0,1-(l-m)/p.d0));p.z=p.zs+(p.zt-p.zs)*t+Math.sin(t*Math.PI)*p.arc}}
  A.proj=A.proj.filter(p=>!p.done);
  for(const u of A.units)if(u.hp<=0&&u.t=='phoenix'&&!u.reborn&&!u.spr){u.reborn=1;u.hp=u.max;flash(u.x,u.y,1.4,2);burst(u.x,u.y,'#ffb02a',24,.12,1.2);txt.push({x:u.x,y:u.y,z:2.4,s:'Reborn!',c:'#ffb02a',l:1.3});sfx('fire')}
  for(const u of A.units)if(u.hp<=0&&!u.spr&&!u.boom)burst(u.x,u.y,u.hero?HS[u.t].col:U[u.t].col,10,.1,.4);A.units=A.units.filter(u=>u.hp>0);
  for(const k in A.heroes){const h=A.heroes[k];if(h.dep&&h.u&&h.u.hp<=0&&!h.dead){h.dead=1;toast('Your '+HS[k].n+' has fallen!');panel()}}
  const left=A.ai?A.ai.list.length:Object.values(A.army).reduce((a,b)=>a+b,0)+heroLeft();
  if(A.time<=0||pct()>=100||(A.started&&!A.units.length&&!left))endRaid();
  if((A.pt+=dt)>.25){A.pt=0;rstat()}}
function ability(k,pb){if(!A||A.over||(A.playback&&!pb))return;const h=A.heroes[k],u=h&&h.u;if(!u||u.hp<=0||h.used)return;if(!pb)A.acts.push([A.tick,'!'+k]);sim(()=>ability2(k))}
function ability2(k){const h=A.heroes[k],u=h.u;h.used=true;const f=hF(h.lvl),say=(s,c)=>txt.push({x:u.x,y:u.y,z:2.4,s,c,l:1.4});
  if(k=='hero'){u.hp=Math.min(u.max,u.hp+u.max*.3);A.zones.push({k:'lava',x:u.x,y:u.y,r:2,t:5,f});A.rings.push({x:u.x,y:u.y,r:.3,l:.5,c:'#ff8a1e'});flash(u.x,u.y,.3,2.2);shake=Math.max(shake,6);sfx('boom');sfx('horn');say('Magma Quake!','#ff9a2a')}
  else if(k=='bear'){for(const b of A.bs)if(!b.dead&&DEF[b.t].def&&edge(u,b)<3.6){b.stun=Math.max(b.stun||0,3.5+.05*(h.lvl-1));b.frz=1;burst(b.x+DEF[b.t].s/2,b.y+DEF[b.t].s/2,'#dff6ff',8,.08,.8)}u.rg=7;A.rings.push({x:u.x,y:u.y,r:.3,l:.6,c:'#bff0ff'},{x:u.x,y:u.y,r:.1,l:.45,c:'#fff'});burst(u.x,u.y,'#dff6ff',24,.1,.4);shake=Math.max(shake,4);sfx('freeze');sfx('horn');say('Glacier Roar!','#bff0ff')}
  else if(k=='fox'){A.bs.map((b,i)=>[b,i]).filter(([b])=>!b.dead&&b.t!='wall'&&!DEF[b.t].trap).sort((a,b)=>edge(u,a[0])-edge(u,b[0])).slice(0,9).forEach(([b,i],j)=>{const s=DEF[b.t].s;shoot({x:u.x,y:u.y,tx:b.x+s/2,ty:b.y+s/2,k:'orb',c:'#ff5a3a',b:i,dmg:170*f,spl:.5,sp:4.5+j*.35,zs:.9,zt:.5,arc:1.5+j*.12})});flash(u.x,u.y,.6,1.6);sfx('fire');sfx('zap');say('Foxfire!','#ff6a4a')}
  else if(k=='wraith'){A.zones.push({k:'soul',x:u.x,y:u.y,r:2.6,t:5,f});A.rings.push({x:u.x,y:u.y,r:.3,l:.6,c:'#9dffb0'});sfx('soul');say('Soul Harvest!','#9dffb0')}
  else if(k=='phoenix'){for(const b of A.bs)if(!b.dead&&!DEF[b.t].trap&&edge(u,b)<2.4)hit(b,(b.t=='wall'?120:260)*f);A.zones.push({k:'lava',x:u.x,y:u.y,r:1.6,t:3,f});A.rings.push({x:u.x,y:u.y,r:.3,l:.6,c:'#ffd34d'});flash(u.x,u.y,1,3);shake=Math.max(shake,7);burst(u.x,u.y,'#ffb02a',30,.12,1);sfx('boom');sfx('fire');say('Sunfire!','#ffd34d')}
  panel()}
/* one fixed simulation step; replays feed the recorded drops in at the same step */
function stepRaid(){if(A.playback){if(A.pbi==null)A.pbi=0;while(A.pbi<A.playback.length&&A.playback[A.pbi][0]<=A.tick){const a=A.playback[A.pbi++];if(typeof a[1]=='string'&&a[1][0]=='!')ability(a[1].slice(1),1);else deploy({fx:a[2],fy:a[3]},a[1])}}
  sim(()=>raidTick(STEP));A.tick++}
function endRaid(){if(A.over)return;A.over=true;const st=stars(),p=pct()/100,k=A.kind;let html='',g={gold:0,grain:0},dt=0;
  if(A.rep||A.o.watch){html=`<h2>Replay over</h2><div class="stars">${starsH(st)}</div><p>${pct()}% destroyed${A.hallDead?', keep fallen':''}</p>`;const m=$('#modal');m.hidden=false;m.innerHTML=`<div class="card">${html}<button class="big" data-act="home">Return home</button></div>`;panel();return}
  if(k=='def'){const lost={};for(const r of['gold','grain']){lost[r]=Math.floor(Math.min(S[r]*.25,300+200*A.o.L)*p);S[r]-=lost[r]}dt=st?-st*6:6;S.tro=Math.max(0,S.tro+dt);if(!st)stat('defw');
    S.log.unshift({name:A.name,seed:A.seed,L:A.o.L,stars:st,lg:lost.gold,lw:lost.grain,t:NOW(),rev:0,base:myBase()});S.log=S.log.slice(0,8);
    html=`<h2>${st?'Village raided':'Defended!'}</h2><div class="stars">${starsH(st)}</div><p>${A.name} destroyed ${pct()}% of your village.</p><p class="stat" style="justify-content:center"><span>${IG} −${lost.gold}</span><span>${IW} −${lost.grain}</span><span>${IT} ${dt>=0?'+':''}${dt}</span></p>`;sfx(st?'lose':'win')}
  else if(k=='test'){html=`<h2>Defense test</h2><div class="stars">${starsH(st)}</div><p>Attackers reached ${pct()}%. Nothing was lost, it was a drill.</p>`;sfx(st?'lose':'win')}
  else{for(const r of['gold','grain']){g[r]=Math.max(0,Math.min(Math.floor(A.loot[r]*p),cap()-S[r]));S[r]+=g[r]}
    let extra='';if(k=='camp'){const i=A.o.i,old=S.camp[i]||0;if(st>old){const ng=(st-old)*10;S.gems+=ng;S.camp[i]=st;extra=`<span>${IE} +${ng}</span>`}}
    else{dt=st?st*8+A.L*2:-5;S.tro=Math.max(0,S.tro+dt);extra=`<span>${IT} ${dt>=0?'+':''}${dt}</span>`;if(k=='rev'&&S.log[A.o.li])S.log[A.o.li].rev=1}
    if(st)stat('wins');stat('raids');stat('loot',g.gold+g.grain);
    const rp={g:G,kind:k,o:Object.assign({},A.o,{base:A.o.base||null}),seed:A.seed,L:A.L,lv:A.start.lv,army:A.start.army,spells:A.start.spells,heroes:A.start.heroes,acts:A.acts.slice(0,600),res:{st,pct:pct()},t:NOW(),name:k=='camp'?'Stage '+(A.o.i+1)+': '+STG[A.o.i]:A.o.name||(k=='match'?'Random village':'Raid')};
    if(k=='online'||(k=='rev'&&A.o.uid)){rp.base=A.bs.map(b=>({t:b.t,x:b.x,y:b.y,lvl:b.lvl}));if(typeof onlineHit=='function')onlineHit(A,rp,g,st)}
    delete rp.o.base;S.reps.unshift(rp);S.reps=S.reps.slice(0,6);
    for(const kk in U)S.army[kk]+=A.army[kk]||0;for(const kk in SP)S.spells[kk]+=A.spells[kk]||0;
    html=`<h2>${st?'Victory!':'Defeat'}</h2><div class="stars">${starsH(st)}</div><p>${pct()}% destroyed${A.hallDead?', keep fallen':''}</p><p class="stat" style="justify-content:center"><span>${IG} +${g.gold}</span><span>${IW} +${g.grain}</span>${extra}</p>`;sfx(st?'win':'lose')}
  const ol=league(S.tro-dt),nl=league(S.tro);if(nl!=ol)html+=`<p class="stat" style="justify-content:center">${badge(nl,30)} ${nl>ol?'Promoted to':'Dropped to'} ${LG[nl][1]} league</p>`;
  save();const m=$('#modal');m.hidden=false;m.innerHTML=`<div class="card">${html}<button class="big" data-act="home">Return home</button></div>`;panel()}
const starsH=st=>[0,1,2].map(i=>`<span class="${i<st?'':'off'}">★</span>`).join('');
function skipDef(){let n=0;while(A&&!A.over&&n++<20000)stepRaid();fxp=[]}
