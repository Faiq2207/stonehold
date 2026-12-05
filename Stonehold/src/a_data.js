const G=24,G0=18,OFS=3,NOW=()=>Date.now(),MRND=Math.random.bind(Math),STEP=1/60;
const IG='<svg class="ic" viewBox="0 0 20 20"><defs><radialGradient id="gG" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff7c2"/><stop offset=".45" stop-color="#f5c21b"/><stop offset="1" stop-color="#a8700a"/></radialGradient></defs><circle cx="10" cy="10" r="8.4" fill="url(#gG)" stroke="#6b4206" stroke-width="1.5"/><circle cx="10" cy="10" r="5.6" fill="none" stroke="#b9800c" stroke-width="1.3"/><path d="M10 6.2l1.2 2.5 2.7.3-2 1.8.6 2.7L10 12.1l-2.5 1.4.6-2.7-2-1.8 2.7-.3z" fill="#fff0a8" stroke="#a8700a" stroke-width=".6"/><ellipse cx="6.6" cy="5.8" rx="2" ry="1.1" fill="#fff" opacity=".7" transform="rotate(-35 6.6 5.8)"/></svg>';
const IW='<svg class="ic" viewBox="0 0 20 20"><path d="M8 2h4v4.2c3 1.1 5 3.6 5 6.6 0 3.7-3.1 5.7-7 5.7s-7-2-7-5.7c0-3 2-5.5 5-6.6z" fill="#9b4ff0" stroke="#3a1468" stroke-width="1.6" stroke-linejoin="round"/><path d="M4.6 12.4c1.8-1 3.6 1 5.4 0s3.6-1 5.4 0c0 2.6-2.4 4.4-5.4 4.4s-5.4-1.8-5.4-4.4z" fill="#d78cff"/><rect x="7.2" y="1" width="5.6" height="2.4" rx="1" fill="#c98f4a" stroke="#3a1468" stroke-width="1.2"/><circle cx="7.4" cy="10.4" r="1.3" fill="#f3e2ff"/></svg>';
const IE='<svg class="ic" viewBox="0 0 20 20"><defs><linearGradient id="gE" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b8ffd9"/><stop offset=".5" stop-color="#2fcf7f"/><stop offset="1" stop-color="#0b6b3a"/></linearGradient></defs><path d="M10 1.5l7.2 5.6L10 18.5 2.8 7.1z" fill="url(#gE)" stroke="#07452a" stroke-width="1.4" stroke-linejoin="round"/><path d="M2.8 7.1h14.4M10 1.5L7 7.1l3 11.4 3-11.4z" fill="none" stroke="#0a5a35" stroke-width=".9" opacity=".8"/><path d="M5.6 5.6l2.2-2" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><circle cx="14.6" cy="4.2" r=".9" fill="#fff"/></svg>';
const IA='<svg class="ic" viewBox="0 0 20 20"><path d="M10 1.5l7.5 3v5.5c0 4.4-3.2 7.4-7.5 8.5-4.3-1.1-7.5-4.1-7.5-8.5V4.5z" fill="#3b78d8" stroke="#142c57" stroke-width="1.6"/><path d="M10 4v12" stroke="#cfe0ff" stroke-width="1.6"/></svg>';
const IH='<svg class="ic" viewBox="0 0 20 20"><path d="M4 17l7-7" stroke="#6b4423" stroke-width="3" stroke-linecap="round"/><path d="M8.5 3.5l6 1 2 4-3 1.5-2.5-2-2 1.5-2-2z" fill="#c9ced6" stroke="#2b2d33" stroke-width="1.3" stroke-linejoin="round"/></svg>';
const IT='<svg class="ic" viewBox="0 0 20 20"><path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8 4.8 17.6l1-5.8L1.5 7.7l5.9-.8z" fill="#f2b632" stroke="#7a5008" stroke-width="1.3"/></svg>';
const ICLK='<svg class="ic" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="#fff" stroke="#2b1a10" stroke-width="2"/><path d="M10 5v5l3 2" stroke="#2b1a10" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const SPK='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3z" fill="#2b1a10"/><path d="M16 8c1.5 1.2 1.5 6.8 0 8M19 5c3 2.5 3 11.5 0 14" stroke="#2b1a10" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const SPX='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3z" fill="#2b1a10"/><path d="M16 9l6 6M22 9l-6 6" stroke="#2b1a10" stroke-width="2.4" stroke-linecap="round"/></svg>';
const RI={gold:IG,grain:IW,gems:IE},RN={gold:'gold',grain:'potion',gems:'gems'};
const DEF={
  hall:{n:'Keep',s:3,hp:2000,top:2.7},
  hut:{n:"Builder's hut",s:2,hp:300,cost:['gold',800],bt:0,top:1.3,cat:'eco',max:1},
  mine:{n:'Gold mine',s:2,hp:450,cost:['grain',150],bt:10,prod:'gold',rate:.9,top:1.6,cat:'eco'},
  farm:{n:'Potion well',s:2,hp:450,cost:['gold',150],bt:10,prod:'grain',rate:.9,top:1.7,cat:'eco'},
  vault:{n:'Vault',s:2,hp:750,cost:['grain',300],bt:20,top:1.25,cat:'eco'},
  camp:{n:'Barracks',s:2,hp:550,cost:['gold',250],bt:20,top:1.45,cat:'army'},
  acamp:{n:'Army camp',s:3,hp:500,cost:['grain',200],bt:25,top:1.2,cat:'army'},
  altar:{n:'Hero altar',s:2,hp:600,cost:['grain',900],bt:30,top:1.1,cat:'army',max:1},
  lab:{n:'Laboratory',s:2,hp:650,cost:['gold',500],bt:30,top:1.75,cat:'army'},
  spf:{n:'Spell factory',s:2,hp:600,cost:['gold',600],bt:30,top:1.6,cat:'army'},
  bolt:{n:'Archer tower',s:2,hp:550,cost:['gold',350],bt:25,def:1,air:1,gr:1,range:5,dmg:13,cd:.7,top:1.55,mz:1.3,cat:'def'},
  cannon:{n:'Cannon',s:2,hp:700,cost:['gold',300],bt:20,def:1,gr:1,range:3.6,dmg:40,cd:1.4,splash:.6,top:.95,mz:.62,cat:'def'},
  mortar:{n:'Mortar',s:2,hp:650,cost:['gold',800],bt:40,def:1,gr:1,range:7,min:2,dmg:30,cd:4,splash:1.2,top:1.15,mz:1,cat:'def'},
  airdef:{n:'Sky guard',s:2,hp:800,cost:['gold',1000],bt:45,def:1,air:1,range:6,dmg:85,cd:1,top:1.3,mz:1,cat:'def'},
  wall:{n:'Wall',s:1,hp:480,cost:['gold',20],bt:0,top:.8,cat:'def',g:2},
  bomb:{n:'Bomb trap',s:1,hp:1,cost:['gold',200],bt:0,trap:1,dmg:80,rad:1.1,top:.4,cat:'trap'},
  spring:{n:'Spring trap',s:1,hp:1,cost:['gold',300],bt:0,trap:1,top:.4,cat:'trap',max:1},
  oak:{n:'Old oak',s:2,obs:1,clr:['grain',400],ct:20,gem:[2,6],top:1.6,cat:'obs'},
  pine:{n:'Pine tree',s:1,obs:1,clr:['grain',150],ct:10,gem:[0,3],top:1.4,cat:'obs'},
  bush:{n:'Berry bush',s:1,obs:1,clr:['grain',80],ct:5,gem:[0,2],top:.5,cat:'obs'},
  rock:{n:'Big boulder',s:2,obs:1,clr:['gold',400],ct:20,gem:[2,6],top:.9,cat:'obs'},
  stone:{n:'Mossy stone',s:1,obs:1,clr:['gold',150],ct:10,gem:[0,3],top:.5,cat:'obs'}
};
const OBS=Object.keys(DEF).filter(t=>DEF[t].obs);
const MAXK=7;
/* how many of each building per Keep level (1-7) */
const LIM={hall:[1,1,1,1,1,1,1],hut:[2,3,4,5,5,6,6],mine:[2,3,4,5,6,6,7],farm:[2,3,4,5,6,6,7],vault:[1,2,2,3,3,4,4],camp:[1,1,1,2,2,2,2],acamp:[1,1,2,2,3,3,4],altar:[1,1,1,1,1,1,1],lab:[1,1,1,1,1,1,1],spf:[1,1,1,1,1,1,1],bolt:[1,2,3,4,5,5,6],cannon:[1,2,3,3,4,5,5],mortar:[0,1,2,2,3,3,4],airdef:[0,1,1,2,2,3,3],wall:[20,40,60,80,100,125,150],bomb:[2,4,6,7,8,9,10],spring:[0,2,3,4,4,5,5]};
/* highest level each building can reach at each Keep level, like Clash of Clans */
const MAXB={hut:[1,1,1,1,1,1,1],altar:[1,1,1,1,1,1,1],spring:[1,1,1,1,1,1,1],mine:[2,4,6,8,10,11,12],farm:[2,4,6,8,10,11,12],vault:[1,3,5,7,8,9,10],camp:[2,3,4,5,6,7,8],acamp:[1,2,3,4,5,6,7],lab:[1,2,3,4,5,6,7],spf:[1,2,3,4,5,5,5],bolt:[2,3,4,6,7,8,9],cannon:[2,3,4,5,7,8,9],mortar:[0,1,2,3,4,5,6],airdef:[0,1,2,3,4,5,6],wall:[2,3,4,5,6,7,8],bomb:[1,2,3,3,4,5,6]};
const HALLC=[1000,2500,6000,12000,25000,50000],HALLT=[60,180,600,1800,3600,7200],HALLCAP=[1500,2500,5000,10000,20000,35000,50000];
const VCAP=[1500,3000,5000,8000,12000,17000,23000,30000,38000,47000],ACAP=[20,30,35,40,45,50,55];
const HMAX=[5,10,15,20,25,30,35],TMAX=8,SMAX=6;
const absMax=t=>t=='hall'?MAXK:MAXB[t]?MAXB[t][MAXK-1]:1;
const tier=(t,l)=>{const m=absMax(t);return m<=1?1:Math.max(1,Math.min(5,Math.ceil(l*5/m)))};
const nice=n=>n<100?Math.round(n):n<1000?Math.round(n/10)*10:n<10000?Math.round(n/50)*50:Math.round(n/500)*500;
const prodRate=b=>DEF[b.t].rate*b.lvl*(1+.1*(b.lvl-1));
const prodCap=b=>nice(Math.max(300,prodRate(b)*3600));
const U={
  knight:{n:'Stonefist',cost:30,hp:160,dmg:16,cd:.9,range:.6,spd:1.15,house:1,tt:3,cl:1,col:'#d8392b',d:'Melee. Every 3rd punch stuns nearby defenses',ab:'Rock Slam'},
  archer:{n:'Sparkshot',cost:45,hp:55,dmg:12,cd:1,range:3.2,spd:1.6,house:1,tt:4,cl:1,col:'#1fb5b0',d:'Ranged. Bolts chain to a 2nd target',ab:'Chain Bolt'},
  sapper:{n:'Sapper',cost:60,hp:45,dmg:40,wm:14,cd:1,range:.45,spd:2.1,house:2,tt:5,cl:2,col:'#d98a2b',pref:'wall',boom:1.2,d:'Blows open walls'},
  brute:{n:'Boulderback',cost:180,hp:900,dmg:18,cd:1.4,range:.7,spd:.65,house:5,tt:10,cl:3,col:'#3b78d8',pref:'def',d:'Tank. Blocks half the damage when hurt',ab:'Rune Ward'},
  healer:{n:'Healer',cost:220,hp:420,heal:40,cd:1,range:2,spd:1.1,house:8,tt:14,cl:5,col:'#f4f1e6',air:1,d:'Flies, heals troops'},
  drake:{n:'Stormtalon',cost:420,hp:700,dmg:110,cd:2,range:1.2,spd:1.3,house:12,tt:18,cl:6,col:'#e8892a',air:1,splash:.9,pref:'res',d:'Flying bomber. First bomb on resources hits 3×',ab:'Siege Dive'},
  pilfer:{n:'Pilfer',cost:40,hp:70,dmg:20,cd:.8,range:.5,spd:2.3,house:1,tt:4,cl:2,col:'#7cbf3a',pref:'res',resx:2.5,d:'Sneaky goblin. Runs for loot, 2.5× damage to mines, wells and vaults'},
  gobshot:{n:'Gobshot',cost:70,hp:80,dmg:22,cd:1.1,range:3.6,spd:1.5,house:2,tt:6,cl:3,col:'#a83a2a',shot:'arrow',d:'Goblin archer. Long range arrows'},
  iron:{n:'Ironguard',cost:160,hp:1000,dmg:24,cd:1.2,range:.6,spd:.85,house:4,tt:10,cl:4,col:'#b8bcc4',armor:.3,d:'Plate-armored knight. Takes 30% less damage'},
  foxrider:{n:'Foxrider',cost:200,hp:420,dmg:48,cd:.9,range:.6,spd:2.4,house:4,tt:10,cl:4,col:'#d8742a',pref:'def',hop:1,d:'Fast raider. Leaps over walls to hit defenses'},
  warden:{n:'Bladewarden',cost:260,hp:820,dmg:62,cd:1.1,range:.7,spd:1.05,house:6,tt:14,cl:5,col:'#d8d0b8',cleave:1.2,d:'Paladin. Sword sweeps hit every building nearby'},
  dusk:{n:'Duskwing',cost:300,hp:420,dmg:38,cd:1,range:3,spd:1.6,house:6,tt:14,cl:6,col:'#9a5cf0',air:1,shot:'orb',oc:'#c08cff',d:'Winged sorceress. Flies and casts shadow bolts'},
  stag:{n:'Grovestag',cost:340,hp:900,dmg:30,cd:1.2,range:.7,spd:1.3,house:7,tt:16,cl:7,col:'#a8c66a',aura:22,d:'Forest spirit. Heals every troop around it'},
  void:{n:'Voidhound',cost:420,hp:1300,dmg:70,cd:1,range:.7,spd:1.5,house:8,tt:18,cl:7,col:'#3a7bff',pref:'def',leech:.35,d:'Crystal beast. Hunts defenses and drains life from them'},
  wyrm:{n:'Frost Wyrm',cost:700,hp:1500,dmg:90,cd:1.6,range:1.5,spd:1.2,house:15,tt:24,cl:8,col:'#9fdcff',air:1,shot:'orb',oc:'#bff0ff',splash:.9,freeze:1.4,d:'Ice dragon. Frost breath freezes defenses'},
  jade:{n:'Jade Dragon',cost:1000,hp:2600,dmg:150,cd:1.8,range:1.6,spd:1.1,house:20,tt:30,cl:8,col:'#2f9e5a',air:1,shot:'orb',oc:'#ffb02a',splash:1.1,d:'Ancient dragon. Fire breath scorches everything nearby'}
};
const HS={
  hero:{n:'Ember Chief',hp:1400,dmg:50,cd:1,range:.7,spd:1.1,col:'#f2b632',kl:1,ab:'Magma Quake',d:'A lava pool that burns buildings for 5s (defenses most) and heals him by 30%'},
  bear:{n:'Frostmaw',hp:2600,dmg:72,cd:1.2,range:.8,spd:.95,col:'#cfe8ff',kl:2,ab:'Glacier Roar',d:'Freezes every defense near him and sends him into a rage'},
  fox:{n:'Ninefang',hp:1350,dmg:46,cd:.75,range:3,spd:1.5,col:'#e0303a',kl:3,shot:'orb',oc:'#ff4a3a',ab:'Foxfire',d:'Nine fox-fire spirits fly out and strike the nine closest buildings'},
  wraith:{n:'Hollow King',hp:1900,dmg:58,cd:1,range:2.6,spd:1,col:'#8a7a66',kl:4,shot:'orb',oc:'#9dffb0',ab:'Soul Harvest',d:'A field of souls that drains buildings and heals your troops'},
  phoenix:{n:'Ashwing',hp:1700,dmg:95,cd:1.3,range:1.6,spd:1.5,col:'#ff7a2a',kl:5,air:1,shot:'orb',oc:'#ffb02a',splash:.8,ab:'Sunfire',d:'A fire nova around her. She also rises once from her ashes'}
};
const HERO=HS.hero;
const isAir=u=>!!(U[u.t]||HS[u.t]||{}).air;
const lvOf=k=>(S.lv&&S.lv[k])||1;
const mulL=l=>1+.2*(l-1);
const hF=l=>1+.06*(l-1);
function scaled(k,l){const b=U[k]||HS[k],o={...b};o.hp=Math.round(b.hp*(HS[k]?1+.07*(l-1):mulL(l)));if(b.dmg)o.dmg=b.dmg*(HS[k]?hF(l):mulL(l));if(b.heal)o.heal=b.heal*mulL(l);if(b.aura)o.aura=b.aura*mulL(l);if(HS[k])o.house=0;o.lvl=l;return o}
const SP={
  zap:{n:'Lightning',cost:150,tt:6,col:'#8fd0ff',fl:1,d:'Strikes buildings'},
  heal:{n:'Heal',cost:150,tt:6,col:'#7be07b',fl:1,d:'Heals troops in a ring'},
  rage:{n:'Rage',cost:200,tt:8,col:'#c25cf2',fl:2,d:'Troops move and hit harder'},
  frz:{n:'Freeze',cost:250,tt:9,col:'#9fe8ff',fl:3,d:'Freezes defenses in a ring'},
  quake:{n:'Earthquake',cost:300,tt:10,col:'#c89a5a',fl:4,d:'Shakes buildings, wrecks walls'}
};
const spfB=()=>S.bs.find(b=>b.t=='spf'&&!(b.nw&&busy(b)));
const spfLvl=()=>{const f=spfB();return f?f.lvl:0};
const spLocked=k=>SP[k].fl>spfLvl();
const LG=[[0,'Unranked','#9a948a'],[100,'Bronze','#c07a3a'],[300,'Silver','#b9c6cf'],[600,'Gold','#f2b632'],[1000,'Crystal','#8a6cf0'],[1600,'Champion','#e0483a']];
const STG=['Mudfoot Camp','Thorn Hollow','Pebble Ford','Crow Hill','Bramble Gate','Rust Mill','Old Quarry','Fogmarsh','Iron Ridge','Ember Pass','Saltcliff','Wolfden','Stormwatch','Black Spire','Dread Keep'];
const NAMES=['Grimtooth','Mossbeard','Ironjaw','Snag the Bold','Old Rook','Red Wendel','Thistle','Bogrot','Kestrel','Hackett','Mirela Stone','Big Ulf'];
const badge=(i,sz)=>{const c=LG[i][2];return`<svg viewBox="0 0 24 24" width="${sz||26}" height="${sz||26}"><path d="M12 1.5l9 3.5v6.5c0 5.5-3.8 9.4-9 11-5.2-1.6-9-5.5-9-11V5z" fill="${c}" stroke="#2b1a10" stroke-width="1.6"/><path d="M12 6l1.8 3.8 4.1.5-3 2.8.8 4.1-3.7-2-3.7 2 .8-4.1-3-2.8 4.1-.5z" fill="#fff" opacity=".9"/></svg>`};
const league=t=>{let i=0;LG.forEach((l,j)=>{if(t>=l[0])i=j});return i};
const rnd=n=>Math.floor(Math.random()*n);
const mul32=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rng=mul32(98765);
const fmt=s=>{s=Math.max(0,Math.ceil(s));if(s<60)return s+'s';const m=Math.floor(s/60);return m<60?m+'m '+String(s%60).padStart(2,'0')+'s':Math.floor(m/60)+'h '+(m%60)+'m'};
/* ---------- state ---------- */
const fresh=()=>({v:5,g:G,land:{},lv:{},rs:null,hup:{},g13:1,gold:1400,grain:1400,gems:500,tro:0,army:{},spells:{},q:[],qs:0,bs:[{t:'hall',x:10,y:10,lvl:1},{t:'mine',x:6,y:7,lvl:1,st:60},{t:'farm',x:16,y:7,lvl:1,st:20},{t:'camp',x:6,y:15,lvl:1},{t:'cannon',x:16,y:15,lvl:1},{t:'hut',x:11,y:5,lvl:1},{t:'hut',x:11,y:17,lvl:1},{t:'bomb',x:14,y:12,lvl:1},{t:'acamp',x:6,y:18,lvl:1},{t:'spf',x:17,y:18,lvl:1}],camp:[],log:[],tut:0,set:{snd:1,mus:1,dn:1,wx:1},last:NOW()});
/* land: the middle 18x18 is open, the outer ring is 12 forest patches you clear */
const LAND=(()=>{const a=OFS,b=G-OFS,h=(a+b)/2,L=[];const add=(n,x0,y0,x1,y1,k)=>L.push({n,x0,y0,x1,y1,k});
  add('North-west woods',a,0,h,a,2);add('North-east woods',h,0,b,a,2);add('East thicket',b,a,G,h,3);add('South-east thicket',b,h,G,b,3);
  add('South glade',h,b,b,G,4);add('South-west glade',a,b,h,G,4);add('West grove',0,h,a,b,5);add('North-west grove',0,a,a,h,5);
  add('North corner',0,0,a,a,6);add('East corner',b,0,G,a,6);add('South corner',b,b,G,G,7);add('West corner',0,b,a,G,7);
  L.forEach((p,i)=>{p.i=i;p.cost=nice(2000*Math.pow(1.55,i))});return L})();
