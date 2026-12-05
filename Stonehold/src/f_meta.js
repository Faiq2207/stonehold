/* ---------- v9: daily rewards, achievements, obstacles, replays ---------- */
const DAILY=[['gold',600],['grain',600],['gems',5],['gold',1500],['grain',1500],['gems',10],['gems',25]];
const dayKey=t=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const dailyAmt=r=>r[0]=='gems'?r[1]:r[1]*hallLvl();
function dailyState(){const d=S.dly||{last:'',streak:0},today=dayKey(NOW()),yest=dayKey(NOW()-864e5);
  return{can:d.last!==today,day:d.last===yest||d.last===today?d.streak%7:0,streak:d.last===yest||d.last===today?d.streak:0}}
function claimDaily(){const ds=dailyState();if(!ds.can)return;const r=DAILY[ds.day],n=dailyAmt(r);
  if(r[0]!='gems'&&S[r[0]]+n>cap()){S[r[0]]=Math.max(S[r[0]],cap())}else S[r[0]]+=n;
  S.dly={last:dayKey(NOW()),streak:ds.streak+1};stat('daily');sfx('win');toast(`Day ${ds.day+1} reward: +${n} ${RN[r[0]]}`);save()}
function dailyHTML(){const ds=dailyState();
  return`<div class="lbl">Daily reward<small>${ds.streak?`${ds.streak} day streak`:'Come back every day for a bigger reward'}</small></div><div class="daily">${DAILY.map((r,i)=>`<div class="dd ${i<ds.day||(!ds.can&&i==ds.day)?'got':''} ${ds.can&&i==ds.day?'now':''}"><small>Day ${i+1}</small>${i==6&&IMGSRC.x_gems?`<img src="${IMGSRC.x_gems}" alt="" style="width:30px;height:30px;object-fit:contain">`:RI[r[0]]}<b>${dailyAmt(r)}</b></div>`).join('')}</div>
  ${ds.can?`<button class="big grn sm" data-act="daily">Claim day ${ds.day+1} reward</button>`:'<p style="margin:4px 0;color:var(--mute)">Claimed today. Next reward tomorrow.</p>'}`}
/* achievements: [key, name, what, stat getter, three goals, gem rewards] */
const ACH=[
  ['loot','Treasure hunter','Steal {n} gold and potion in raids',()=>S.st.loot||0,[5000,50000,500000],[10,25,60]],
  ['wins','Conqueror','Win {n} raids',()=>S.st.wins||0,[5,25,100],[10,25,60]],
  ['stars','Campaigner','Earn {n} campaign stars',()=>S.camp.reduce((a,b)=>a+(b||0),0),[10,25,45],[10,25,60]],
  ['keep','Lord of the keep','Reach Keep level {n}',()=>hallLvl(),[3,5,7],[15,40,100]],
  ['ups','Master builder','Finish {n} builds and upgrades',()=>S.st.ups||0,[10,60,250],[10,25,60]],
  ['defw','Unbreakable','Win {n} defenses',()=>S.st.defw||0,[3,15,50],[10,25,60]],
  ['walls','Wall breaker','Destroy {n} walls',()=>S.st.walls||0,[50,300,1500],[10,25,60]],
  ['trained','Recruiter','Train {n} troops',()=>S.st.trained||0,[50,400,2000],[10,25,60]],
  ['spells','Spellcaster','Cast {n} spells',()=>S.st.spells||0,[10,60,250],[10,25,60]],
  ['cleared','Groundskeeper','Clear {n} trees and rocks',()=>S.st.cleared||0,[5,30,100],[10,25,60]],
  ['tro','Climber','Reach {n} trophies',()=>S.tro,[300,1000,1600],[15,40,100]],
  ['daily','Loyal chief','Claim {n} daily rewards',()=>S.st.daily||0,[3,14,60],[10,25,60]],
  ['online','Rival','Raid {n} real players',()=>S.st.online||0,[1,10,50],[15,30,80]],
  ['donate','Generous','Donate {n} troops to your clan',()=>S.st.donate||0,[10,100,500],[10,25,60]]];
const achTier=a=>S.ach[a[0]]||0;
const achReady=a=>{const t=achTier(a);return t<3&&a[3]()>=a[4][t]};
const achCount=()=>ACH.filter(achReady).length;
function achHTML(){return`<div class="lbl">Achievements<small>${ACH.reduce((n,a)=>n+achTier(a),0)} of ${ACH.length*3} stars</small></div><ul class="ach">${ACH.map(a=>{const t=achTier(a),v=a[3](),goal=a[4][Math.min(2,t)],done=t>=3;
  return`<li><div class="as">${[0,1,2].map(i=>`<span class="${i<t?'':'off'}">★</span>`).join('')}</div><div class="ab"><b>${a[1]}</b><small>${a[2].replace('{n}',goal)}</small><div class="prog"><i style="width:${done?100:Math.min(100,v/goal*100)}%"></i></div><small>${done?'Complete':Math.min(v,goal)+' / '+goal}</small></div>${achReady(a)?`<button class="grn" data-ach="${a[0]}">${IE} ${a[5][t]}</button>`:`<span class="ar">${done?'':IE+' '+a[5][t]}</span>`}</li>`}).join('')}</ul>`}
