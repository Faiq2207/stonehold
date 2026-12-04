/* ---------- v9: online play (live version only) ----------
   Shared store paths:
     villages/<uid>  each player's published village (only they write it)
     hits/<uid>      the one pending attack on player <uid>; the defender applies it and deletes it (v12: one at a time, then a shield)
     clans/<id>      clan name, colour, leader and member list
     chat/<id>       one clan chat message
     req/<uid>       a player's open request for troops
*/
const NET={on:false,uid:null,db:null,why:'',players:null,clans:null,clan:null,chat:[],reqs:[],busy:false,pubT:0,unsub:[]};
const CCAP=[5,10,15,20,25,30,35],CCOL=['#d8392b','#2f6fd6','#2a9d3a','#f2b632','#8a3fc9','#1fb5b0','#e0702a','#5d5750'];
const ccCap=()=>CCAP[hallLvl()-1];
const olErr=e=>{const c=e&&e.code;if(c=='invalid_argument'){NET.ro=true;return'Online play needs Contributor access to this page. Ask its owner to share it with you as a Contributor.'}if(c=='quota_exceeded')return'The online store is full right now.';if(c=='resource_exhausted')return'Too many requests, wait a moment and try again.';return'Could not reach the online store. Try again in a moment.'};
async function olInit(){try{if(!window.claude||!claude.use){if(typeof fbInit=='function')return fbInit();NET.why='offline';return}claude.use('desktop').then(async d=>{if(d&&d.install){NET.dk=d;try{NET.dkState=await d.install.state()}catch(e){}if(tab=='more'&&mode=='home')panel()}}).catch(()=>{});const db=await claude.use('db');if(!db){NET.why='Sign in to Claude to play online.';return}
  const user=await claude.use('user'),uid=user&&await user.id();if(!uid){NET.why='Sign in to Claude to play online.';return}
  NET.db=db;NET.uid=uid;NET.on=true;if(user.can){const w=await user.can('data.write');if(w===false)NET.ro=true}
  await pub();await pullHits();await loadClan();setInterval(()=>{pullHits();pollReq()},60000);if(mode=='home')panel()}catch(e){NET.why=olErr(e);NET.on=false}}
/* ---------- your village ---------- */
const packBase=()=>S.bs.filter(b=>!DEF[b.t].obs&&!(b.nw&&busy(b))).map(b=>[b.t,b.x,b.y,b.lvl]);
const unpackBase=(a,g)=>{const o=g==G?0:OFS;return(Array.isArray(a)?a:[]).filter(r=>Array.isArray(r)&&DEF[r[0]]).map(r=>({t:r[0],x:(+r[1]|0)+o,y:(+r[2]|0)+o,lvl:+r[3]|0}))};
/* a replay that came from another player is checked before it can run */
function sanRep(r){if(!r||typeof r!='object')return null;const n=(v,a,b)=>Math.max(a,Math.min(b,+v||0)),pickN=(o,keys,mx,mn)=>{const x={};if(o&&typeof o=='object')for(const k of keys)if(o[k]!=null)x[k]=Math.round(n(o[k],mn||0,mx));return x};
  const acts=(Array.isArray(r.acts)?r.acts:[]).slice(0,600).filter(a=>Array.isArray(a)&&typeof a[1]=='string'&&(a[1][0]=='!'?HS[a[1].slice(1)]:(U[a[1]]||SP[a[1]]||HS[a[1]]))).map(a=>a[1][0]=='!'?[n(a[0],0,1e6)|0,a[1]]:[n(a[0],0,1e6)|0,a[1],n(a[2],0,G),n(a[3],0,G)]);
  return{kind:'online',o:{name:String((r.o&&r.o.name)||'').slice(0,24)},seed:n(r.seed,1,1e9)|0,L:n(r.L,1,MAXK)|0,lv:pickN(r.lv,[...Object.keys(U),...Object.keys(SP),...Object.keys(HS)],40,1),army:pickN(r.army,Object.keys(U),300),spells:pickN(r.spells,Object.keys(SP),20),heroes:pickN(r.heroes,Object.keys(HS),40,1),acts:r.g==G?acts:acts.map(a=>a.length>2?[a[0],a[1],a[2]+OFS,a[3]+OFS]:a),base:unpackBase((r.base||[]).map(b=>b&&[b.t,b.x,b.y,b.lvl]),r.g),res:{st:n(r.res&&r.res.st,0,3)|0,pct:n(r.res&&r.res.pct,0,100)|0},t:n(r.t,0,9e15)}}
