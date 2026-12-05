/* ---------- panel ---------- */
const $P=$('#panel');
function bar(icon,n,c,col,cls){return`<span class="chip">${icon}<span class="bar ${cls||''}"><i style="width:${c?Math.min(100,n/c*100):0}%;background:${col}"></i><b>${Math.floor(n)}${cls=='sm'&&c?'/'+c:''}</b></span></span>`}
function resHTML(){const c=cap(),ar=mode=='raid'&&A&&!A.ai?A.army:S.army,li=league(S.tro);
  $('#res').innerHTML=bar(IG,S.gold,c,'linear-gradient(#ffe066,#e5a90f)')+bar(IW,S.grain,c,'linear-gradient(#d9a2ff,#8a3fc9)')+bar(IE,S.gems,0,'','sm')+bar(IH,freeB(),huts(),'linear-gradient(#ffb06a,#e07a2a)','sm')+bar(IA,used(ar),Math.max(1,housing()),'linear-gradient(#7fb2ff,#2f6fd6)','sm')+`<span class="chip" title="${LG[li][1]} league">${badge(li,30).replace('<svg','<svg class="ic"')}<span class="bar sm"><b>${S.tro}</b></span></span>`}
const TUT=[
  ['Welcome, chief! Tap the gold bubble over your Gold mine to collect it.',()=>S.fcol,null],
  ['Tap Shop and place a second Potion well.',()=>count('farm')>=2,'build'],
  ['Builders take time. Tap the new well and finish it with gems, or wait a few seconds.',()=>count('farm')>=2&&!S.bs.some(b=>b.nw&&busy(b)),null],
  ['Tap Army and train 5 Stonefists.',()=>(S.army.knight+S.q.filter(q=>q.k=='knight').length)>=5,'army'],
  ['Tap Attack and raid Campaign stage 1.',()=>(S.camp[0]||0)>0,'attack']];
function tutHTML(){if(S.tut>=TUT.length)return'';return`<div class="note"><p>${TUT[S.tut][0]}</p><button data-act="skiptut">Skip tutorial</button></div>`}
function incHTML(){if(!S.inc)return'';return`<div class="note war"><p>${S.inc.name} attacked your village while you were away!</p><button data-act="watch">Watch replay</button><button data-act="skipinc">See result</button></div>`}
function tabsHTML(){const pt=S.tut<TUT.length?TUT[S.tut][2]:null,dot={more:achCount()+(dailyState().can?1:0),clan:typeof clanDot=='function'?clanDot():0};return`<div class="tabs">${[['build','Build'],['army','Army'],['lab','Lab'],['attack','Attack'],['clan','Clan'],['more','More']].map(([k,n])=>`<button data-tab="${k}" class="${tab==k?'on':''} ${pt==k&&tab!=k?'pulse':''}">${n}${dot[k]?`<i class="dot">${dot[k]}</i>`:''}</button>`).join('')}</div>`}
let sheet=0;
const HICO={atk:'<svg viewBox="0 0 32 32"><path d="M5 5l13 13M27 5L14 18" stroke="#2b1a10" stroke-width="5" stroke-linecap="round"/><path d="M5 5l13 13M27 5L14 18" stroke="#eef2f6" stroke-width="2.6" stroke-linecap="round"/><path d="M9 22l4 4M23 22l-4 4M8 27l3-3M24 27l-3-3" stroke="#2b1a10" stroke-width="3.4" stroke-linecap="round"/><path d="M9 22l4 4M23 22l-4 4" stroke="#c98f4a" stroke-width="1.8" stroke-linecap="round"/></svg>',
  shop:'<svg viewBox="0 0 32 32"><path d="M7 26l11-11" stroke="#2b1a10" stroke-width="5.5" stroke-linecap="round"/><path d="M7 26l11-11" stroke="#b9773a" stroke-width="2.8" stroke-linecap="round"/><path d="M14 9l6-4 7 7-4 6z" fill="#c9ced6" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/></svg>',
  army:'<svg viewBox="0 0 32 32"><path d="M16 4c-6 0-10 4-10 10v6l4 3h12l4-3v-6c0-6-4-10-10-10z" fill="#c9ced6" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M11 15h10v4H11z" fill="#2b1a10"/><path d="M16 4v6" stroke="#e0483a" stroke-width="3" stroke-linecap="round"/><path d="M10 23l-2 5h16l-2-5" fill="#b9773a" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/></svg>',
  clan:'<svg viewBox="0 0 32 32"><path d="M8 4v25" stroke="#2b1a10" stroke-width="3.4" stroke-linecap="round"/><path d="M9 5h16l-4 6 4 6H9z" fill="#2f6fd6" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><circle cx="16" cy="11" r="2.6" fill="#ffd55a" stroke="#2b1a10" stroke-width="1.4"/></svg>',
  gear:'<svg viewBox="0 0 32 32"><path d="M16 3l3 3.4 4.4-.9 1 4.4 4.1 1.9-1.9 4.1 1.9 4.1-4.1 1.9-1 4.4-4.4-.9L16 29l-3-3.4-4.4.9-1-4.4-4.1-1.9 1.9-4.1-1.9-4.1 4.1-1.9 1-4.4 4.4.9z" fill="#c9ced6" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><circle cx="16" cy="16" r="4.6" fill="#fffaf0" stroke="#2b1a10" stroke-width="2.2"/></svg>'};
/* v14: a bouncing arrow over what the tutorial wants you to tap */
function tutArrow(){if(mode!='home'||S.tut>=TUT.length||sheet||sel>=0||place||moving>=0)return;let b=null;
  if(S.tut==0)b=S.bs.find(x=>x.t=='mine'&&x.st>=1)||S.bs.find(x=>x.t=='mine');else if(S.tut==2)b=S.bs.find(x=>x.t=='farm'&&x.nw&&busy(x));if(!b)return;
  const s=DEF[b.t].s,[a,y]=P(b.x+s/2,b.y+s/2,DEF[b.t].top+1.5+Math.abs(Math.sin(tm*4))*.45),r=hw*.55;
  ctx.beginPath();ctx.moveTo(a,y+r*1.3);ctx.lineTo(a-r,y);ctx.lineTo(a-r*.42,y);ctx.lineTo(a-r*.42,y-r*1.1);ctx.lineTo(a+r*.42,y-r*1.1);ctx.lineTo(a+r*.42,y);ctx.lineTo(a+r,y);ctx.closePath();
  ctx.fillStyle='#ffd55a';ctx.strokeStyle='#2b1a10';ctx.lineWidth=Math.max(2,hw*.09);ctx.lineJoin='round';ctx.fill();ctx.stroke()}
function hudHTML(){const h=$('#hud');if(!h)return;const pt=S.tut<TUT.length?TUT[S.tut][2]:null,dm=achCount()+(dailyState().can?1:0),dc=typeof clanDot=='function'?clanDot():0,
  b=(k,cls,ic,n,d)=>`<button class="hb ${cls} ${pt==k?'pulse':''}" data-hud="${k}" aria-label="${n||'Settings'}">${HICO[ic]}${n||''}${d?`<i class="dot">${d}</i>`:''}</button>`;
  h.innerHTML=b('attack','atk','atk','Attack')+b('clan','clan sm','clan','Clan',dc)+b('build','shop','shop','Shop')+b('army','army sm','army','Army')+b('more','gear','gear','',dm)}