function claimAch(k){const a=ACH.find(x=>x[0]==k);if(!a||!achReady(a))return;const t=achTier(a);S.gems+=a[5][t];S.ach[k]=t+1;sfx('win');toast(`${a[1]}: +${a[5][t]} gems`);save()}
/* obstacles */
function obsHTML(b){const d=DEF[b.t],bz=busy(b),c=d.clr;
  let h=`<div class="sel"><img src="${TH[b.t+1]}" alt=""><div style="flex:1 1 220px"><h3>${d.n}</h3><p>Clear it to make room. A builder takes ${fmt(d.ct)}, and you might find ${d.gem[0]}–${d.gem[1]} gems.</p></div></div>`;
  if(bz){const rem=(b.bt-NOW())/1000;h+=`<div class="prog"><i data-bprog style="width:${(1-rem/b.bd)*100}%"></i></div><p><b>Clearing</b> · <span data-brem>${fmt(rem)}</span> left</p><div class="btns"><button class="tile" data-act="fin">Finish now ${IE} <span data-bgem>${gemCost(rem)}</span></button><button class="tile" data-act="close">Done</button></div>`}
  else h+=`<div class="btns"><button class="tile up" data-act="clear"><b>Remove</b> ${costH(c)}</button><button class="tile" data-act="close">Done</button></div>`;
  return h}
function startClear(b){const d=DEF[b.t];if(busy(b))return;if(freeB()<=0){toast('All builders are busy');sfx('no');return}if(!pay(d.clr[0],d.clr[1]))return;b.bt=NOW()+d.ct*1000;b.bd=d.ct;b.clr=1;sfx('build');save();panel()}
function finishClears(){const n=NOW(),done=S.bs.filter(b=>b.clr&&b.bt<=n);if(!done.length)return false;
  for(const b of done){const d=DEF[b.t],g=d.gem[0]+rnd(d.gem[1]-d.gem[0]+1),s=d.s;S.gems+=g;stat('cleared');if(mode=='home'){burst(b.x+s/2,b.y+s/2,'#8a6a3a',14,.12,.3);txt.push({x:b.x+s/2,y:b.y+s/2,z:1,s:g?'+'+g+' gems':'Cleared',c:g?'#7dffb0':'#fff',l:1.5});sfx(g?'coin':'done')}}
  const cur=S.bs[sel];S.bs=S.bs.filter(b=>!done.includes(b));sel=cur?S.bs.indexOf(cur):-1;if(moving>=0)moving=-1;return true}
function obsSpawn(){let n=0;while(NOW()>S.obsT&&n++<4){spawnObs();S.obsT+=6*3600e3}if(NOW()>S.obsT)S.obsT=NOW()+6*3600e3;return n>0}
/* replays of your own attacks */
function repHTML(){if(!S.reps.length)return'';return`<div class="lbl">Your attack replays<small>The last ${S.reps.length} raids you made</small></div><ul class="log">${S.reps.map((r,i)=>`<li><p><b>${esc(r.name)}</b> · ${'★'.repeat(r.res.st)||'no stars'} · ${r.res.pct}%<br><small>${ago(r.t)}</small></p><button data-rep="${i}">Watch</button></li>`).join('')}</ul>`}
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function popDaily(){if(!dailyState().can||S.tut<TUT.length)return;const m=$('#modal');if(!m.hidden)return;m.hidden=false;m.innerHTML=`<div class="card wide">${dailyHTML()}<button class="big sm" data-act="mclose" style="margin-top:8px">Later</button></div>`}
/* ---------- v10: land patches around the village ---------- */
const landCost=p=>['gold',p.cost],landTime=p=>Math.round(60*Math.pow(1.45,p.i));
const landJob=()=>S.landJob&&S.landJob.end>NOW()?S.landJob:null;
function landModal(p){const open=!!S.land[p.i],job=S.landJob&&S.landJob.i==p.i,lk=hallLvl()<p.k;let h=`<div class="upm"><img src="${TH.oak1}" alt=""><h2>${p.n}</h2><p class="lvl">${p.x1-p.x0} × ${p.y1-p.y0} tiles of new land</p>`;
  if(job){const rem=(S.landJob.end-NOW())/1000;h+=`<p>Your builder is clearing it · ${fmt(rem)} left</p><div class="mb"><button class="big grn" data-act="landfin">Finish now ${IE} ${gemCost(rem)}</button><button class="big sm" data-act="mclose">Close</button></div>`}
  else if(lk)h+=`<p class="unl"><b>Needs Keep level ${p.k}.</b> Upgrade your Keep to clear this land.</p><button class="big sm" data-act="mclose">Close</button>`;
  else h+=`<p style="color:var(--mute)">Clear the trees and rocks to make room for more buildings. It takes one builder.</p><p class="stat" style="justify-content:center"><span>${costH(landCost(p))}</span><span>${ICLK} ${fmt(landTime(p))}</span></p><div class="mb"><button class="big grn" data-land="${p.i}">Clear land</button><button class="big sm" data-act="mclose">Close</button></div>`;
  const m=$('#modal');m.hidden=false;m.innerHTML=`<div class="card wide">${h}</div>`}