let lastPub='';
async function pub(){if(!NET.on||NET.ro)return;const body={g:G,name:S.name,keep:hallLvl(),tro:S.tro,gold:Math.floor(S.gold/100)*100,grain:Math.floor(S.grain/100)*100,bs:packBase(),clan:S.clan||'',sh:Math.max(0,Math.round(+S.sh||0))},js=JSON.stringify(body);if(js===lastPub&&NOW()-NET.pubT<6*3600e3)return;NET.pubT=NOW();try{await NET.db.doc('villages/'+NET.uid).set({...body,t:NOW()});lastPub=js;
  if(S.clan)await NET.db.doc('clans/'+S.clan).update({members:{[NET.uid]:{n:S.name,tro:S.tro,k:hallLvl(),t:NOW()}}}).catch(()=>{})}catch(e){NET.why=olErr(e)}}
let pubH=null;function pubSoon(){if(!NET.on)return;clearTimeout(pubH);pubH=setTimeout(pub,Math.max(2000,30000-(NOW()-NET.pubT)))}
/* ---------- attacking real players ---------- */
async function findPlayers(){if(!NET.on)return;NET.busy=true;panel();try{const k=hallLvl(),now=NOW(),seen={},list=[];
  const add=q=>{for(const d of q.docs){if(seen[d.id])continue;seen[d.id]=1;const v=Object.assign({uid:d.id},d.data());if(v.uid!=NET.uid&&now-v.t<30*864e5&&Array.isArray(v.bs)&&v.bs.length&&!((+v.sh||0)>now))list.push(v)}};
  /* v12: read a small trophy band near you (about 25 villages), not the 200 newest, to stay inside the free database plan */
  for(const w of[150,500]){const lo=Math.max(0,S.tro-w),hi=S.tro+w;add(await NET.db.collection('villages').where('tro','>=',lo).where('tro','<=',hi).limit(25).get());if(list.length>=5)break}
  if(list.length<3)add(await NET.db.collection('villages').orderBy('t','desc').limit(25).get());
  list.sort((a,b)=>Math.abs(a.keep-k)-Math.abs(b.keep-k)||Math.abs(a.tro-S.tro)-Math.abs(b.tro-S.tro));NET.players=list.slice(0,8);NET.pErr=''}catch(e){NET.pErr=olErr(e)}NET.busy=false;panel()}
const olLoot=v=>{const c=300+400*(v.keep||1);return{gold:Math.floor(Math.min(c*4,Math.max(c,(+v.gold||0)*.15))),grain:Math.floor(Math.min(c*4,Math.max(c,(+v.grain||0)*.15)))}};
async function attackPlayer(v,rev){if(!used(S.army)&&!altar()){toast('Train some troops first');return}
  if((+v.sh||0)>NOW()){toast((v.name||'That player')+' has a shield for '+fmt((v.sh-NOW())/1000));return}
  try{const h=await NET.db.doc('hits/'+v.uid).get();if(h.exists){toast((v.name||'That player')+' was just raided. Try someone else.');if(NET.players){NET.players=NET.players.filter(x=>x.uid!=v.uid);panel()}return}}catch(e){}
  if((+S.sh||0)>NOW()){S.sh=0;save();pubSoon();toast('Attacking removed your shield')}
  const o={uid:v.uid,name:String(v.name||'Chief').slice(0,24),base:unpackBase(v.bs,v.g),L:Math.max(1,Math.min(MAXK,v.keep|0||1)),v:0,loot:olLoot(v)};if(rev!=null){o.li=rev;makeRaid('rev',o)}else makeRaid('online',o)}