const SHT={build:'Shop',army:'Army',lab:'Laboratory',attack:'Attack',clan:'Clan',more:'Settings'};
function sheetHead(){return`<div class="shh"><b>${SHT[tab]||''}</b><button class="shx" data-act="shut" aria-label="Close">✕</button></div>`}
function costH(c){return`${RI[c[0]]}${c[1]}`}
function buildHTML(){const h=hallLvl(),grp=[['eco','Economy'],['army','Army'],['def','Defense'],['trap','Traps']];
  return`<div class="lbl">${place?'Tap the board to place it':'Build'}<small>${place?'Tap the card again to cancel':`${freeB()} of ${huts()} builders free`}</small></div>`+grp.map(([g,n])=>`<div class="lbl"><span style="font-size:16px">${n}</span></div><div class="row">${Object.keys(DEF).filter(t=>DEF[t].cat==g).map(t=>{const d=DEF[t],l=lim(t),n=count(t);
    return`<button class="tile ${place==t?'on':''} ${S.tut==1&&t=='farm'?'pulse':''}" data-place="${t}" ${n>=l?'disabled':''}><img src="${TH[t+1]}" alt=""><b>${d.n}</b><span>${costH(d.cost)}</span><small>${l?`${n} of ${l}`:'Keep level '+(LIM[t].indexOf(LIM[t].find(v=>v>0))+1)} · ${d.bt?fmt(d.bt):'instant'}</small></button>`}).join('')}</div>`).join('')}
function armyHTML(){const hs=housing(),u=used(S.army)+qHouse(),cl=campLvl(),sc=spellCap(),ns=nSpells(S.spells)+qSpells();
  let q=S.q.length?S.q.map((it,i)=>`<button class="qi" data-unq="${i}" aria-label="Cancel"><img src="${THU[it.k]}" alt=""><b>×</b>${i==0?'<span class="qp"><i data-qbar></i></span>':''}</button>`).join(''):'<small>Nothing training. Tap a troop or spell below.</small>';
  const rem=qRem();
  return`<div class="lbl">Training queue<small>${S.q.length?'Done in <span data-qrem>'+fmt(rem)+'</span>':'Tap an icon to cancel it'}</small></div><div class="q">${q}</div>
  ${S.q.length?`<button class="big sm grn" data-act="qfin">Finish now ${IE} ${gemCost(rem)}</button>`:''}
  <div class="lbl">Troops<small>${u} of ${hs} housing</small></div><div class="row">${Object.keys(U).map(k=>{const t=U[k],lk=t.cl>cl;return`<button class="tile ${S.tut==3&&k=='knight'?'pulse':''}" data-train="${k}" ${lk||u+t.house>hs?'disabled':''}><span class="cnt">${S.army[k]}</span>${lvB(k)}<img src="${THU[k]}" alt=""><b>${t.n}</b><span>${IW}${t.cost}</span><small>${lk?'Barracks level '+t.cl:t.d+' · '+t.house+' space'}</small></button>`}).join('')}</div>
  <div class="lbl">Spells<small>${spfLvl()?ns+' of '+sc+' slots':'Build a Spell factory to brew spells'}</small></div><div class="row">${Object.keys(SP).map(k=>{const lk=spLocked(k);return`<button class="tile" data-brew="${k}" ${ns>=sc||lk?'disabled':''}><span class="cnt">${S.spells[k]}</span>${lvB(k)}<img src="${THU[k]}" alt=""><b>${SP[k].n}</b><span>${IW}${SP[k].cost}</span><small>${lk?'Spell factory level '+SP[k].fl:SP[k].d}</small></button>`}).join('')}</div>
  ${nSpells(S.cc)?`<div class="lbl">Clan reinforcements<small>Join your next raid, then they go home</small></div><div class="row">${Object.keys(S.cc).filter(k=>S.cc[k]>0).map(k=>`<div class="tile"><span class="cnt">${S.cc[k]}</span><img src="${THU[k]}" alt=""><b>${U[k].n}</b></div>`).join('')}</div>`:''}
  ${heroesHTML()}`}
const lvB=k=>`<span class="lvb">Lv ${lvOf(k)}</span>`;
const nmOf=k=>(U[k]||SP[k]||HS[k]).n;
function heroesHTML(){const n=Object.keys(HS).filter(heroOK).length,has=S.bs.some(b=>b.t=='altar');
  return`<div class="lbl">Heroes<small>${n} of ${Object.keys(HS).length} ready${has?'':' · build a Hero altar first'}</small></div><div class="row heroes">${Object.keys(HS).map(k=>{const h=HS[k],lk=hallLvl()<h.kl,ok=heroOK(k);
    return`<div class="tile hero ${ok?'':'lk'}">${lk?'':lvB(k)}<img src="${THU[k]}" alt=""><b>${h.n}</b><small>${lk?'Unlocks at Keep level '+h.kl:!has?'Needs a Hero altar':heroBusy(k)?'Upgrading, back soon':!ok?'Altar is being built':'<b>'+h.ab+'</b>: '+h.d}</small></div>`}).join('')}</div>
  <button class="big sm" data-tab="lab">Upgrade troops and heroes</button>`}
function labHTML(){const lb=S.bs.find(b=>b.t=='lab'),c=labCap(),r=S.rs;
  if(!lb)return`<div class="lbl">Laboratory</div><div class="note"><p>Build a Laboratory (Build tab, Army row) to make your troops, spells and heroes stronger.</p><button data-tab="build">Go to Build</button></div>`;
  let h=`<div class="lbl">Laboratory<small>Lab level ${lb.lvl} · troops up to level ${c}, spells up to ${labCap('zap')}</small></div>`;
  if(r){const rem=(r.end-NOW())/1000;h+=`<div class="sel"><img src="${THU[r.k]}" alt=""><div style="flex:1 1 200px"><h3>${nmOf(r.k)}<span class="lv">Level ${lvOf(r.k)} → ${lvOf(r.k)+1}</span></h3><div class="prog"><i data-rprog style="width:${(1-rem/r.dur)*100}%"></i></div><p><b>Researching</b> · <span data-rrem>${fmt(rem)}</span> left</p></div></div><div class="btns"><button class="tile" data-act="rfin">Finish now ${IE} <span data-rgem>${gemCost(rem)}</span></button></div>`}
  else if(busy(lb))h+=`<div class="note"><p>The lab is being ${lb.nw?'built':'upgraded'}. Research starts when it's done.</p></div>`;
  else h+=`<p style="margin:0 0 4px;color:var(--mute)">Each level adds 20% health and damage. One research at a time. Higher Lab levels allow higher troop levels.</p>`;
  const tile=k=>{const l=lvOf(k),lk=rLocked(k)||(SP[k]&&spLocked(k)),ab=SP[k]?SMAX:TMAX,cc=labCap(k);let st=lk?(SP[k]?'Spell factory level '+SP[k].fl:'Barracks level '+U[k].cl):l>=ab?'Max level':l>=cc?'Needs Lab level '+l:`To level ${l+1} · ${fmt(rTime(k))}`;
    return`<button class="tile ${lk||l>=cc||r||busy(lb)?'dim':''}" data-rinfo="${k}">${lvB(k)}<img src="${THU[k]}" alt=""><b>${nmOf(k)}</b>${l<ab&&!lk?`<span>${costH(rCost(k))}</span>`:''}<small>${st}</small></button>`};
  return h+`<div class="lbl">Troops</div><div class="row">${Object.keys(U).map(tile).join('')}</div><div class="lbl">Spells</div><div class="row">${Object.keys(SP).map(tile).join('')}</div>${heroUpHTML()}`}
