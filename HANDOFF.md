# Stonehold Kingdoms – going live (4 Dec 2026 night: v12 tester fixes; closed test in review)

Upload both zips next time and say **"continue from HANDOFF.md in Stonehold-Kingdoms-launch"**.

## Decisions already made
- App name **Stonehold Kingdoms**, package **com.stoneholdkingdoms.app** (permanent once uploaded to Play).
- Ads: **rewarded only** (watch for 8 gems, or skip 15 minutes of a build; 8 per day).
- Play: personal developer account **FaiqAhmad** (faiqahmad2207@gmail.com, Chrome profile `u/1`). As a new personal account it needs a **closed test with 12+ testers for 14 days** before production.
- Website host: GitHub Pages at **https://faiq2207.github.io/stonehold/**, with no domain needed.
- Google Play rules: don't use "best" or "#1" in the title, icon or short description. Use "strategy", "PvP", "base building", "clan".

## v12 – 4 Dec 2026 (night): tester build fixes
- **Database rules** (`firebase/firestore.rules`): clans can only be changed by a player for their own member entry (no hijacking, kicking or leader theft), max 30 members; troop requests: clanmates may only add donations; chat and requests readable by members only; raids are one pending raid per player (`hits/<defender uid>`), refused while the defender has a shield, loot capped at 12,400; villages validated (Keep 1–7, trophies, shield); new write-only `errors` collection for crash reports.
- **Raid shield:** after a raid with a star or 40%+, 8 h shield (12 h for 2+ stars), shown in the Attack tab; attacking a real player removes your own shield.
- **Match search** reads a trophy band (about 25–50 villages) instead of the 200 newest; background checks every 2 minutes and only while the game is open (was 45 s).
- **Android:** back button closes popups, leaves finished battles, steps back through menus, then puts the game in the background (`@capacitor/app`); sound pauses in the background; status bar hides in battles; full-screen button hidden in the app.
- **Battle view on phones:** the top bar hides and the board grows to fill the screen while keeping the troop row visible.
- **Update notice:** on every launch and return to the game, the app asks Google Play (`@capawesome/capacitor-app-update`) whether a newer version is live and shows "Update ready" (Update now / Later). Works for installs from Play.
- **Feedback:** More tab → "Send feedback" (email with version and device info), plus the version number. Script errors on phones are sent to Firestore `errors` (3 per session).
- Removed the "like in Clash of Clans" text from the Heroes screen. Listing and screenshot 3 now say 5 heroes.
- **Builds number themselves:** leave the inputs empty when running "Build Android app"; version code = run number + 100, version 1.1.<run>.
- New file `Stonehold/src/i_app.js` (built between h_fire.js and e_panel.js).

## Progress 3 Dec 2026 (evening)
- Steps 1–3 below are DONE: Firestore rules published; SHA-1 added and google-services.json downloaded; repo **github.com/Faiq2207/stonehold** created and pushed, Pages on (source: GitHub Actions), site live at https://faiq2207.github.io/stonehold/ (privacy, terms, delete-account all 200).
- Site address changed from sadeeqkhan-lab.github.io to **faiq2207.github.io** everywhere; `faiq2207.github.io` added to Firebase authorized domains (old sadeeqkhan-lab entry can be removed).
- Workflows updated to current action versions (checkout v7, pages v5/v6, setup-node v7, setup-java v6, upload-artifact v7).
- Step 4 DONE: the 3 secrets are set. "Build Android app" run #3 succeeded and its check step confirmed: Firebase project stonehold-kingdoms, package com.stoneholdkingdoms.app, and the .aab and .apk are signed with the upload key (SHA-1 44:73:…:67:90). The signed .aab/.apk are in that run's "stonehold-android" artifact on GitHub (Actions → Build Android app → run #3 → Artifacts); artifacts expire after 90 days, so just re-run the workflow if needed.
- Delete `Downloads/stonehold-github-secrets.txt` on the PC (it holds the keystore password) if not done yet.
- (3 Dec) Next was step 5 (AdMob), then step 6 (Play Console closed test). Store screenshots and a 1024×500 feature graphic still need making.
- A 7-day token `stonehold-claude-setup` (expires 10 Dec) exists for pushing; revoke it in GitHub → Settings → Developer settings when finished.