async function revengePlayer(i){const l=S.log[i];try{const d=await NET.db.doc('villages/'+l.uid).get();if(!d.exists){toast(l.name+' has left the game');return}attackPlayer(Object.assign({uid:l.uid},d.data()),i)}catch(e){toast(olErr(e))}}
async function onlineHit(A0,rp,g,st){stat('online');if(!NET.on||NET.ro)return;try{const r={...rp,o:{name:S.name}};await NET.db.doc('hits/'+A0.o.uid).set({to:A0.o.uid,from:NET.uid,name:S.name,stars:st,pct:rp.res.pct,gold:g.gold,grain:g.grain,t:NOW(),rp:r})}catch(e){toast(e&&e.code=='invalid_argument'?'Someone else raided this village first, so this raid did not count.':olErr(e))}pubSoon()}
async function pullHits(){if(!NET.on)return;try{const q=await NET.db.collection('hits').where('to','==',NET.uid).get();let n=0;
  for(const d of q.docs){const h=d.data();if(S.seenHits&&S.seenHits.includes(d.id+':'+(+h.t||0))){NET.db.doc('hits/'+d.id).delete().catch(()=>{});continue}const lg=Math.floor(Math.min(S.gold*.25,+h.gold||0)),lw=Math.floor(Math.min(S.grain*.25,+h.grain||0)),st=Math.max(0,Math.min(3,h.stars|0));
    S.gold-=lg;S.grain-=lw;const dt=st?-st*6:6;S.tro=Math.max(0,S.tro+dt);if(!st)stat('defw');
    const rp=sanRep(h.rp);if(rp)rp.name=String(h.name||'A player').slice(0,24);
    S.log.unshift({name:String(h.name||'A player').slice(0,24),uid:String(h.from||''),seed:0,L:hallLvl(),stars:st,lg,lw,t:+h.t||NOW(),rev:0,rp});n++;
    S.seenHits=(S.seenHits||[]).concat(d.id+':'+(+h.t||0)).slice(-40);if(st||(+h.pct||0)>=40)S.sh=Math.max(+S.sh||0,NOW()+(st>=2?12:8)*3600e3);NET.db.doc('hits/'+d.id).delete().catch(()=>{})}
  if(n){S.log=S.log.slice(0,8);save();toast(n==1?S.log[0].name+' raided your village!':n+' players raided your village!');sfx('horn');if(mode=='home')panel();lastPub='';pub()}}catch(e){}}
function onlineAtkHTML(){if(!NET.on&&NET.why=='signin')return`<div class="lbl">Real players<small>Raid villages other people built</small></div><button class="big sm gsi" data-ol="signin">${GLOGO} Sign in with Google to raid real players</button>`;if(!NET.on)return NET.why&&NET.why!='offline'?`<div class="lbl">Real players</div><p style="color:var(--mute);margin:2px 0 6px">${esc(NET.why)}</p>`:'';
  let h=`<div class="lbl">Real players<small>Raid villages other people built</small></div>`;
  if((+S.sh||0)>NOW())h+=`<p style="color:var(--mute);margin:2px 0 8px">🛡 Your shield: ${fmt((S.sh-NOW())/1000)} left. Attacking a real player removes it.</p>`;
  if(NET.pErr)h+=`<p style="color:var(--mute)">${esc(NET.pErr)}</p>`;
  if(!NET.players)return h+`<button class="big sm" data-ol="find" ${NET.busy?'disabled':''}>${NET.busy?'Looking…':'Find real players'}</button>`;
  if(!NET.players.length)return h+`<p style="color:var(--mute)">No other players yet. Share this page with friends (as Contributors) to raid each other.</p><button class="big sm" data-ol="find">Look again</button>`;
  return h+`<ul class="log">${NET.players.map((v,i)=>`<li><p><b>${esc(v.name)}</b> · Keep ${v.keep|0} · ${IT} ${v.tro|0}<br><small>Loot up to ${IG} ${olLoot(v).gold} ${IW} ${olLoot(v).grain}</small></p><button data-ol="atk" data-i="${i}">Attack</button></li>`).join('')}</ul><button class="big sm" data-ol="find">Refresh list</button>`}
/* ---------- clans ---------- */
function subClan(){NET.unsub.forEach(f=>f());NET.unsub=[];if(!S.clan)return;const id=S.clan;
  NET.unsub.push(NET.db.doc('clans/'+id).onSnapshot(d=>{if(!d.exists){if(!d.metadata.fromCache){S.clan='';NET.clan=null;save();subClan();rePanel()}return}NET.clan=Object.assign({id},d.data());rePanel()},()=>{}));
  NET.unsub.push(NET.db.collection('clans/'+id+'/chat').orderBy('t','desc').limit(40).onSnapshot(q=>{NET.chat=q.docs.map(d=>d.data()).reverse();rePanel()},()=>{}));
  NET.unsub.push(NET.db.collection('clans/'+id+'/req').onSnapshot(q=>{NET.reqs=q.docs.map(d=>Object.assign({uid:d.id},d.data()));pollReq(true);rePanel()},()=>{}))}
