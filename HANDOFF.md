# Stonehold Kingdoms – going live (paused 3 Dec 2026 22:40, steps 1–4 done; next: AdMob)

Upload both zips next time and say **"continue from HANDOFF.md in Stonehold-Kingdoms-launch"**.

## Decisions already made
- App name **Stonehold Kingdoms**, package **com.stoneholdkingdoms.app** (permanent once uploaded to Play).
- Ads: **rewarded only** (watch for 8 gems, or skip 15 minutes of a build; 8 per day).
- Play: personal developer account **FaiqAhmad** (faiqahmad2207@gmail.com, Chrome profile `u/1`). As a new personal account it needs a **closed test with 12+ testers for 14 days** before production.
- Website host: GitHub Pages at **https://faiq2207.github.io/stonehold/**, with no domain needed.
- Google Play rules: don't use "best" or "#1" in the title, icon or short description. Use "strategy", "PvP", "base building", "clan".

## Progress 3 Dec 2026 (evening)
- Steps 1–3 below are DONE: Firestore rules published; SHA-1 added and google-services.json downloaded; repo **github.com/Faiq2207/stonehold** created and pushed, Pages on (source: GitHub Actions), site live at https://faiq2207.github.io/stonehold/ (privacy, terms, delete-account all 200).
- Site address changed from sadeeqkhan-lab.github.io to **faiq2207.github.io** everywhere; `faiq2207.github.io` added to Firebase authorized domains (old sadeeqkhan-lab entry can be removed).
- Workflows updated to current action versions (checkout v7, pages v5/v6, setup-node v7, setup-java v6, upload-artifact v7).
- Step 4 DONE: the 3 secrets are set. "Build Android app" run #3 succeeded and its check step confirmed: Firebase project stonehold-kingdoms, package com.stoneholdkingdoms.app, and the .aab and .apk are signed with the upload key (SHA-1 44:73:…:67:90). The signed .aab/.apk are in that run's "stonehold-android" artifact on GitHub (Actions → Build Android app → run #3 → Artifacts); artifacts expire after 90 days, so just re-run the workflow if needed.
- Delete `Downloads/stonehold-github-secrets.txt` on the PC (it holds the keystore password) if not done yet.
- **Next: step 5 (AdMob)**, then step 6 (Play Console closed test). Store screenshots and a 1024×500 feature graphic still need making.
- A 7-day token `stonehold-claude-setup` (expires 10 Dec) exists for pushing; revoke it in GitHub → Settings → Developer settings when finished.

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
5. **AdMob** (faiqahmad2207@gmail.com): create an Android app "Stonehold Kingdoms" and one **Rewarded** ad unit. Put the app ID in `android/app/src/main/res/values/strings.xml` and the unit ID in `src/h_fire.js` (`ADS.rewarded`, and `testing:false`). Add `web/app-ads.txt` with your publisher ID line.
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
