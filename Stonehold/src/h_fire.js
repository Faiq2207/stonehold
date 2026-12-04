/* ---------- v11: Firebase (website + Android): Google sign-in, cloud save, online store, rewarded ads ---------- */
const FBCFG={apiKey:"AIzaSyDqharGyCoROSynFBOeN4m9gIj-JzNFxD4",authDomain:"stonehold-kingdoms.firebaseapp.com",projectId:"stonehold-kingdoms",storageBucket:"stonehold-kingdoms.firebasestorage.app",messagingSenderId:"16233527088",appId:"1:16233527088:web:8c9789862ad7513eaabaf5"};
const FBV='10.14.1',FBURL=m=>`https://www.gstatic.com/firebasejs/${FBV}/firebase-${m}.js`;
const ADS={rewarded:'ca-app-pub-7929046346464133/3301478303',testing:false,perDay:8,gems:8,speed:15*60};/* live AdMob rewarded unit (Stonehold Kingdoms) */
const FB={on:false,mod:null,auth:null,fs:null,user:null,ready:null};
const isNative=()=>!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
const plug=n=>window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins[n];
/* a thin layer that gives Firestore the same doc/collection shape the game already uses */
function fbStore(fs,M){const snapD=(d)=>({id:d.id,exists:d.exists(),data:()=>d.exists()?d.data():undefined,metadata:d.metadata||{fromCache:false}});
  const snapQ=(q)=>({docs:q.docs.map(snapD),size:q.size,empty:q.empty,docChanges:()=>[],metadata:q.metadata||{fromCache:false}});
  const flat=(o,p='',out={})=>{for(const k in o){const v=o[k];if(v&&typeof v=='object'&&!Array.isArray(v)&&Object.keys(v).length)flat(v,p+k+'.',out);else out[p+k]=v}return out};
  const docRef=path=>{const r=M.doc(fs,path);return{id:r.id,path,get:async()=>snapD(await M.getDoc(r)),set:d=>M.setDoc(r,d),update:d=>M.updateDoc(r,flat(d)),delete:()=>M.deleteDoc(r),
    onSnapshot:(n,e)=>M.onSnapshot(r,d=>n(snapD(d)),err=>e&&e({code:err.code=='permission-denied'?'invalid_argument':'unavailable',message:err.message})),collection:c=>colRef(path+'/'+c)}};
  const query=(path,cons)=>({where:(f,o,v)=>query(path,cons.concat(M.where(f,o,v))),orderBy:(f,d)=>query(path,cons.concat(M.orderBy(f,d||'asc'))),limit:n=>query(path,cons.concat(M.limit(n))),
    get:async()=>snapQ(await M.getDocs(M.query(M.collection(fs,path),...cons))),onSnapshot:(n,e)=>M.onSnapshot(M.query(M.collection(fs,path),...cons),q=>n(snapQ(q)),err=>e&&e({code:'unavailable',message:err.message}))});
  const colRef=path=>Object.assign(query(path,[]),{path,doc:id=>docRef(id?path+'/'+id:M.doc(M.collection(fs,path)).path),add:async d=>{const r=await M.addDoc(M.collection(fs,path),d);return docRef(r.path)}});
  return{doc:docRef,collection:colRef}}
async function fbLoad(){if(FB.mod)return FB.mod;const[app,auth,fs]=await Promise.all([import(FBURL('app')),import(FBURL('auth')),import(FBURL('firestore'))]);FB.mod={...app,...auth,...fs};return FB.mod}
async function fbInit(){try{const M=await fbLoad(),app=M.initializeApp(FBCFG);FB.auth=M.getAuth(app);FB.fs=M.initializeFirestore(app,{localCache:M.persistentLocalCache?M.persistentLocalCache():undefined});FB.on=true;
    try{await M.getRedirectResult(FB.auth)}catch(e){}
    M.onAuthStateChanged(FB.auth,u=>{FB.user=u;if(u)fbSignedIn(u);else{NET.on=false;NET.why='signin';if(mode=='home')panel()}});
    adsInit()}catch(e){NET.why='Could not reach the game servers. Check your internet connection.';FB.on=false;if(mode=='home')panel()}}