const landAt=(x,y)=>LAND.find(p=>x>=p.x0&&x<p.x1&&y>=p.y0&&y<p.y1);
const tileOpen=(x,y)=>{const p=landAt(x,y);return!p||!!(S.land&&S.land[p.i])};
function landOK(x,y,s){for(let j=0;j<s;j++)for(let i=0;i<s;i++)if(!tileOpen(x+i,y+j))return false;return true}
let S=null;try{S=JSON.parse(localStorage.getItem('stonehold2'))}catch(e){}
if(!S||!S.bs){S=fresh();try{const o=JSON.parse(localStorage.getItem('stonehold1'));if(o&&o.bs){S.gold=o.gold;S.grain=o.grain;S.tro=o.tro||0;S.bs=o.bs;S.g=0;S.army=o.army||{};S.tut=5;for(const t of['hut','hut'])addFree(t)}}catch(e){}}
if(S.g!==G){for(const b of S.bs){b.x+=OFS;b.y+=OFS}for(const l of S.log||[]){if(l.base)for(const b of l.base){b.x+=OFS;b.y+=OFS}delete l.rp}S.reps=[];S.g=G}
S.land=S.land||{};
for(const k in U)S.army[k]=S.army[k]||0;for(const k in SP)S.spells[k]=S.spells[k]||0;
S.lv=S.lv||{};if(!S.lv.hero){const al=S.bs.find(b=>b.t=='altar');if(al&&al.lvl>1)S.lv.hero=Math.min(MAXK,al.lvl)}if(S.rs===undefined)S.rs=null;S.hup=S.hup||{};if(!S.bs.some(b=>b.t=='acamp'))addFree('acamp');if(!S.bs.some(b=>b.t=='spf'))addFree('spf');
S.st=S.st||{};S.ach=S.ach||{};S.reps=S.reps||[];S.cc=S.cc||{};if(!S.name)S.name='Chief '+['Ash','Bram','Cole','Dax','Elm','Fen','Grim','Hale','Ivo','Jory','Kael','Lark'][rnd(12)]+(10+rnd(90));
if(S.obsT==null){S.obsT=NOW()+6*3600e3;for(let i=0;i<12;i++)spawnObs()}
S.set=Object.assign({snd:1,mus:1,dn:1,wx:1},S.set||{});S.camp=S.camp||[];S.log=S.log||[];S.q=S.q||[];
function spawnObs(){if(S.bs.filter(b=>DEF[b.t].obs).length>=30)return;const t=OBS[rnd(OBS.length)];for(let n=0;n<200;n++){const x=OFS+rnd(G-2*OFS-1),y=OFS+rnd(G-2*OFS-1);if(fits(S.bs,t,x,y)&&!S.bs.some(b=>!DEF[b.t].obs&&Math.abs(b.x+DEF[b.t].s/2-x-DEF[t].s/2)<DEF[b.t].s/2+DEF[t].s/2+.5&&Math.abs(b.y+DEF[b.t].s/2-y-DEF[t].s/2)<DEF[b.t].s/2+DEF[t].s/2+.5)){S.bs.push({t,x,y,lvl:1});return}}}
function addFree(t){for(let y=1;y<G-2;y++)for(let x=1;x<G-2;x++)if(fits(S.bs,t,x,y)){S.bs.push({t,x,y,lvl:1});return}}
let mode='home',tab='build',sel=-1,place=null,moving=-1,hv=null,A=null,fxp=[],txt=[],tm=0;
const hallLvl=()=>S.bs.find(b=>b.t=='hall').lvl;
const busy=b=>!!(b.bt&&b.bt>NOW());
const cap=()=>HALLCAP[hallLvl()-1]+S.bs.filter(b=>b.t=='vault'&&!(b.nw&&busy(b))).reduce((a,b)=>a+VCAP[b.lvl-1],0);
const housing=()=>S.bs.filter(b=>b.t=='acamp'&&!(b.nw&&busy(b))).reduce((a,b)=>a+ACAP[b.lvl-1],0);
const campLvl=()=>Math.max(0,...S.bs.filter(b=>b.t=='camp'&&!(b.nw&&busy(b))).map(b=>b.lvl));
const spellCap=()=>spfLvl()?hallLvl()+1+(spfLvl()>=5?2:0):0;
const used=ar=>Object.keys(U).reduce((a,k)=>a+(ar[k]||0)*U[k].house,0);
const qHouse=()=>S.q.filter(q=>!q.sp).reduce((a,q)=>a+U[q.k].house,0);
const qSpells=()=>S.q.filter(q=>q.sp).length;
const nSpells=o=>Object.values(o).reduce((a,b)=>a+b,0);
const huts=()=>S.bs.filter(b=>b.t=='hut').length;
const heroBusy=k=>!!(S.hup&&S.hup[k]&&S.hup[k].end>NOW());
const freeB=()=>huts()-S.bs.filter(busy).length-Object.keys(S.hup||{}).filter(heroBusy).length-(S.landJob&&S.landJob.end>NOW()?1:0);
const altar=()=>S.bs.find(b=>b.t=='altar'&&!busy(b));
const hpOf=b=>Math.round(DEF[b.t].hp*(1+.35*(b.lvl-1)));
const labB=()=>S.bs.find(b=>b.t=='lab'&&!(b.nw&&busy(b)));
const labCap=(k)=>{const l=labB(),c=l?l.lvl+1:1;return Math.min(k&&SP[k]?SMAX:TMAX,c)};
const heroOK=k=>!!altar()&&hallLvl()>=HS[k].kl&&!heroBusy(k);
const heroCap=()=>HMAX[hallLvl()-1];
const hCost=k=>['grain',nice(350*Math.pow(lvOf(k),1.3))];
const hTime=k=>Math.round(30*Math.pow(lvOf(k),1.5));
const rKind=k=>U[k]?'troop':SP[k]?'spell':'hero';
const rCost=k=>{const l=lvOf(k);return['grain',nice((U[k]?U[k].cost*8:SP[k].cost*6)*Math.pow(1.6,l-1))]};
const rTime=k=>Math.round(30*Math.pow(1.6,lvOf(k)));
const rLocked=k=>U[k]?U[k].cl>campLvl():HS[k]?hallLvl()<HS[k].kl:false;
const count=t=>S.bs.filter(b=>b.t==t).length;
const lim=t=>LIM[t]?LIM[t][hallLvl()-1]:0;
const upCost=b=>b.t=='hall'?['gold',HALLC[b.lvl-1]]:[DEF[b.t].cost[0],nice(DEF[b.t].cost[1]*Math.pow(DEF[b.t].g||1.7,b.lvl))];
const upTime=b=>b.t=='hall'?HALLT[b.lvl-1]:DEF[b.t].bt?Math.round(DEF[b.t].bt*Math.pow(1.75,b.lvl)):0;
const maxLvl=b=>b.t=='hall'?MAXK:(MAXB[b.t]||[1,1,1,1,1,1,1])[hallLvl()-1];
const topLvl=b=>absMax(b.t);
const needKeep=(t,l)=>{const m=MAXB[t];if(!m)return MAXK;const i=m.findIndex(v=>v>=l);return i<0?0:i+1};
const gemCost=s=>Math.ceil(s/12)+1;
const stat=(k,n)=>{S.st[k]=(S.st[k]||0)+(n==null?1:n)};
function prodTick(dt){for(const b of S.bs){const d=DEF[b.t];if(d.prod&&!busy(b))b.st=Math.min((b.st||0)+prodRate(b)*dt,prodCap(b))}}
function save(){S.last=NOW();try{localStorage.setItem('stonehold2',JSON.stringify(S))}catch(e){}if(typeof pubSoon=='function'&&mode=='home')pubSoon()}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),1900)}
function occ(bs,traps){const o=new Int16Array(G*G).fill(-1);bs.forEach((b,i)=>{if(b.dead||(!traps&&DEF[b.t].trap))return;const s=DEF[b.t].s;for(let y=0;y<s;y++)for(let x=0;x<s;x++)o[(b.y+y)*G+b.x+x]=i});return o}
function fits(bs,t,x,y,skip){const s=DEF[t].s;if(x<0||y<0||x+s>G||y+s>G)return false;if(S&&bs===S.bs&&!landOK(x,y,s))return false;const o=occ(bs,1);for(let j=0;j<s;j++)for(let i=0;i<s;i++){const k=o[(y+j)*G+x+i];if(k>=0&&k!==skip)return false}return true}
function pay(res,n){if(res!='gems'&&n>cap()){toast('Build or upgrade a vault to store that much');sfx('no');return false}if(S[res]<n){toast('Not enough '+RN[res]);sfx('no');return false}S[res]-=n;return true}
/* ---------- sound ---------- */
let AC=null,sfxG,musG,NB=null;const lastS={};
function au(){if(AC){if(AC.state=='suspended')AC.resume();return}try{AC=new(window.AudioContext||window.webkitAudioContext)();const m=AC.createGain();m.gain.value=.8;m.connect(AC.destination);sfxG=AC.createGain();sfxG.connect(m);musG=AC.createGain();musG.gain.value=S.set.mus?.5:0;musG.connect(m);
  NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch(e){AC=null}}
function tone(f,d,ty,v,f2,t0,out){if(!AC)return;const t=(t0||AC.currentTime),o=AC.createOscillator(),g=AC.createGain();o.type=ty||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(out||sfxG);o.start(t);o.stop(t+d+.05)}
function noise(d,v,fq,ty,t0,out){if(!AC)return;const t=t0||AC.currentTime,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NB;f.type=ty||'lowpass';f.frequency.value=fq;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(out||sfxG);s.start(t,MRND()*.5);s.stop(t+d+.05)}
function sfx(n){if(!AC||!S.set.snd)return;const t=AC.currentTime;if(lastS[n]&&t-lastS[n]<.06)return;lastS[n]=t;
  switch(n){case'click':tone(660,.05,'triangle',.08);break;case'coin':tone(1320,.08,'square',.05);tone(1980,.14,'square',.05,0,t+.06);break;
  case'build':noise(.06,.35,1800,'bandpass');noise(.06,.3,1600,'bandpass',t+.12);break;case'done':[523,659,784].forEach((f,i)=>tone(f,.18,'triangle',.12,0,t+i*.08));break;
  case'boom':noise(.5,.55,320);tone(90,.35,'sine',.35,38);break;case'twang':tone(520,.14,'sawtooth',.05,180);break;case'hit':noise(.07,.18,1400,'bandpass');break;
  case'crash':noise(.9,.5,600);tone(70,.6,'sine',.25,30);break;case'zap':noise(.35,.5,3500,'highpass');tone(1600,.3,'sawtooth',.06,200);break;
  case'spring':tone(260,.25,'triangle',.15,1200);break;case'arrow':noise(.05,.12,3000,'highpass');break;case'fire':noise(.3,.15,900);break;
  case'horn':tone(220,.35,'sawtooth',.08);tone(330,.6,'sawtooth',.08,0,t+.3);break;case'win':[523,659,784,1046].forEach((f,i)=>tone(f,.3,'square',.07,0,t+i*.12));break;
  case'lose':[392,330,262].forEach((f,i)=>tone(f,.35,'triangle',.12,0,t+i*.18));break;case'heal':tone(880,.4,'sine',.06,1320);break;case'no':tone(180,.15,'square',.06);break;
  case'pop':tone(400,.08,'sine',.12,900);break;case'freeze':tone(1800,.4,'sine',.07,600);noise(.4,.3,4000,'highpass');break;
  case'soul':tone(150,.9,'sawtooth',.06,90);tone(300,.9,'sine',.05,200);break}}
const MH=[72,null,74,76,null,79,76,null,74,null,72,null,69,null,72,null,74,null,76,79,null,81,79,null,76,null,74,null,72,null,null,null];
const MB=[69,null,72,null,74,72,69,null,76,null,74,null,72,null,69,null,69,72,74,null,76,null,79,76,74,null,72,null,74,null,76,null];
let mNext=0,mStep=0;
function musTick(){if(!AC||!S.set.mus)return;const bat=mode=='raid',spb=bat?.15:.27;
  while(mNext<AC.currentTime+.35){if(mNext<AC.currentTime)mNext=AC.currentTime+.05;const st=mStep%32,n=(bat?MB:MH)[st],hz=m=>440*Math.pow(2,(m-69)/12);
    if(n!=null)tone(hz(n),spb*1.7,bat?'square':'triangle',bat?.03:.045,0,mNext,musG);
    if(st%8==0)tone(hz((bat?45:48)+[0,5,7,3][Math.floor(mStep/8)%4]),spb*7,'sine',.09,0,mNext,musG);
    if(bat&&st%4==0)noise(.12,.25,150,'lowpass',mNext,musG);if(bat&&st%8==4)noise(.08,.12,2500,'highpass',mNext,musG);mStep++;mNext+=spb}}