function heroUpHTML(){const hc=heroCap(),al=S.bs.some(b=>b.t=='altar');
  return`<div class="lbl">Heroes<small>Upgraded by a builder · max level ${hc} at Keep ${hallLvl()}</small></div><div class="row heroes">${Object.keys(HS).map(k=>{const h=HS[k],l=lvOf(k),lk=hallLvl()<h.kl,up=S.hup[k],bz=heroBusy(k);
    if(bz){const rem=(up.end-NOW())/1000;return`<div class="tile hero">${lvB(k)}<img src="${THU[k]}" alt=""><b>${h.n}</b><div class="prog" style="width:100%"><i data-hbar="${k}" style="width:${(1-rem/up.dur)*100}%"></i></div><small>To level ${l+1} · <span data-hrem="${k}">${fmt(rem)}</span><br>Can't fight while upgrading</small><button class="tile" style="min-height:0;padding:4px 8px" data-hfin="${k}">Finish ${IE} <span data-hgem="${k}">${gemCost(rem)}</span></button></div>`}
    const dis=lk||!al||l>=hc;return`<button class="tile hero ${lk?'lk':''} ${dis?'dim':''}" data-rinfo="${k}">${lk?'':lvB(k)}<img src="${THU[k]}" alt=""><b>${h.n}</b>${!dis?`<span>${costH(hCost(k))}</span>`:''}<small>${lk?'Unlocks at Keep level '+h.kl:!al?'Needs a Hero altar':l>=hc?'Max for this Keep level':`To level ${l+1} · ${fmt(hTime(k))} · +7% health, +6% damage`}</small></button>`}).join('')}</div>`}
/* what changes when a troop, spell or hero goes up a level */
function unitRows(k,l){const r=[];if(U[k]||HS[k]){const a=scaled(k,l),b=U[k]||HS[k],st=U[k]||HS[k];r.push(['Health',a.hp]);
    if(b.dmg){r.push(['Damage per hit',Math.round(a.dmg)],['Damage per second',Math.round(a.dmg/st.cd)])}
    if(b.heal)r.push(['Healing per pulse',Math.round(a.heal)]);if(b.aura)r.push(['Healing aura per second',Math.round(a.aura)]);
    if(HS[k])r.push(['Ability strength',Math.round(hF(l)*100)+'%']);return r}
  const m=mulL(l);return{zap:[['Damage per strike',Math.round(95*m)],['Strikes',3]],heal:[['Healing per second',Math.round(55*m)],['Lasts',7+'s']],rage:[['Extra speed','+'+Math.round(60+5*(l-1))+'%'],['Extra damage','+'+Math.round(80+10*(l-1))+'%'],['Lasts',(7+.5*(l-1))+'s']],frz:[['Freeze time',(3.5+.5*(l-1))+'s']],quake:[['Damage','12%'.replace('12',Math.round(12+3*(l-1)))+' of health'],['Walls','4× damage']]}[k]}
function labModal(k){const isH=!!HS[k],l=lvOf(k),nm=nmOf(k),cur=unitRows(k,l);let can=true,why='',cost,time,act;
  if(isH){const hc=heroCap();cost=hCost(k);time=hTime(k);act=`data-hup="${k}"`;if(hallLvl()<HS[k].kl){can=false;why='Unlocks at Keep level '+HS[k].kl}else if(!S.bs.some(b=>b.t=='altar')){can=false;why='Build a Hero altar first'}else if(heroBusy(k)){can=false;why='Already upgrading'}else if(l>=hc){can=false;why=l>=HMAX[MAXK-1]?'Max level':'Max for Keep level '+hallLvl()+'. Upgrade your Keep.'}}
  else{const ab=SP[k]?SMAX:TMAX,lb=labB();cost=rCost(k);time=rTime(k);act=`data-res="${k}"`;if(rLocked(k)){can=false;why='Needs Barracks level '+U[k].cl}else if(SP[k]&&spLocked(k)){can=false;why='Needs Spell factory level '+SP[k].fl}else if(l>=ab){can=false;why='Max level'}else if(!lb){can=false;why='Build a Laboratory first'}else if(l>=labCap(k)){can=false;why='Needs Lab level '+l}else if(S.rs){can=false;why='The lab is busy with '+nmOf(S.rs.k)}else if(busy(lb)){can=false;why='The lab is being upgraded'}}
  const max=isH?l>=HMAX[MAXK-1]:l>=(SP[k]?SMAX:TMAX),nx=max?null:unitRows(k,l+1),u=U[k]||HS[k];
  let h=`<div class="upm"><img src="${THU[k]}" alt=""><h2>${nm}</h2><p class="lvl">${max?'Level '+l+' · max level':'Level '+l+' → <b>'+(l+1)+'</b>'}</p>
  <table>${cur.map((r,i)=>{const n=nx&&nx[i][1],up=typeof r[1]=='number'&&n>r[1];return`<tr><td>${r[0]}</td><td>${r[1]}</td>${nx?`<td class="nx">${n}${up?` <i>+${n-r[1]}</i>`:''}</td>`:''}</tr>`}).join('')}
  ${u&&u.house?`<tr><td>Housing space</td><td>${u.house}</td>${nx?`<td class="nx">${u.house}</td>`:''}</tr>`:''}${u&&u.spd?`<tr><td>Speed</td><td>${u.spd}</td>${nx?`<td class="nx">${u.spd}</td>`:''}</tr>`:''}${u&&u.range?`<tr><td>Range</td><td>${u.range>1?u.range+' tiles':'melee'}</td>${nx?`<td class="nx">${u.range>1?u.range+' tiles':'melee'}</td>`:''}</tr>`:''}</table>
  <p style="margin:0 0 8px;color:var(--mute)">${(U[k]||SP[k]||HS[k]).d}</p>`;
  if(!max&&can)h+=`<p class="stat" style="justify-content:center"><span>${costH(cost)}</span><span>${ICLK} ${fmt(time)}</span>${isH?`<span>${IH} builder</span>`:''}</p><div class="mb"><button class="big grn" ${act}>${isH?'Upgrade':'Research'}</button><button class="big sm" data-act="mclose">Close</button></div>`;
  else h+=`${max?'':`<p class="unl"><b>${why}</b></p>`}<button class="big sm" data-act="mclose">Close</button>`;
  const m=$('#modal');m.hidden=false;m.innerHTML=`<div class="card wide">${h}</div>`}
function attackHTML(){const done=S.camp.filter(Boolean).length;
  return`<button class="big red" data-act="match">${IA} Find a match</button>${typeof onlineAtkHTML=='function'?onlineAtkHTML():''}<div class="lbl">Campaign<small>${S.camp.reduce((a,b)=>a+(b||0),0)} of 45 stars</small></div>
  <div class="stg">${STG.map((n,i)=>{const lk=i>0&&!(S.camp[i-1]>0),s=S.camp[i]||0;return`<button class="tile ${S.tut==4&&i==0?'pulse':''}" data-stage="${i}" ${lk?'disabled':''}><b>${i+1}</b><span class="s">${[0,1,2].map(j=>`<span class="${j<s?'':'off'}">★</span>`).join('')}</span><small>${n}</small></button>`}).join('')}</div>
  <div class="lbl">Defense<small>See how your layout holds up</small></div><button class="big sm" data-act="test">Test my base</button>
  ${S.log.length?`<div class="lbl">Defense log</div><ul class="log">${S.log.map((l,i)=>`<li><p><b>${l.name}</b> · ${'★'.repeat(l.stars)||'no stars'} · ${IG}−${l.lg} ${IW}−${l.lw}<br><small>${ago(l.t)}${l.uid?' · real player':''}</small></p>${l.rp||l.base?`<button data-dwatch="${i}">Replay</button>`:''}${l.rev?'<small>Avenged</small>':`<button data-rev="${i}">Revenge</button>`}</li>`).join('')}</ul>`:''}`}
const ago=t=>{const m=Math.round((NOW()-t)/60000);return m<1?'just now':m<60?m+' min ago':Math.round(m/60)+' h ago'};
function moreHTML(){const li=league(S.tro),tg=(k,n,d)=>`<div class="tg"><span><b>${n}</b><br><small style="color:var(--mute)">${d}</small></span><button data-set="${k}" class="${S.set[k]?'on':''}">${S.set[k]?'On':'Off'}</button></div>`;
  return`${typeof accountHTML=='function'?accountHTML():''}${typeof adBtn=='function'&&AD.ok?`<div class="lbl">Free gems<small>Watch a short ad</small></div><div class="btns">${adBtn('gems','Watch for '+ADS.gems+' gems')}</div>`:''}${typeof AD!='undefined'&&AD.priv?`<div class="btns"><button class="tile" data-adw="privacy">Privacy choices for ads</button></div>`:''}${typeof feedbackHTML=='function'?feedbackHTML():''}<div class="lbl">Your chief<small>Shown to other players online</small></div><div class="chatf"><input id="nmin" maxlength="20" value="${esc(S.name)}" autocomplete="off" aria-label="Chief name"><button data-act="rename">Save</button></div>${dailyHTML()}${achHTML()}${repHTML()}<div class="lbl">League<small>${S.tro} trophies</small></div><div class="lg">${LG.map((l,i)=>`<span class="${i==li?'on':''}">${badge(i)}${l[1]} · ${l[0]}</span>`).join('')}</div>
  <div class="lbl">Settings</div>${tg('fast','Fast replays','Replays play at double speed')}${tg('snd','Sound effects','Clinks, booms and builders')}${tg('mus','Music','A tune for home and a faster one for battle')}${tg('dn','Day and night','A full day passes every 5 minutes')}${tg('wx','Weather','Rain showers and falling leaves')}${!isNative()&&(document.fullscreenEnabled||document.webkitFullscreenEnabled)?'<button class="big sm" data-act="fs">Full screen on or off</button>':''}${isNative()?tg('ntf','Reminders','A notice when builds, troops and research finish'):''}
  ${NET.dkState=='available'||NET.dkState=='installed'?`<button class="big sm" data-act="install">${NET.dkState=='installed'?'Open the desktop app':'Install as a desktop app'}</button>`:''}
  <button class="big sm red" data-act="reset" id="rst">Start a new village</button>`}
function selHTML(b){if(DEF[b.t].obs)return obsHTML(b);const d=DEF[b.t],ml=maxLvl(b),uc=upCost(b),ut=upTime(b),bz=busy(b),top=topLvl(b);
  let st='';if(bz){const rem=(b.bt-NOW())/1000;st=`<div class="prog"><i data-bprog style="width:${(1-rem/b.bd)*100}%"></i></div><p><b>${b.nw?'Building':'Upgrading to level '+(b.lvl+1)}</b> · <span data-brem>${fmt(rem)}</span> left</p>`}
  const btns=[];
  if(bz)btns.push(`<button class="tile" data-act="fin">Finish now ${IE} <span data-bgem>${gemCost((b.bt-NOW())/1000)}</span></button>`);if(bz&&typeof adBtn=='function'&&AD.ok&&(b.bt-NOW())>120000)btns.push(adBtn('speed','Watch ad: −15 min'));
  else btns.push(b.lvl>=top?`<button class="tile" disabled>Max level</button>`:b.lvl<ml?`<button class="tile up" data-act="upinfo"><b>Upgrade</b> ${costH(uc)}</button>`:`<button class="tile" data-act="upinfo">Upgrade<br><small>Needs Keep level ${needKeep(b.t,b.lvl+1)}</small></button>`);
  btns.push(`<button class="tile" data-act="upinfo">Info</button>`);
  if(d.prod&&!bz)btns.push(`<button class="tile" data-act="col">Collect ${Math.floor(b.st)} ${RI[d.prod]}</button>`);
  if((b.t=='camp'||b.t=='acamp')&&!bz)btns.push(`<button class="tile" data-tab="army" data-act="close"><img class="bi" src="${THU.knight}" alt="">Train</button>`);
  if(b.t=='lab')btns.push(`<button class="tile" data-tab="lab" data-act="close"><img class="bi" src="${TH.lab1}" alt="">Research</button>`);
  if(b.t=='spf'&&!bz)btns.push(`<button class="tile" data-tab="army" data-act="close"><img class="bi" src="${THU.zap}" alt="">Spells</button>`);
  if(b.t=='altar')btns.push(`<button class="tile" data-tab="lab" data-act="close"><img class="bi" src="${THU.hero}" alt="">Heroes</button>`);
  btns.push(`<button class="tile" data-act="move">Move</button>`,`<button class="tile" data-act="close">Done</button>`);
  return`<div class="sel"><img src="${TH[b.t+tier(b.t,b.lvl)]}" alt=""><div style="flex:1 1 220px"><h3>${d.n}<span class="lv">Level ${b.lvl} of ${top}</span></h3><p>${info(b)}</p></div></div>${st}<div class="btns">${btns.join('')}</div>`}
function campHTML(){const hs=housing(),u=used(S.army),ks=Object.keys(U).filter(k=>S.army[k]>0);
  return`<div class="lbl">Troops waiting in your army camps<small>${u} of ${hs} space</small></div><div class="prog"><i style="width:${Math.min(100,u/Math.max(1,hs)*100)}%"></i></div>${ks.length?`<div class="row">${ks.map(k=>`<div class="tile"><span class="cnt">${S.army[k]}</span>${lvB(k)}<img src="${THU[k]}" alt=""><b>${U[k].n}</b><small>${U[k].house} space each</small></div>`).join('')}</div>`:'<p style="color:var(--mute)">The camp is empty. Train troops in the Army tab and they will wait here.</p>'}`}
const barUnl=l=>Object.values(U).filter(t=>t.cl==l).map(t=>t.n);
function info(b){const d=DEF[b.t];return{hall:'The heart of your village. Each Keep level raises how many buildings you can have and how high they can be upgraded.',hut:'Home of one builder. More huts let you build several things at once.',
  vault:`Stores ${VCAP[b.lvl-1]} gold and potion.`,camp:`Trains troops. Its level decides which troops you can train. Next unlock: ${b.lvl<8?barUnl(b.lvl+1).join(', ')+' at level '+(b.lvl+1):'everything is unlocked'}.`,acamp:`Your trained troops wait here before battle. Holds ${ACAP[b.lvl-1]} troop space. Upgrade it to hold more.`,altar:`Home of your heroes. A new hero joins at Keep levels 1 to 5. Upgrade heroes with a builder from the Lab tab.`,
  spf:`Brews spells. Level ${b.lvl} unlocks ${Object.values(SP).filter(s=>s.fl<=b.lvl).map(s=>s.n).join(', ')}${b.lvl>=5?', plus 2 extra spell slots':''}.${b.lvl<5?' Next: '+(Object.values(SP).filter(s=>s.fl==b.lvl+1).map(s=>s.n).join(', ')||'2 extra spell slots')+' at level '+(b.lvl+1)+'.':''}`,
  lab:`Researches stronger troops and spells. Level ${b.lvl} allows troops up to level ${Math.min(TMAX,b.lvl+1)} and spells up to level ${Math.min(SMAX,b.lvl+1)}.`,
  wall:'Troops must go around or smash through. Sappers blow them open.',bomb:'Hidden in battle. Explodes under ground troops.',spring:'Hidden in battle. Flings small ground troops off the map.'}[b.t]||
  (d.prod?`Makes ${Math.round(prodRate(b)*60)} ${RN[d.prod]} a minute and holds up to ${prodCap(b)}.`:d.def?`Range ${d.range} tiles, ${Math.round(d.dmg*(1+.3*(b.lvl-1)))} damage a shot. Hits ${d.air&&d.gr?'ground and air':d.air?'air only':'ground only'}${d.min?', not up close':''}.`:'')}
function statRows(b){const d=DEF[b.t],a={...b},n={...b,lvl:b.lvl+1},rows=[['Hitpoints',hpOf(a),hpOf(n)]];
  if(d.def)rows.push(['Damage per shot',Math.round(d.dmg*(1+.3*(a.lvl-1))),Math.round(d.dmg*(1+.3*(n.lvl-1)))]);
  if(d.trap&&d.dmg)rows.push(['Damage',Math.round(d.dmg*(1+.4*(a.lvl-1))),Math.round(d.dmg*(1+.4*(n.lvl-1)))]);
  if(d.prod){rows.push([RN[d.prod]+' per minute',Math.round(prodRate(a)*60),Math.round(prodRate(n)*60)],['Holds',prodCap(a),prodCap(n)])}
  if(b.t=='vault')rows.push(['Storage',VCAP[a.lvl-1],VCAP[n.lvl-1]||VCAP[a.lvl-1]]);
  if(b.t=='acamp')rows.push(['Troop space',ACAP[a.lvl-1],ACAP[n.lvl-1]||ACAP[a.lvl-1]]);
  if(b.t=='spf')rows.push(['Spell types',Object.values(SP).filter(s=>s.fl<=a.lvl).length,Object.values(SP).filter(s=>s.fl<=n.lvl).length]);
  if(b.t=='lab')rows.push(['Max troop level',Math.min(TMAX,a.lvl+1),Math.min(TMAX,n.lvl+1)],['Max spell level',Math.min(SMAX,a.lvl+1),Math.min(SMAX,n.lvl+1)]);
  if(b.t=='hall')rows.push(['Storage',HALLCAP[a.lvl-1],HALLCAP[n.lvl-1]||HALLCAP[a.lvl-1]],['Max hero level',HMAX[a.lvl-1],HMAX[n.lvl-1]||HMAX[a.lvl-1]]);
  return rows}
function keepUnlocks(L){const out=[];for(const t in DEF){if(t=='hall'||!LIM[t])continue;const c0=LIM[t][L-1],c1=LIM[t][L];if(c1>c0)out.push(`${c0?'+'+(c1-c0)+' ':''}${DEF[t].n}${c0?'':' (new)'}`);const m0=MAXB[t]?MAXB[t][L-1]:1,m1=MAXB[t]?MAXB[t][L]:1;if(m1>m0&&c0)out.push(`${DEF[t].n} up to level ${m1}`)}
  for(const k in HS)if(HS[k].kl==L+1)out.unshift(`New hero: ${HS[k].n}`);return out}
function upModal(b){if(DEF[b.t].obs)return;const d=DEF[b.t],ml=maxLvl(b),top=topLvl(b),uc=upCost(b),ut=upTime(b),bz=busy(b),can=b.lvl<ml&&!bz,maxed=b.lvl>=top;
  const rows=maxed||bz?statRows(b).map(r=>[r[0],r[1]]):statRows(b);
  let h=`<div class="upm"><img src="${TH[b.t+tier(b.t,Math.min(top,b.lvl+(maxed||bz?0:1)))]}" alt=""><h2>${d.n}</h2><p class="lvl">${maxed?'Level '+b.lvl+' · max level':bz?'Level '+b.lvl+' · upgrading':'Level '+b.lvl+' → <b>'+(b.lvl+1)+'</b>'}</p>
    <table>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td>${r.length>2?`<td class="nx">${r[2]}${r[2]>r[1]?` <i>+${r[2]-r[1]}</i>`:''}</td>`:''}</tr>`).join('')}</table>`;
  if(b.t=='camp'&&!maxed)h+=`<p class="unl">Level ${b.lvl+1} unlocks: <b>${barUnl(b.lvl+1).join(', ')||'nothing new'}</b></p>`;
  if(!maxed&&!bz){if(can)h+=`<p class="stat" style="justify-content:center"><span>${costH(uc)}</span><span>${ICLK} ${ut?fmt(ut):'instant'}</span></p><div class="mb"><button class="big grn" data-act="up">Upgrade</button><button class="big sm" data-act="mclose">Close</button></div>`;
    else h+=`<p class="unl"><b>Needs Keep level ${needKeep(b.t,b.lvl+1)}.</b> Upgrade your Keep to raise this building's max level.</p><button class="big sm" data-act="mclose">Close</button>`}
  else h+=`<button class="big sm" data-act="mclose">Close</button>`;
  if(b.t=='hall'&&!maxed){const u=keepUnlocks(b.lvl);h+=`<p class="unl" style="margin-top:12px"><b>Keep level ${b.lvl+1} unlocks:</b></p><ul class="unl">${u.map(x=>`<li>${x}</li>`).join('')}</ul>`}
  h+=`</div>`;const m=$('#modal');m.hidden=false;m.innerHTML=`<div class="card wide">${h}</div>`}