function rePanel(){if(mode=='home'&&tab=='clan'&&sel<0)panel();else if(mode=='home')$('.tabs')&&($('.tabs').outerHTML=tabsHTML())}
async function loadClan(){if(S.clan)subClan()}
async function listClans(){NET.busy=true;panel();try{const q=await NET.db.collection('clans').limit(100).get();NET.clans=q.docs.map(d=>Object.assign({id:d.id},d.data())).map(c=>{const m=c.members&&typeof c.members=='object'?c.members:{};c.n=Object.keys(m).length;c.score=Object.values(m).reduce((a,x)=>a+(+x.tro||0),0);return c}).filter(c=>c.n>0).sort((a,b)=>b.score-a.score);NET.cErr=''}catch(e){NET.cErr=olErr(e)}NET.busy=false;panel()}
async function makeClan(){const nm=($('#clanname')||{}).value;if(!nm||!nm.trim()){toast('Give your clan a name');return}if(S.gold<1000){toast('A clan costs 1000 gold');sfx('no');return}
  NET.busy=true;panel();try{const ref=NET.db.collection('clans').doc();await ref.set({name:nm.trim().slice(0,24),col:rnd(CCOL.length),leader:NET.uid,members:{[NET.uid]:{n:S.name,tro:S.tro,k:hallLvl(),t:NOW()}},t:NOW()});S.gold-=1000;S.clan=ref.id;save();subClan();pub();toast('Clan created!');sfx('win')}catch(e){toast(olErr(e))}NET.busy=false;panel()}
async function joinClan(id){NET.busy=true;panel();try{const r=NET.db.doc('clans/'+id),d=await r.get();if(!d.exists){toast('That clan is gone');listClans();return}const m=d.data().members||{};if(Object.keys(m).length>=30){toast('That clan is full');NET.busy=false;panel();return}
  await r.update({members:{[NET.uid]:{n:S.name,tro:S.tro,k:hallLvl(),t:NOW()}}});S.clan=id;save();subClan();pub();postChat('joined the clan',1);toast('Welcome to the clan!');sfx('win')}catch(e){toast(olErr(e))}NET.busy=false;panel()}
async function leaveClan(){const id=S.clan;if(!id)return;NET.busy=true;panel();try{await postChat('left the clan',1);const r=NET.db.doc('clans/'+id),d=await r.get();if(d.exists){const c=d.data(),m={...(c.members||{})};delete m[NET.uid];const ks=Object.keys(m);if(!ks.length)await r.delete();else await r.set({...c,members:m,leader:c.leader==NET.uid?ks.sort((a,b)=>(m[b].tro||0)-(m[a].tro||0))[0]:c.leader})}
  NET.db.doc('clans/'+id+'/req/'+NET.uid).delete().catch(()=>{})}catch(e){toast(olErr(e))}S.clan='';NET.clan=null;NET.chat=[];NET.reqs=[];subClan();save();pub();NET.busy=false;panel()}
async function postChat(text,sys){text=String(text||'').trim().slice(0,200);if(!text||!S.clan)return;try{await NET.db.collection('clans/'+S.clan+'/chat').add({clan:S.clan,uid:NET.uid,n:S.name,text,sys:sys?1:0,t:NOW()});
  if(Math.random()<.15){const q=await NET.db.collection('clans/'+S.clan+'/chat').where('uid','==',NET.uid).get();for(const d of q.docs)if(NOW()-(+d.data().t||0)>3*864e5)await NET.db.doc('clans/'+S.clan+'/chat/'+d.id).delete().catch(()=>{})}}catch(e){toast(olErr(e))}}
async function askTroops(){if(!S.clan)return;const mine=NET.reqs.find(r=>r.uid==NET.uid);if(mine&&NOW()-mine.t<5*60000){toast('You can ask again in '+fmt((mine.t+5*60000-NOW())/1000));return}
  if(nSpells(S.cc)>=ccCap()){toast('Your reinforcements are already full');return}
  try{await NET.db.doc('clans/'+S.clan+'/req/'+NET.uid).set({clan:S.clan,n:S.name,cap:ccCap()-nSpells(S.cc),got:{},fill:0,t:NOW()});S.ccSeen={};save();toast('Request sent to your clan');postChat('asked for troops',1)}catch(e){toast(olErr(e))}}