function startLand(i){const p=LAND[i];if(!p||S.land[i])return;if(landJob()){toast('Your builders are already clearing land');return}if(hallLvl()<p.k){toast('Upgrade your Keep first');return}if(freeB()<=0){toast('All builders are busy');sfx('no');return}
  const c=landCost(p);if(!pay(c[0],c[1]))return;const t=landTime(p);S.landJob={i,end:NOW()+t*1000,dur:t};sfx('build');save();$('#modal').hidden=true;panel()}
function landTick(){const j=S.landJob;if(!j||j.end>NOW())return false;S.land[j.i]=1;S.landJob=null;const p=LAND[j.i];stat('land');
  if(mode=='home'){const cx=(p.x0+p.x1)/2,cy=(p.y0+p.y1)/2;for(let i=0;i<5;i++)burst(cx+(Math.random()-.5)*(p.x1-p.x0),cy+(Math.random()-.5)*(p.y1-p.y0),'#7a5a3a',10,.12,.3);txt.push({x:cx,y:cy,z:1,s:'New land!',c:'#fff',l:1.6});sfx('win')}toast(p.n+' is cleared. More room to build!');return true}
const landBusy=()=>landJob()?1:0;
/* the trees standing on each locked patch, placed the same way every time */
const LANDDEC=LAND.map(p=>{const R=mul32(500+p.i*31),out=[],occ=new Set();for(let y=p.y0;y<p.y1;y++)for(let x=p.x0;x<p.x1;x++){if(occ.has(x+','+y))continue;const r=R();
  if(r<.16&&x+1<p.x1&&y+1<p.y1&&!occ.has((x+1)+','+y)&&!occ.has(x+','+(y+1))){const t=R()<.6?'oak':'rock';out.push({t,x,y,lvl:1});for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])occ.add((x+a)+','+(y+b))}
  else if(r<.62){out.push({t:R()<.7?'pine':R()<.5?'bush':'stone',x,y,lvl:1});occ.add(x+','+y)}}return out});
function landDraw(Lst){if(mode!='home')return;for(const p of LAND){if(S.land[p.i])continue;
  poly([P(p.x0,p.y0),P(p.x1,p.y0),P(p.x1,p.y1),P(p.x0,p.y1)],'rgba(30,70,15,.32)',0);
  for(const d of LANDDEC[p.i]){const s=DEF[d.t].s;Lst.push({k:d.x+d.y+s,f:()=>drawB(d,false,()=>false)})}
  const cx=(p.x0+p.x1)/2,cy=(p.y0+p.y1)/2,job=S.landJob&&S.landJob.i==p.i;
  if(hallLvl()<p.k&&!job)continue;Lst.push({k:cx+cy+40,f:()=>{const[a,b]=P(cx,cy,.9);const lk=hallLvl()<p.k,txt2=job?fmt((S.landJob.end-NOW())/1000):lk?'Keep '+p.k:nice(p.cost)+'';ctx.font=`400 ${Math.max(12,hw*.55)}px 'Lilita One',sans-serif`;const w=ctx.measureText(txt2).width+hw*(lk||job?.8:1.5);
    ctx.fillStyle=job?'rgba(30,60,10,.9)':'rgba(43,26,16,.88)';rr(a-w/2,b-hw*.42,w,hw*.84,hw*.3);ctx.fill();ctx.fillStyle=lk?'#e8d8b8':'#ffe066';ctx.textAlign='center';ctx.textBaseline='middle';
    if(!lk&&!job){circle(a-w/2+hw*.45,b,hw*.26,'#f5c21b','#6b4206');ctx.fillText(txt2,a+hw*.25,b+1)}else ctx.fillText((lk&&!job?'🔒 ':'')+txt2,a,b+1);ctx.textBaseline='alphabetic';
    if(job){const k=1-(S.landJob.end-NOW())/1000/S.landJob.dur;ctx.fillStyle='#1a0f08';rr(a-hw*1.2,b+hw*.5,hw*2.4,hw*.3,hw*.15);ctx.fill();ctx.fillStyle='#7be04a';rr(a-hw*1.15,b+hw*.55,hw*2.3*Math.max(.03,k),hw*.2,hw*.1);ctx.fill()}}})}}