function raidPanel(){if(A.playback){const lbl=A.rep?'Replay: '+esc(A.rep.name||''):'Replay: '+esc(A.name||'Raid');$P.innerHTML=`<div class="stat" id="rs"></div><div class="lbl">${lbl}<small>Watching a recorded battle</small></div><div class="btns">${[1,2,4].map(v=>`<button class="tile ${A.spd==v?'on':''}" data-spd="${v}">${v}× speed</button>`).join('')}<button class="tile" data-act="end">Skip to end</button></div>`;rstat();return}
  const def=!!A.ai;if(def){$P.innerHTML=`<div class="stat" id="rs"></div><div class="note war"><p>${A.kind=='test'?'Practice raid on your base. Nothing will be lost.':A.name+' is attacking! Your defenses fight on their own.'}</p></div><button class="big" data-act="skipdef" ${A.over?'disabled':''}>Skip to result</button>`;rstat();return}
  const ks=Object.keys(U).filter(k=>A.army[k]>0||S.army[k]>0||(A.army[k]===0&&false));const items=Object.keys(U).filter(k=>A.army[k]>0).map(k=>`<button class="tile ${A.sel==k?'on':''}" data-unit="${k}"><span class="cnt">${A.army[k]}</span><img src="${THU[k]}" alt=""><b>${U[k].n}</b></button>`);
  for(const k in A.heroes){const h=A.heroes[k];items.push(!h.dep?`<button class="tile ${A.sel==k?'on':''}" data-unit="${k}"><img src="${THU[k]}" alt=""><b>${HS[k].n}</b></button>`:`<button class="tile ${h.used||h.dead?'':'abil'}" data-act="ability" data-hero="${k}" ${h.used||h.dead?'disabled':''}><img src="${THU[k]}" alt=""><b>${h.dead?'Fallen':h.used?'Used':HS[k].ab+'!'}</b></button>`)}
  Object.keys(SP).filter(k=>A.spells[k]>0).forEach(k=>items.push(`<button class="tile ${A.sel==k?'on':''}" data-unit="${k}"><span class="cnt">${A.spells[k]}</span><img src="${THU[k]}" alt=""><b>${SP[k].n}</b></button>`));
  $P.innerHTML=`<div class="stat" id="rs"></div><div class="lbl">${A.kind=='camp'?'Stage '+(A.o.i+1)+': '+STG[A.o.i]:A.kind=='rev'?'Revenge on '+esc(A.o.name):A.kind=='online'?'Raid on '+esc(A.o.name):'Raid'}<small>Tap the grass to drop troops, hold to drop many, drag to look around</small></div>
    <div class="row">${items.join('')||'<small>Everything is deployed.</small>'}</div><button class="big red" data-act="end" ${A.over?'disabled':''}>End battle</button>`;rstat()}