## Progress 4 Dec 2026 (afternoon)
- **Root site repo** github.com/Faiq2207/Faiq2207.github.io created: `app-ads.txt` at https://faiq2207.github.io/app-ads.txt and an index.html that forwards to /stonehold/. (AdMob reads app-ads.txt from the root of the developer website on the Play listing.)
- **AdMob GDPR message** "Stonehold Kingdoms - GDPR consent" published (European regulations; Consent, Manage options and Do not consent buttons; privacy policy URL set for Stonehold Kingdoms only).
- **Game:** More tab shows "Privacy choices for ads" when Google says it's required (UMP privacy options form, `AD.priv` / `adPrivacy()` in h_fire.js). Committed to the repo (h_fire.js, e_panel.js).
- **Store graphics** in `store/`: screenshot-1..5.png (1080×1920, captioned), feature-graphic-1024x500.png, listing.txt (name, short and full description). Made from the real game.
- **Play Console app created:** "Stonehold Kingdoms", com.stoneholdkingdoms.app, Game, Free (app id 4973234859070155321 in account 7734403255667945733).
  - Done: privacy policy URL, Ads = yes, content rating (IARC; e.g. ESRB Everyone 10+ with Fantasy Violence and Users Interact), Advertising ID = yes (analytics, ads, fraud prevention), Government apps = no, Financial features = none, Health = none, default store listing (text, icon, feature graphic, 5 phone screenshots in order, all labelled as AI-made), category Strategy, contact email faiqahmad2207@gmail.com, website https://faiq2207.github.io/stonehold/.
  - Data safety: filled and saved as a **draft** (Name, Email, User IDs, Other in-app messages, Other user-generated content: collected, optional, app functionality/account management; Approximate location, App interactions, Crash logs, Diagnostics, Device or other IDs: collected and shared for ads/analytics/fraud prevention by AdMob; encrypted in transit; OAuth accounts; delete URL). It can only be submitted after Target audience.
- **Still for you in Play Console:**
  1. **Sign in details** (App content): online play needs Google sign-in and reviewers can't use their own accounts. Make a spare Google account for testing, sign in once on the game, then add its email and password there (name "Online play (Google sign-in)"; instructions: the main game needs no sign-in; online play is More → Sign in with Google).
  2. **Target audience and content:** 13+ (unlocks after step 1). Then open Data safety and press Save.
  3. **App-level trader status (EU):** your legal choice (ads income may make you a trader; traders must show contact details).
  4. **Closed testing:** Test and release → Closed testing → create track, upload the .aab from Actions → Build Android app → run #5 (or later) → Artifacts (download, unzip, use the .aab), add 12+ tester emails, send for review. Then 14 days before production.
  5. After the first upload: copy the **Play App Signing SHA-1** (Test and release → App integrity) into Firebase → Stonehold Android → Add fingerprint, download google-services.json again and update the `GOOGLE_SERVICES_JSON_B64` secret, re-run the build. Without this, Google sign-in fails in the Play-installed app.
  6. After release: AdMob → Apps → Stonehold Kingdoms → Add store (link the Play listing) to lift limited ad serving.

## Progress 4 Dec 2026 (morning)
- Step 5 (AdMob) DONE in account faiqahmad2207@gmail.com (publisher **pub-7929046346464133**, which also holds the older app "Block Bazaar"):
  - App "Stonehold Kingdoms" (Android, not yet in a store): **ca-app-pub-7929046346464133~4806131668** → `android/app/src/main/res/values/strings.xml`.
  - Rewarded unit "Rewarded - free gems or build skip": **ca-app-pub-7929046346464133/3301478303** → `Stonehold/src/h_fire.js` (`ADS.rewarded`, `testing:false`).
  - `web/app-ads.txt` added (live at /stonehold/app-ads.txt).
  - AdMob shows "Requires review / Limited ad serving" until the app is linked to its Play listing (AdMob → Apps → Add store) after the Play release.