async function donate(rid,k){const me=NET.uid;if(rid==me)return;if(!(S.army[k]>0)){toast('You have no '+U[k].n);return}try{const r=NET.db.doc('clans/'+S.clan+'/req/'+rid),d=await r.get();if(!d.exists){toast('That request is done');return}const q=d.data();
  if((q.fill|0)+U[k].house>(q.cap|0)){toast('Not enough room left in that request');return}const got={...(q.got||{})};got[k]=(got[k]|0)+1;
  await r.update({got,fill:(q.fill|0)+U[k].house});S.army[k]--;stat('donate');save();sfx('pop');toast('Donated a '+U[k].n)}catch(e){toast(olErr(e))}panel()}
/* collect troops your clanmates donated to you */
function pollReq(local){if(!NET.on||!S.clan)return;const mine=NET.reqs.find(r=>r.uid==NET.uid);if(!mine)return;const got=mine.got||{},seen=S.ccSeen||{};let n=0;
  for(const k in got){if(!U[k])continue;const add=(got[k]|0)-(seen[k]|0);if(add>0){S.cc[k]=(S.cc[k]||0)+add;seen[k]=got[k]|0;n+=add}}S.ccSeen=seen;
  if(n){save();toast(`Your clan sent you ${n} troop${n>1?'s':''}!`);sfx('done')}if((mine.fill|0)>=(mine.cap|0)&&mine.cap>0){NET.db.doc('clans/'+S.clan+'/req/'+NET.uid).delete().catch(()=>{})}}
function clanDot(){if(!NET.on||!S.clan)return 0;return NET.reqs.filter(r=>r.uid!=NET.uid&&(r.fill|0)<(r.cap|0)).length}
function clanHTML(){if(!NET.on&&NET.why=='signin')return`<div class="lbl">Clans</div><div class="note"><p>Sign in with Google to create or join a clan, chat and share troops.</p><button data-ol="signin">Sign in with Google</button></div>`;if(!NET.on){return`<div class="lbl">Clans</div><div class="note"><p>${NET.why=='offline'||!NET.why?'Clans, chat and raids on real players work in the live version of Stonehold on Claude. This copy is playing offline.':esc(NET.why)}</p></div>`}
  if(!S.clan||!NET.clan){if(S.clan&&!NET.clan)return`<p style="color:var(--mute)">Loading your clan…</p>`;
    if(!NET.clans&&!NET.busy)setTimeout(listClans,0);
    return`<div class="lbl">Start a clan<small>1000 gold</small></div><div class="chatf"><input id="clanname" maxlength="24" placeholder="Clan name" autocomplete="off"><button class="grn" data-ol="mk" ${NET.busy?'disabled':''}>Create</button></div>
    <div class="lbl">Join a clan<small>${NET.clans?NET.clans.length+' clans':''}</small></div>${NET.cErr?`<p style="color:var(--mute)">${esc(NET.cErr)}</p>`:''}
    ${NET.clans?NET.clans.length?`<ul class="log">${NET.clans.map((c,i)=>`<li><p><span class="cb" style="background:${CCOL[c.col|0]||CCOL[0]}"></span><b>${esc(c.name)}</b> · ${c.n} of 30 members<br><small>${IT} ${c.score} total trophies · #${i+1}</small></p><button data-ol="join" data-id="${esc(c.id)}" ${c.n>=30?'disabled':''}>Join</button></li>`).join('')}</ul>`:'<p style="color:var(--mute)">No clans yet. Start the first one!</p>':'<p style="color:var(--mute)">Loading clans…</p>'}
    <button class="big sm" data-ol="clans">Refresh</button>`}
  const c=NET.clan,m=c.members||{},ids=Object.keys(m).sort((a,b)=>(m[b].tro||0)-(m[a].tro||0)),score=ids.reduce((a,k)=>a+(+m[k].tro||0),0),mine=NET.reqs.find(r=>r.uid==NET.uid),open=NET.reqs.filter(r=>r.uid!=NET.uid&&(r.fill|0)<(r.cap|0)),have=Object.keys(U).filter(k=>S.army[k]>0);
  return`<div class="lbl"><span><span class="cb" style="background:${CCOL[c.col|0]||CCOL[0]}"></span>${esc(c.name)}</span><small>${ids.length} members · ${IT} ${score}</small></div>
  <div class="lbl" style="font-size:16px">Reinforcements<small>${nSpells(S.cc)} of ${ccCap()} space</small></div>
  <button class="big sm" data-ol="ask">${mine?`Asked · ${mine.fill|0} of ${mine.cap|0} filled`:'Ask clan for troops'}</button>
  ${open.length?`<div class="lbl" style="font-size:16px">Requests from clanmates</div>${open.map(r=>`<div class="req"><p><b>${esc(r.n)}</b> wants troops · ${r.fill|0} of ${r.cap|0}</p><div class="row">${have.length?have.map(k=>`<button class="tile" data-ol="don" data-id="${esc(r.uid)}" data-k="${k}" ${(r.fill|0)+U[k].house>(r.cap|0)?'disabled':''}><span class="cnt">${S.army[k]}</span><img src="${THU[k]}" alt=""><b>${U[k].n}</b><small>${U[k].house} space</small></button>`).join(''):'<small>Train troops to donate them.</small>'}</div></div>`).join('')}`:''}
  <div class="lbl" style="font-size:16px">Chat</div><div class="chat" id="chatbox">${NET.chat.filter(x=>!(S.blocked||[]).includes(x.uid)).length?NET.chat.filter(x=>!(S.blocked||[]).includes(x.uid)).map(x=>x.sys?`<p class="sys">${esc(x.n)} ${esc(x.text)}</p>`:`<p><b>${esc(x.n)}</b> ${esc(clean(x.text))}${x.uid!=NET.uid?` <button class="rep" data-ol="report" data-id="${esc(x.uid)}" data-tx="${esc(String(x.text).slice(0,200))}" aria-label="Report or block">⚑</button>`:''}</p>`).join(''):'<p class="sys">No messages yet. Say hi!</p>'}</div>
  <div class="chatf"><input id="chatin" maxlength="200" placeholder="Message your clan" autocomplete="off"><button class="grn" data-ol="send">Send</button></div>
  <div class="lbl" style="font-size:16px">Members</div><ul class="log">${ids.map((k,i)=>`<li><p><b>${i+1}. ${esc(m[k].n)}</b>${k==c.leader?' · leader':''}${k==NET.uid?' · you':''}<br><small>Keep ${m[k].k|0} · ${IT} ${m[k].tro|0}</small></p></li>`).join('')}</ul>
  <button class="big sm red" data-ol="leave" ${NET.busy?'disabled':''}>Leave clan</button>`}