function rstat(){const e=$('#rs');if(!e||!A)return;const s=Math.max(0,Math.ceil(A.time));e.innerHTML=`<span>${ICLK} ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}</span><span>${pct()}% destroyed</span><span style="color:#e0a020;font-size:18px">${'★'.repeat(stars())}${'☆'.repeat(3-stars())}</span>${A.ai?'':`<span>${IG} ${A.loot.gold}</span><span>${IW} ${A.loot.grain}</span>`}`}
function panel(){resHTML();hudHTML();const R=document.documentElement;if(mode=='raid'){R.classList.remove('sheet','selb');return raidPanel()}
  const tp=$('#tip');if(tp)tp.innerHTML=tutHTML()+incHTML();let h='',k='';
  if(moving>=0){h=`<div class="note"><p>Tap where you want the ${DEF[S.bs[moving].t].n} to go.</p><button data-act="cmove">Cancel</button></div>`;k='selb'}
  else if(place){h=`<div class="note"><p>Tap the board to place the ${DEF[place].n}.</p><button data-act="cplace">Done</button></div>`;k='selb'}
  else if(sel>=0&&S.bs[sel]){h=selHTML(S.bs[sel]);k='selb'}
  else if(sheet){h=sheetHead()+{build:buildHTML,army:armyHTML,lab:labHTML,attack:attackHTML,clan:clanHTML,more:moreHTML}[tab]();k='sheet'}
  R.classList.toggle('sheet',k=='sheet');R.classList.toggle('selb',k=='selb');
  const ci=$('#chatin'),cv0=ci&&ci.value,cf=ci&&document.activeElement===ci,cn=$('#clanname'),cnv=cn&&cn.value;const ni=$('#nmin'),nf=ni&&document.activeElement===ni,nv=ni&&ni.value;
  $P.innerHTML=h;const cb=$('#chatbox');if(cb)cb.scrollTop=cb.scrollHeight;if(cv0&&$('#chatin'))$('#chatin').value=cv0;if(cf&&$('#chatin'))$('#chatin').focus();if(cnv&&$('#clanname'))$('#clanname').value=cnv;if(nf&&$('#nmin')){$('#nmin').value=nv;$('#nmin').focus()}}