async function fbSignIn(){const M=FB.mod;if(!M||!FB.auth){toast('Still connecting, try again in a moment');return}
  try{if(isNative()&&plug('FirebaseAuthentication')){const r=await plug('FirebaseAuthentication').signInWithGoogle({skipNativeAuth:true});const tok=r&&r.credential&&r.credential.idToken;if(!tok)throw new Error('no token');await M.signInWithCredential(FB.auth,M.GoogleAuthProvider.credential(tok));return}
    const pr=new M.GoogleAuthProvider();pr.setCustomParameters({prompt:'select_account'});
    try{await M.signInWithPopup(FB.auth,pr)}catch(e){if(e&&(e.code=='auth/popup-blocked'||e.code=='auth/operation-not-supported-in-this-environment'))await M.signInWithRedirect(FB.auth,pr);else if(e&&e.code!='auth/popup-closed-by-user'&&e.code!='auth/cancelled-popup-request')throw e}}
  catch(e){toast('Google sign-in did not finish. Please try again.')}}
async function fbSignOut(){try{if(isNative()&&plug('FirebaseAuthentication'))await plug('FirebaseAuthentication').signOut().catch(()=>{});await FB.mod.signOut(FB.auth)}catch(e){}S.uid=null;save();NET.on=false;NET.why='signin';toast('Signed out. Your village stays on this device.');panel()}
async function fbSignedIn(u){NET.db=fbStore(FB.fs,FB.mod);NET.uid=u.uid;NET.on=true;NET.why='';NET.ro=false;
  if(!S.name||/^Chief [A-Z][a-z]+\d+$/.test(S.name)){const nm=(u.displayName||'').split(' ')[0];if(nm)S.name=nm.slice(0,14)+' '+(10+rnd(90))}
  await cloudSync(u);await pub();await pullHits();if(S.clan)subClan();clearInterval(fbSignedIn.h);fbSignedIn.h=setInterval(()=>{if(document.visibilityState!='hidden'){pullHits();pollReq();cloudSave()}},120000);if(mode=='home')panel()}
/* ---------- cloud save: users/<uid> holds the whole village ---------- */
let lastCloud='';
const progress=s=>{try{const h=(s.bs||[]).find(b=>b.t=='hall');return(h?h.lvl:1)*1e6+(s.bs||[]).reduce((a,b)=>a+(b.lvl||1),0)*100+(s.tro||0)}catch(e){return 0}};
async function cloudSync(u){try{const d=await NET.db.doc('users/'+u.uid).get(),c=d.exists?d.data():null;
  if(!c||!c.s){S.uid=u.uid;await cloudSave(true);toast('Signed in. Your village is now saved to your Google account.');return}
  if(S.uid===u.uid){if((+c.t||0)>(S.cloudT||0)+5000&&(+c.t||0)>(S.last||0)){applyCloud(c)}else await cloudSave(true);return}
  let cs=null;try{cs=JSON.parse(c.s)}catch(e){}if(!cs){S.uid=u.uid;await cloudSave(true);return}
  if((hallLvl()==1&&S.tro<20)||progress(cs)>=progress(S)&&S.tut<5){applyCloud(c);return}
  const kc=(cs.bs.find(b=>b.t=='hall')||{lvl:1}).lvl,kl=hallLvl(),m=$('#modal');m.hidden=false;
  m.innerHTML=`<div class="card"><h2>Which village?</h2><p>Your Google account already has a saved village.</p><div class="mb" style="grid-template-columns:1fr 1fr"><button class="big grn" data-act="cloudload">Saved village<br><small>Keep ${kc} · ${cs.tro|0} trophies</small></button><button class="big sm" data-act="cloudkeep">This device<br><small>Keep ${kl} · ${S.tro} trophies</small></button></div></div>`;cloudSync.c=c}catch(e){}}
function applyCloud(c){try{const s=JSON.parse(c.s);s.uid=FB.user&&FB.user.uid;s.cloudT=+c.t||NOW();localStorage.setItem('stonehold2',JSON.stringify(s));toast('Loading your saved village…');setTimeout(()=>location.reload(),600)}catch(e){toast('Could not load the saved village')}}
async function cloudSave(force){if(!NET.on||!FB.user||S.uid!==FB.user.uid)return;const js=JSON.stringify(S);if(!force&&js===lastCloud)return;try{const t=NOW();await NET.db.doc('users/'+FB.user.uid).set({s:js,t,keep:hallLvl(),v:11});lastCloud=js;S.cloudT=t}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='hidden'){save();cloudSave()}});
/* ---------- delete account and data (Play policy) ---------- */
async function fbDelete(ds){const b=document.querySelector('[data-ol=delacct]');if(!(b&&b.dataset.arm&&NOW()-b.dataset.arm<4000)){if(b){b.dataset.arm=NOW();b.textContent='Tap again to delete everything for good'}return}
  if(!FB.user)return;const uid=FB.user.uid;try{if(S.clan)await leaveClan();for(const p of['users/'+uid,'villages/'+uid])await NET.db.doc(p).delete().catch(()=>{});
    try{await FB.user.delete()}catch(e){if(e&&e.code=='auth/requires-recent-login'){toast('For safety, sign in again, then tap Delete once more');await fbSignIn();return}throw e}
    localStorage.removeItem('stonehold2');toast('Your account and game data were deleted');setTimeout(()=>location.reload(),900)}catch(e){toast('Could not delete right now. Try again, or email faiqahmad2207@gmail.com')}}