- **Workflows now build the game page from source** (`bash Stonehold/build.sh` → `web/index.html`) before deploying the site and before the Android build, so editing `Stonehold/src/*` is enough. The `web/index.html` committed in the repo is the 3 Dec build and is overwritten in CI (GitHub's web editor cannot open the 3 MB file).
- Android build #4 (version 1 / 1.0.0) made with the live ad IDs: Actions → Build Android app → run #4 → Artifacts → stonehold-android. Upload that .aab to Play.
- Still to do for ads: (a) app-ads.txt must sit at the domain root (`faiq2207.github.io/app-ads.txt`), which needs a repo named **Faiq2207.github.io**; (b) AdMob → Privacy & messaging → create and publish a GDPR (European) consent message so the consent form in the app has something to show; (c) never tap your own live ads: add your phone as a test device in AdMob → Settings → Test devices.

## Done
**Firebase project `stonehold-kingdoms`** (account faiqahmad2207@gmail.com, free Spark plan):
- Google sign-in turned on, public name "Stonehold Kingdoms", support email faiqahmad2207@gmail.com.
- Authorized domain added: `faiq2207.github.io`.
- Cloud Firestore created (production mode, location nam5). **Rules not published yet:** see step 1 below.
- Web app "Stonehold Web" registered; its config is already in `src/h_fire.js` (`FBCFG`).
- Android app "Stonehold Android" registered for `com.stoneholdkingdoms.app`. **SHA-1 not added yet and google-services.json not downloaded yet.**

**Game code (v11, in `Stonehold/src/`, built to `web/index.html`):**
- `h_fire.js`: Firebase layer (same doc/collection shape as before), Google sign-in (popup or redirect on web; native on Android through @capacitor-firebase/authentication), cloud save to `users/<uid>` (asks which village if both exist), account deletion, rewarded ads through @capacitor-community/admob with the consent form.
- Online play now runs on Firebase when the game isn't on claude.ai. Clan chat and requests moved to `clans/<id>/chat` and `clans/<id>/req`.
- Chat safety: word filter, plus a ⚑ button that reports and blocks a player (Play requires this for games with chat).
- More tab: Account section (Sign in with Google, Sign out, Delete my account and data), and a "Free gems" ad button in the Android app.
- Search engines: new title and description, keywords, Open Graph and Twitter tags, VideoGame structured data, an About/Features/FAQ section under the game, sitemap.xml and robots.txt.
- Phone: taller board on phones, no double-tap zoom, vibration on taps, safe-area padding, installable app (manifest + offline service worker).
- Pages: `privacy.html`, `terms.html`, `delete-account.html` (Play needs the privacy policy and account-deletion URLs).

**Android project (`android/`, Capacitor 8, target SDK 36, min SDK 24):**
- Plugins: AdMob, Firebase Authentication (Google), status bar, splash screen.
- Icons and splash made from the Keep artwork; portrait only.
- AdMob app ID is Google's **test** ID for now (`strings.xml` → `admob_app_id`), and the rewarded unit is the test unit (`h_fire.js` → `ADS`).
- Release signing reads the upload key from build secrets (`KEYSTORE_FILE`, `KEYSTORE_PASSWORD`, `KEY_ALIAS=stonehold`).
- **Upload key:** `secrets/upload.jks` with its password in `secrets/pass.txt` (in the separate secrets zip).
  SHA-1 `44:73:09:62:90:FD:EE:9F:C0:87:35:9A:5F:57:5A:32:F3:39:67:90`
  SHA-256 `32:F5:27:8D:3B:88:F8:06:78:F7:BE:0F:F9:01:09:32:7A:25:EE:4D:D9:33:85:DD:4A:2B:C3:EB:35:1C:E7:1A`
  **Keep this key safe and private.** You need it for every Play update (Play App Signing can reset a lost upload key, but it takes time).

**Build automation (`.github/workflows/`):** `pages.yml` deploys `web/` to GitHub Pages; `android.yml` builds a signed .aab and .apk on GitHub's servers (needs the secrets listed in step 4).

## Still to do (in order)
1. **Publish the database rules:** Firebase console → Firestore → Rules → paste `firebase/firestore.rules` → Publish. (Until then online play is blocked, because production mode denies everything.)
2. **Firebase Android app:** Project settings → Your apps → Stonehold Android → Add fingerprint → paste the SHA-1 above (later also the **Play App Signing** SHA-1 from Play Console → Test and release → App integrity). Then download `google-services.json`.
3. **GitHub:** GitHub account Faiq2207 (changed from SadeeqKhan-lab on 3 Dec; site is now https://faiq2207.github.io/stonehold/), create the public repo **stonehold**, push this folder (without `secrets/` and `node_modules/`), then Settings → Pages → Source: **GitHub Actions**.
4. **GitHub secrets** (repo Settings → Secrets → Actions): `UPLOAD_KEYSTORE_B64` (base64 of upload.jks), `KEYSTORE_PASSWORD` (from pass.txt), `GOOGLE_SERVICES_JSON_B64` (base64 of google-services.json). Then run "Build Android app".
5. ✅ (done 4 Dec) **AdMob** (faiqahmad2207@gmail.com): create an Android app "Stonehold Kingdoms" and one **Rewarded** ad unit. Put the app ID in `android/app/src/main/res/values/strings.xml` and the unit ID in `src/h_fire.js` (`ADS.rewarded`, and `testing:false`). Add `web/app-ads.txt` with your publisher ID line.
6. **Play Console:** Create app → name "Stonehold Kingdoms", Game, Free. Then:
   - Store listing: assets are in `store/`; screenshots still to make.
   - Privacy policy URL: https://faiq2207.github.io/stonehold/privacy.html
   - Account deletion URL: https://faiq2207.github.io/stonehold/delete-account.html
   - App access: sign-in is optional.
   - Ads: Yes.
   - Content rating: fantasy violence, users can chat.
   - Target audience: 13+.
   - Data safety: name, email, user ID, game progress, chat messages, advertising ID; encrypted in transit; users can request deletion.
   - Upload the .aab to **Closed testing**, add 12+ tester emails, send for review. Production access opens after 14 days.
7. Optional: Google Search Console → add the site → submit `sitemap.xml`.

## Files
- `Stonehold/` – the full game project (source, art, 3D model scripts, notes). `bash build.sh` → `stonehold.html`, then copy to `web/index.html`.
- `web/`, `android/`, `store/`, `firebase/`, `.github/`, `capacitor.config.ts`, `package.json`.
- Run `npm i --legacy-peer-deps` before `npx cap sync android` (node_modules not included).