function qRem(){let t=0;S.q.forEach((q,i)=>{const d=(q.sp?SP:U)[q.k].tt;t+=i==0?Math.max(0,d-(NOW()-S.qs)/1000):d});return t}
function ptick(){const q=$('[data-qbar]');if(q&&S.q.length){const d=(S.q[0].sp?SP:U)[S.q[0].k].tt;q.style.width=Math.min(100,(NOW()-S.qs)/10/d)+'%'}const r=$('[data-qrem]');if(r)r.textContent=fmt(qRem());
  for(const k in S.hup){const u=S.hup[k],rem=(u.end-NOW())/1000,p=$(`[data-hbar=${k}]`),t=$(`[data-hrem=${k}]`),g=$(`[data-hgem=${k}]`);if(p)p.style.width=(1-rem/u.dur)*100+'%';if(t)t.textContent=fmt(rem);if(g)g.textContent=gemCost(rem)}
  if(S.rs){const rem=(S.rs.end-NOW())/1000,p=$('[data-rprog]'),t=$('[data-rrem]'),g=$('[data-rgem]');if(p)p.style.width=(1-rem/S.rs.dur)*100+'%';if(t)t.textContent=fmt(rem);if(g)g.textContent=gemCost(rem)}
  if(sel>=0&&S.bs[sel]&&busy(S.bs[sel])){const b=S.bs[sel],rem=(b.bt-NOW())/1000,p=$('[data-bprog]'),t=$('[data-brem]'),g=$('[data-bgem]');if(p)p.style.width=(1-rem/b.bd)*100+'%';if(t)t.textContent=fmt(rem);if(g)g.textContent=gemCost(rem)}}