function accountHTML(){if(window.claude&&claude.use&&!FB.on)return'';
  if(!FB.on)return`<div class="lbl">Account</div><p style="color:var(--mute);margin:2px 0 8px">${NET.why&&NET.why!='signin'?esc(NET.why):'Connecting…'}</p>`;
  if(!FB.user)return`<div class="lbl">Account<small>Free, takes 5 seconds</small></div><button class="big grn gsi" data-ol="signin">${GLOGO} Sign in with Google</button><p style="color:var(--mute);margin:6px 0 10px">Save your village to your Google account, play on any device, raid real players and join a clan.</p>`;
  const u=FB.user;return`<div class="lbl">Account<small>Cloud save on</small></div><div class="tg"><span><b>${esc(u.displayName||'Player')}</b><br><small style="color:var(--mute)">${esc(u.email||'')}</small></span><button data-ol="signout">Sign out</button></div>
  <button class="big sm red" data-ol="delacct" style="margin-top:8px">Delete my account and data</button>`}
const GLOGO='<svg viewBox="0 0 48 48" width="20" height="20" style="vertical-align:-4px;background:#fff;border-radius:50%;padding:2px"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.7 13.2l7.8 6.1C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z"/><path fill="#FBBC05" d="M10.5 28.7A14.4 14.4 0 0 1 9.5 24c0-1.6.3-3.2.9-4.7l-7.8-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.2-13.5-10l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>';
/* ---------- rewarded ads (Android app only) ---------- */
const AD={ok:false,ready:false,busy:false,priv:false};
const adLeft=()=>{const d=new Date().toDateString();if(!S.ad||S.ad.d!==d)S.ad={d,n:0};return ADS.perDay-S.ad.n};
async function adsInit(){const A=plug('AdMob');if(!isNative()||!A)return;try{await A.initialize({initializeForTesting:ADS.testing});
  try{const ci=await A.requestConsentInfo();if(ci&&ci.isConsentFormAvailable&&ci.status==='REQUIRED')await A.showConsentForm();const c2=await A.requestConsentInfo();AD.priv=!!c2&&c2.privacyOptionsRequirementStatus==='REQUIRED'}catch(e){}
  AD.ok=true;adPrep()}catch(e){}}
async function adPrep(){const A=plug('AdMob');if(!AD.ok||AD.ready)return;try{await A.prepareRewardVideoAd({adId:ADS.rewarded,isTesting:ADS.testing});AD.ready=true;if(mode=='home')panel()}catch(e){AD.ready=false;setTimeout(adPrep,60000)}}
async function adPrivacy(){const A=plug('AdMob');try{await A.showPrivacyOptionsForm()}catch(e){toast('Privacy choices are not available right now')}}
async function watchAd(kind){const A=plug('AdMob');if(kind=='privacy'){adPrivacy();return}if(!AD.ready||AD.busy)return;if(adLeft()<=0){toast('No more ad rewards today. Come back tomorrow!');return}AD.busy=true;
  try{const r=await A.showRewardVideoAd();if(r){S.ad.n++;if(kind=='gems'){S.gems+=ADS.gems;toast(`+${ADS.gems} gems! Thanks for watching`);sfx('win')}else{const b=S.bs[sel];if(b&&b.bt&&b.bt>NOW()){b.bt-=ADS.speed*1000;toast('15 minutes skipped!');timers()}}save()}}catch(e){toast('The ad did not finish, so no reward this time')}
  AD.busy=false;AD.ready=false;adPrep();panel()}
const adBtn=(kind,lbl)=>AD.ok?`<button class="tile ad" data-adw="${kind}" ${AD.ready&&adLeft()>0?'':'disabled'}>▶ ${lbl}<br><small>${AD.ready?adLeft()+' left today':'Loading ad…'}</small></button>`:'';