function onlineClick(ds){const a=ds.ol;
  if(a=='find')findPlayers();else if(a=='atk'){const v=NET.players&&NET.players[+ds.i];if(v)attackPlayer(v)}
  else if(a=='clans')listClans();else if(a=='mk')makeClan();else if(a=='join')joinClan(ds.id);else if(a=='leave'){const b=document.querySelector('[data-ol=leave]');if(b&&b.dataset.arm&&NOW()-b.dataset.arm<3000)leaveClan();else if(b){b.dataset.arm=NOW();b.textContent='Tap again to leave'}}
  else if(a=='send'){const i=$('#chatin');if(i&&i.value.trim()){postChat(i.value);i.value=''}}else if(a=='ask')askTroops();else if(a=='don')donate(ds.id,ds.k);else if(a=='report')reportUser(ds.id,ds.tx);else if(a=='signin'&&typeof fbSignIn=='function')fbSignIn();else if(a=='signout'&&typeof fbSignOut=='function')fbSignOut();else if(a=='delacct'&&typeof fbDelete=='function')fbDelete(ds)}
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target&&e.target.id=='chatin'){e.preventDefault();onlineClick({ol:'send'})}if(e.key=='Enter'&&e.target&&e.target.id=='clanname'){e.preventDefault();onlineClick({ol:'mk'})}if(e.key=='Enter'&&e.target&&e.target.id=='nmin'){e.preventDefault();document.querySelector('[data-act=rename]').click()}});

/* chat safety: a light word filter, report and block (required for games with chat) */
const BADW=['fuck','shit','bitch','cunt','nigger','nigga','faggot','retard','whore','slut','dick','pussy','bastard','asshole','rape'];
function clean(t){t=String(t||'');for(const w of BADW)t=t.replace(new RegExp(w,'gi'),m=>m[0]+'*'.repeat(m.length-1));return t}
async function reportUser(uid,text){if(!uid)return;S.blocked=(S.blocked||[]).concat(uid).slice(-200);save();toast('Player blocked and reported. Thanks!');panel();
  try{if(NET.on)await NET.db.collection('reports').add({by:NET.uid,who:uid,text:String(text||'').slice(0,200),clan:S.clan||'',t:NOW()})}catch(e){}}