/* ---------- game ticks ---------- */
function timers(){const n=NOW();let ch=false;
  if(finishClears())ch=true;if(landTick())ch=true;if(obsSpawn())ch=true;
  for(const b of S.bs)if(b.bt&&b.bt<=n){if(b.up)b.lvl++;stat('ups');const was=b.nw;delete b.bt;delete b.bd;delete b.up;delete b.nw;ch=true;const s=DEF[b.t].s;if(mode=='home'){sfx('done');burst(b.x+s/2,b.y+s/2,'#f2b632',18,.12,.6);txt.push({x:b.x+s/2,y:b.y+s/2,z:DEF[b.t].top+.4,s:was?'Built!':'Level '+b.lvl,c:'#fff',l:1.4})}}
  let guard=0;while(S.q.length&&guard++<500){if(!S.qs)S.qs=n;const it=S.q[0],d=(it.sp?SP:U)[it.k].tt*1000;if(n-S.qs<d)break;if(it.sp)S.spells[it.k]++;else{S.army[it.k]++;stat('trained')}S.q.shift();S.qs+=d;ch=true;if(mode=='home')sfx('pop')}
  if(!S.q.length)S.qs=0;
  for(const k in S.hup)if(S.hup[k].end<=n){S.lv[k]=lvOf(k)+1;delete S.hup[k];ch=true;toast(HS[k].n+' reached level '+S.lv[k]+'!');if(mode=='home')sfx('win')}
  if(S.rs&&S.rs.end<=n){const k=S.rs.k;S.lv[k]=lvOf(k)+1;S.rs=null;ch=true;toast(nmOf(k)+' reached level '+S.lv[k]+'!');if(mode=='home')sfx('win')}
  if(S.tut<TUT.length&&TUT[S.tut][1]()){S.tut++;ch=true;if(S.tut>=TUT.length){S.gems+=50;toast('Tutorial complete! +50 gems');sfx('win')}else sfx('done')}
  if(ch){save();if(mode=='home'&&!(document.activeElement&&document.activeElement.tagName=='INPUT'))panel()}}
