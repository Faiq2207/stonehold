/* ---------- v12: app extras (back button, background sound, battle view, error reports, feedback, update notice) ---------- */
const APPV={name:'web',code:0};
/* error reports: the first few script errors of a session go to the `errors` collection, so problems on testers' phones show up */
const ERRQ=[];let errN=0;
function logErr(m,src){try{if(errN>=3)return;m=String(m||'').slice(0,600);if(!m||/ResizeObserver|Script error\.?$/.test(m))return;errN++;ERRQ.push({m,src:String(src||'').slice(0,300),v:String(APPV.name).slice(0,20),ua:String(navigator.userAgent||'').slice(0,300),t:NOW()});flushErr()}catch(e){}}
async function flushErr(){try{if(!FB.on||!FB.mod||!FB.fs||!ERRQ.length)return;while(ERRQ.length){const e=ERRQ.shift();if(FB.user)e.uid=FB.user.uid;await FB.mod.addDoc(FB.mod.collection(FB.fs,'errors'),e)}}catch(e){}}
window.addEventListener('error',e=>logErr(e.message,(e.filename||'')+':'+(e.lineno||0)));
window.addEventListener('unhandledrejection',e=>{const r=e.reason;logErr(r&&(r.stack||r.message)||r,'promise')});
setTimeout(flushErr,15000);

/* sound stops while the game is in the background and comes back after */
document.addEventListener('visibilitychange',()=>{try{if(typeof AC=='undefined'||!AC)return;if(document.visibilityState=='hidden'){if(AC.state=='running')AC.suspend()}else if(S.set.snd||S.set.mus)AC.resume()}catch(e){}});

/* bigger battle view on phones: the title row hides and the board takes the free height */
let lastMode='';
function modeWatch(){if(mode===lastMode)return;lastMode=mode;const r=mode!='home';if(r)sheet=0;document.documentElement.classList.toggle('inraid',r);
  const SB=plug('StatusBar');if(isNative()&&SB){try{r?SB.hide():SB.show()}catch(e){}}setTimeout(resize,30)}
setInterval(modeWatch,250);

/* Android back button: close what is open, step back, and only then put the game in the background */
function onBack(){const m=$('#modal');
  if(m&&!m.hidden){if(m.classList.contains('splash'))return goBg();const b=m.querySelector('[data-act=mclose],[data-act=close],[data-act=home],[data-act=cloudkeep],[data-act=updlater]');if(b){b.click();return}m.hidden=true;return}
  if(mode!='home'){if(A&&A.over){const h=document.querySelector('[data-act=home]');if(h){h.click();return}}if(A&&(A.playback||A.ai)){act('home');return}toast('Tap End battle to leave this raid');return}
  if(typeof moving!='undefined'&&moving>=0){moving=-1;panel();return}
  if(typeof place!='undefined'&&place){place=null;panel();return}
  if(sel>=0){sel=-1;panel();return}
  if(sheet){sheet=0;panel();return}
  goBg()}
function goBg(){const App=plug('App');if(App&&App.minimizeApp)App.minimizeApp().catch(()=>{})}
function act(a){const b=document.createElement('button');b.dataset.act=a;b.hidden=true;document.body.appendChild(b);b.click();b.remove()}

/* update notice: every time the game opens or comes back, ask Google Play whether a newer version is live */
const UPD={last:0,later:0};
async function checkUpdate(force){const AU=plug('AppUpdate');if(!isNative()||!AU)return;if(!force&&NOW()-UPD.last<10*60000)return;UPD.last=NOW();
  try{const i=await AU.getAppUpdateInfo();if(!i||+i.updateAvailability!==2)return;if(UPD.later&&NOW()-UPD.later<30*60000)return;
    if(+i.updateAvailability===2&&(i.availableVersionCode|0)>(APPV.code|0||0)){const m=$('#modal');if(!m.hidden){setTimeout(()=>{UPD.last=0;checkUpdate(true)},5000);return}m.hidden=false;
      m.innerHTML=`<div class="card"><h2>Update ready</h2><p>A new version of Stonehold Kingdoms is out with fixes and improvements. Update now to keep playing online with everyone.</p><div class="mb" style="grid-template-columns:1fr 1fr"><button class="big grn" data-act="updnow">Update now</button><button class="big sm" data-act="updlater">Later</button></div></div>`;
      UPD.imm=!!i.immediateUpdateAllowed;sfx&&sfx('pop')}}catch(e){}}
async function doUpdate(){const AU=plug('AppUpdate');$('#modal').hidden=true;try{if(UPD.imm){await AU.performImmediateUpdate();return}}catch(e){}try{await AU.openAppStore()}catch(e){toast('Open Google Play to update')}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-act=updnow],[data-act=updlater],[data-fb]');if(!b)return;e.stopPropagation();
  if(b.dataset.act=='updnow')doUpdate();else if(b.dataset.act=='updlater'){UPD.later=NOW();$('#modal').hidden=true}else if(b.dataset.fb!=null)sendFeedback()},true);

/* v13: villages started before the bigger starting resources get the difference once */
if(S&&!S.g13){S.g13=1;const c=cap();S.gold=Math.min(c,S.gold+700);S.grain=Math.min(c,S.grain+700);S.gems=(S.gems||0)+250;S.giftNote=1;save()}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-act=enter]');if(b&&S.giftNote){delete S.giftNote;save();setTimeout(()=>{toast('Gift for testers: +700 gold, +700 potion, +250 gems!');sfx&&sfx('win')},900)}});

/* feedback straight to the developer's email */
const FEEDBACK='faiqahmad2207@gmail.com';
function feedbackHTML(){return`<div class="lbl">Feedback<small>Found a bug or have an idea?</small></div><div class="btns"><button class="tile" data-fb="1">✉ Send feedback</button></div><p style="color:var(--mute);margin:4px 0 10px">Version ${esc(APPV.name)}${APPV.code?' ('+APPV.code+')':''}</p>`}
function sendFeedback(){const body=`\n\n---\nVersion: ${APPV.name} (${APPV.code})\nKeep: ${hallLvl()} · Trophies: ${S.tro}\nDevice: ${navigator.userAgent}`;
  location.href=`mailto:${FEEDBACK}?subject=${encodeURIComponent('Stonehold Kingdoms feedback')}&body=${encodeURIComponent(body)}`}

/* app start: version, back button, update check now and on every return to the game */
(async()=>{const App=plug('App');if(!isNative()||!App)return;
  try{const i=await App.getInfo();APPV.name=i.version||APPV.name;APPV.code=+i.build||0}catch(e){}
  try{App.addListener('backButton',onBack)}catch(e){}
  try{App.addListener('appStateChange',s=>{if(s&&s.isActive)setTimeout(()=>checkUpdate(),1500)})}catch(e){}
  setTimeout(()=>checkUpdate(true),4000)})();