let nextRaid=NOW()+(6+Math.random()*4)*60000;
function incoming(){if(mode!='home'||S.inc||S.tut<TUT.length)return;if(NOW()>nextRaid){nextRaid=NOW()+(7+Math.random()*5)*60000;S.inc=mkInc();toast(S.inc.name+' is attacking your village!');sfx('horn');save();panel()}}
const mkInc=()=>({name:NAMES[rnd(NAMES.length)],seed:rnd(1e9),L:Math.max(1,Math.min(MAXK,hallLvl()+rnd(2)-(rnd(2))))});
/* ---------- buttons ---------- */
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;au();const ds=t.dataset;if(t.closest('#panel')||t.closest('.zm')||t.closest('#modal'))sfx('click');
  if(ds.zoom){zoomAt(ds.zoom>0?1.25:.8,W/2,H/2);return}
  if(ds.hud){tab=ds.hud;sheet=1;sel=-1;place=null;moving=-1;sfx('click');panel();return}
  if(ds.tab){tab=ds.tab;sheet=1;sel=-1;place=null;panel();if(!ds.act)return}
  if(ds.place){place=place==ds.place?null:ds.place;sel=-1;if(place)sheet=0;panel();return}
  if(ds.spd){if(A){A.spd=+ds.spd;panel()}return}
  if(ds.ach){claimAch(ds.ach);panel();return}
  if(ds.rep){const r=S.reps[+ds.rep];if(r){$('#modal').hidden=true;makeRaid('replay',{rep:r});if(S.set.fast)A.spd=2;panel()}return}
  if(ds.dwatch){const l=S.log[+ds.dwatch];if(!l)return;$('#modal').hidden=true;if(l.rp){makeRaid('replay',{rep:l.rp});A.name=l.name}else makeRaid('def',{L:l.L,name:l.name,seed:l.seed,base:l.base,watch:1});if(S.set.fast)A.spd=2;panel();return}
  if(ds.ol){if(typeof onlineClick=='function')onlineClick(ds,t);return}
  if(ds.adw){watchAd(ds.adw);return}
  if(ds.train){const k=ds.train;if(used(S.army)+qHouse()+U[k].house>housing()){toast('Not enough room in your army camps');return}if(pay('grain',U[k].cost)){if(!S.q.length)S.qs=NOW();S.q.push({k});save();panel()}return}
  if(ds.brew){const k=ds.brew;if(spLocked(k)){toast('Upgrade your Spell factory first');return}if(nSpells(S.spells)+qSpells()>=spellCap()){toast('Spell slots are full');return}if(pay('grain',SP[k].cost)){if(!S.q.length)S.qs=NOW();S.q.push({k,sp:1});save();panel()}return}
  if(ds.unq){const i=+ds.unq,it=S.q[i];S.grain=Math.min(cap(),S.grain+(it.sp?SP:U)[it.k].cost);S.q.splice(i,1);if(i==0)S.qs=NOW();save();panel();return}
  if(ds.unit){A.sel=ds.unit;panel();return}
  if(ds.rinfo){labModal(ds.rinfo);return}
  if(ds.land){startLand(+ds.land);return}
  if(ds.hup){$('#modal').hidden=true;const k=ds.hup;if(freeB()<=0){toast('All builders are busy');sfx('no');return}if(lvOf(k)>=heroCap()){toast('Upgrade your Keep first');return}const c=hCost(k);if(pay(c[0],c[1])){const t=hTime(k);S.hup[k]={end:NOW()+t*1000,dur:t};sfx('build');save();panel()}return}
  if(ds.hfin){const k=ds.hfin,u=S.hup[k];if(!u)return;const g=gemCost((u.end-NOW())/1000);if(pay('gems',g)){u.end=NOW()-1;timers()}return}
  if(ds.res){$('#modal').hidden=true;const k=ds.res;if(S.rs){toast('The lab is already busy');return}const lb=labB();if(!lb||busy(lb)){toast('The lab is not ready');return}if(lvOf(k)>=labCap(k)){toast('Upgrade the lab first');return}const c=rCost(k);if(pay(c[0],c[1])){const t=rTime(k);S.rs={k,end:NOW()+t*1000,dur:t};sfx('build');save();panel()}return}
  if(ds.stage){const i=+ds.stage;if(!used(S.army)&&!nSpells(S.spells)&&!altar()){toast('Train some troops first');return}makeRaid('camp',{i,L:Math.min(MAXK,1+Math.floor(i*7/15)),seed:1000+i*77,v:i%4,extra:Math.floor(i/3)%2,loot:{gold:200+i*120,grain:200+i*120}});return}
  if(ds.rev){const l=S.log[+ds.rev];if(!used(S.army)&&!altar()){toast('Train some troops first');return}if(l.uid){if(NET.on)revengePlayer(+ds.rev);else toast('Revenge on real players works in the live version');return}makeRaid('rev',{li:+ds.rev,name:l.name,seed:l.seed,L:l.L,v:l.seed%4});return}
  if(ds.set){S.set[ds.set]=S.set[ds.set]?0:1;if(ds.set=='mus'&&musG)musG.gain.value=S.set.mus?.5:0;save();panel();muteBtn();return}
  switch(ds.act){
  case'match':if(!used(S.army)&&!altar()){toast('Train some troops first');return}makeRaid('match',{L:Math.max(1,hallLvl()-rnd(2)),v:rnd(4)});break;
  case'test':makeRaid('test',{L:hallLvl(),name:'Practice raiders'});break;
  case'watch':{const i=S.inc;S.inc=null;makeRaid('def',{L:i.L,name:i.name,seed:i.seed});break}
  case'skipinc':{const i=S.inc;S.inc=null;makeRaid('def',{L:i.L,name:i.name,seed:i.seed});skipDef();break}
  case'skipdef':skipDef();break;
  case'end':endRaid();break;
  case'ability':ability(ds.hero);break;
  case'rfin':{if(!S.rs)break;const g=gemCost((S.rs.end-NOW())/1000);if(pay('gems',g)){S.rs.end=NOW()-1;timers()}break}
  case'home':$('#modal').hidden=true;mode='home';A=null;sheet=0;fxp=[];flashes=[];if(S.tut>=TUT.length&&tab!='attack')tab='attack';panel();break;
  case'close':sel=-1;panel();break;
  case'shut':sheet=0;panel();break;
  case'cplace':place=null;panel();break;
  case'col':collect(S.bs[sel]);panel();break;
  case'enter':$('#modal').hidden=true;$('#modal').classList.remove('splash');$('#modal').style.backgroundImage='';setTimeout(popDaily,400);break;
  case'move':if(sel>=0&&DEF[S.bs[sel].t].obs)break;moving=sel;sel=-1;panel();break;
  case'cmove':moving=-1;panel();break;
  case'fin':{const b=S.bs[sel],g=gemCost((b.bt-NOW())/1000);if(pay('gems',g)){b.bt=NOW()-1;timers()}break}
  case'qfin':{const g=gemCost(qRem());if(pay('gems',g)){S.qs=NOW()-qRem()*1000-1000;timers()}break}
  case'upinfo':upModal(S.bs[sel]);break;
  case'mclose':$('#modal').hidden=true;break;
  case'up':{$('#modal').hidden=true;const b=S.bs[sel];if(!b||b.lvl>=maxLvl(b)||busy(b))return;const c=upCost(b),tt=upTime(b);if(tt&&freeB()<=0){toast('All builders are busy');sfx('no');return}if(pay(c[0],c[1])){if(tt){b.bt=NOW()+tt*1000;b.bd=tt;b.up=1;sfx('build')}else{b.lvl++;sfx('done');const s=DEF[b.t].s;burst(b.x+s/2,b.y+s/2,'#f2b632',16,.12,.5)}save();panel()}break}
  case'daily':claimDaily();if(!$('#modal').hidden&&$('#modal .daily'))$('#modal').hidden=true;panel();break;
  case'clear':startClear(S.bs[sel]);break;
  case'cloudload':$('#modal').hidden=true;applyCloud(cloudSync.c);break;
  case'cloudkeep':$('#modal').hidden=true;S.uid=FB.user&&FB.user.uid;cloudSave(true);toast('This village is now saved to your Google account');break;
  case'landfin':{const j=S.landJob;if(!j)break;const g=gemCost((j.end-NOW())/1000);if(pay('gems',g)){j.end=NOW()-1;$('#modal').hidden=true;timers()}break}
  case'rename':{const i=$('#nmin'),n=i&&i.value.trim();if(n){S.name=n.slice(0,20);save();pubSoon();toast('Name saved');panel()}break}
  case'fs':{const d=document;if(d.fullscreenElement)d.exitFullscreen&&d.exitFullscreen();else{const e=d.documentElement;(e.requestFullscreen||e.webkitRequestFullscreen||(()=>{})).call(e)}break}
  case'install':if(NET.dk&&NET.dk.install){NET.dkState=='installed'&&NET.dk.install.open?NET.dk.install.open():NET.dk.install.request()}break;
  case'skiptut':S.tut=TUT.length;save();panel();break;
  case'mute':S.set.snd=S.set.snd&&S.set.mus?0:1;S.set.mus=S.set.snd;if(musG)musG.gain.value=S.set.mus?.5:0;save();muteBtn();if(tab=='more')panel();break;
  case'reset':if(t.dataset.arm&&NOW()-t.dataset.arm<3000){localStorage.removeItem('stonehold2');const keepName=S.name;S=fresh();S.st={};S.ach={};S.reps=[];S.cc={};S.name=keepName;S.obsT=NOW()+6*3600e3;for(let i=0;i<12;i++)spawnObs();for(const k in U)S.army[k]=0;for(const k in SP)S.spells[k]=0;mode='home';A=null;sel=-1;place=null;moving=-1;tab='build';$('#modal').hidden=true;save();panel()}else{t.dataset.arm=NOW();t.textContent='Tap again to wipe your village'}break}});
function muteBtn(){$('#mute').innerHTML=S.set.snd||S.set.mus?SPK:SPX}
/* ---------- loop ---------- */
let lt=performance.now(),acc=0,acc2=0;
function frame(t){const dt=Math.min((t-lt)/1000,.05);lt=t;tm+=dt;
  if(mode=='home'){prodTick(dt);crewTick(dt);if((acc+=dt)>1){acc=0;timers();incoming();resHTML();save()}}else{if(A&&!A.over){A.acc+=dt*(A.spd||1);let n=0;while(A.acc>=STEP&&!A.over&&n++<400){stepRaid();A.acc-=STEP}}if((acc+=dt)>1){acc=0;timers()}}
  if((acc2+=dt)>.25){acc2=0;ptick()}weather(dt);fx(dt);musTick();draw();requestAnimationFrame(frame)}
{const away=(NOW()-(S.last||NOW()))/1000;prodTick(Math.min(away,8*3600));if(away>90&&S.tut>=TUT.length&&!S.inc&&Math.random()<.7)S.inc=mkInc()}
{const m=$('#modal');m.hidden=false;m.classList.add('splash');m.style.backgroundImage=`url(${IMGSRC.splash2||IMGSRC.splash})`;m.innerHTML=`<div class="sp"><h2>Stonehold</h2><p>Build. Train. Raid.</p><button class="big" data-act="enter">Enter your village</button></div>`}
if(isNative())document.documentElement.classList.add('native');
try{if('serviceWorker'in navigator&&location.protocol=='https:'&&!window.claude&&!isNative())navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
artReady.then(()=>{thumbs();timers();setTimeout(olInit,50);if(document.fullscreenEnabled||document.webkitFullscreenEnabled)$('#fsb').hidden=false;const ro=new ResizeObserver(resize);ro.observe($('#board'));resize();muteBtn();panel();requestAnimationFrame(frame)});
}
</script>
</body>
</html>
