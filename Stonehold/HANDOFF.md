# Stonehold – where we stopped (3 Dec 2026, v10)

Pick-up file for the next session. Upload the Stonehold zip and say "continue from HANDOFF.md".
Build order: head, a0, a1, a2, a3, a4_world, a, b, c, d, f_meta, g_online, e_panel (see build.sh).

**Live game:** https://claude.ai/artifact/P6SjVR65bTKBS2v1iCMypD (private to you until you share it)
**Play offline:** open `stonehold.html` (everything except online play and clans). **Rebuild after edits:** `bash build.sh`.

## Done in v10
- **Bigger map with land to clear.** The grid is now 24×24 (was 18×18). Your village sits in the open middle 18×18. The outer ring is 12 forest patches: tap one to clear it with a builder (gold and time, Keep 2 to Keep 7). Price tags float over each patch, and locked ones show the Keep level they need. Old saves move to the middle automatically. Enemy and campaign bases use the bigger field too. Data: `LAND`, `S.land`, `S.landJob` (a_data.js, f_meta.js).
- **Lab and hero upgrade cards.** Tap any troop, spell or hero in the Lab to see health, damage per hit, damage per second, healing, ability strength (and space, speed, range) now vs after the upgrade, with cost, time and a Research/Upgrade button. If it can't be upgraded yet, the card says why.
- **3D terrain.** The whole landscape is rendered in three.js (`r3d_models/terrain.js`): a raised plateau with rock cliffs and thousands of 3D grass tufts and pebbles, a forest of rounded oaks, pines and bushes, mossy boulders, the river with a wooden bridge, ponds and the path. There are two layers: the landscape, plus a high-detail plateau. Mapping data is in `W10` (a4_world.js).
- **Better obstacles.** Trees, bushes and rocks are rebuilt with organic, noise-shaped forms, gradient colours and moss (`r3d_models/nature.js`).
- **Construction.** New buildings now show a 3D build site (dug pad, foundation stones, planks, blocks, wheelbarrow) with wooden scaffolding, and the building rises out of it as the timer runs. Upgrades wrap the building in scaffolding (back and front halves, so the building sits inside).
- **New builder:** an original bearded worker in an orange hard hat with a hammer, rendered in 3D with two hammer frames. The uploaded Grinch picture was not used, because he's a copyrighted film/book character.

## Done in v9
**Fixes**
- Popups (upgrade, results, daily reward) now cover the whole screen. On phones the Upgrade button used to be cut off inside the small map.
- "Watch replay" and "See result" for attacks on your village now always give the same result. Battles run in fixed 1/60 s steps with a seeded random number.
- Thumbnails are built before the first screen is drawn. Old saves used to show a broken picture when a troop finished training at load.
- Sound effects no longer use the battle's random numbers, so turning sound off can't change a battle.
- The "Not enough room" message now names army camps instead of barracks.
- Browser pop-ups (rename, leave clan) are now in-page controls, because the live page blocks pop-ups.

**Art (three.js, same camera and grass tile as before)**
- New 3D renders: Hero altar, Mortar, Laboratory, Spell factory, Bomb trap, Spring trap, gem pile.
- **Three looks per building** for the 3D ones: wood → stone → marble and gold. Lab, Mortar and Spell factory change with their level. The Builder's hut and Hero altar can't be upgraded, so they change with your Keep level (Keep 1–2, 3–5, 6–7). Your Figma sprites still use tint, flags and glow.
- Obstacles: old oak, pine, berry bush, big boulder, mossy stone.
- Renders sit exactly on their tiles: `V9GEO` (in `a3_buildings.js`) stores each sprite's scale and anchor.

**Balance**
- Mines and wells now hold about an hour of output, up from a few minutes, so time away actually pays.
- A 6th builder's hut at Keep 6. That cuts Keep 7 from about 7.1 to 5.9 builder-hours per hut and smooths the jump.

**New features**
- **Spells:** Freeze (freezes defenses in a ring) and Earthquake (damages buildings by a share of their health, 4× on walls).
- **Spell factory** (new building, every village gets one). Level 1 brews Lightning and Heal, 2 adds Rage, 3 Freeze, 4 Earthquake, and 5 gives 2 extra spell slots. Lab research of a spell needs its factory level.
- **Obstacles:** 12 appear in every village, plus one more every 6 hours (up to 30). Tap one → Remove (a builder, costs gold or potion) for a few gems.
- **Daily reward:** 7-day streak (gold, potion, gems; gold and potion scale with Keep level). It pops up on entry and is also in More.
- **Achievements:** 14 goals with 3 stars each, paying gems (More tab). A red dot on More shows when there's something to claim.
- **Replays:** your last 6 attacks are recorded (every drop, spell and ability) and can be watched at 1×, 2× or 4× (More tab). Defense log entries have a Replay button.
- **Phone and desktop:** full-screen button, home-screen meta tags, safe-area padding, and "Install as a desktop app" (More tab, in the Claude desktop app). The file is about 400 KB lighter: the unused old title picture was removed and the title picture is now WebP.
- **Online (live page only), using the page's shared storage:**
  - Your village is published automatically (`villages/<your id>`).
  - Attack → **Find real players** lists villages near your Keep level. Loot is 15% of their stored gold and potion, with a minimum and maximum set by their Keep level.
  - The defender gets the attack next time they open the game: resources and trophies change, and the defense log entry has Replay and Revenge buttons.
  - **Clan tab:** create a clan (1000 gold) or join one (up to 30 members), clan chat, ask for troops, donate troops. Donated troops join your next raid (5 to 35 space by Keep level). Clans are ranked by total trophies.
  - Other people need **Contributor** access to the page to play online. Share it from the page's Share menu (your organization, or people by name).

## Not done / known limits
- **Clan wars** aren't built. Clans have chat, donations and a trophy ranking only.
- Online play was tested against a mock of the shared store, not with two real accounts yet. Try it with a friend first.
- Online loot and trophies are taken on trust from the attacker's browser. That's fine among friends but not cheat-proof (that would need a server that runs the battles).
- Separate art for each level of your Figma buildings (Keep, cannon, archer tower, mines and so on) would need new art from you; they still use tint, flags and glow.
- No gem shop (there's nothing to sell); the gem pile appears on the daily reward.

## Ideas for next time
1. Clan wars (two clans, one attack each per member, stars added up).
2. A thumbnail for the live page (pages that use shared storage get no automatic preview picture; set one from the Share menu).
3. Hero equipment, more traps (air mine), seasonal events.
4. A leaderboard of all players by trophies.

## How the 3D renders are made
`r3d_models/`: `lib.js` (materials, tile base, camera, `TIER` for the three looks), `hut.js`, `acamp.js`, `v9.js` (altar, mortar, lab, spell factory, traps, gems, obstacles), `render.html` + `rend.py` (headless render, e.g. `python3 rend.py lab:2 oak`), `pack.py` (crops, compresses and writes `src/a3_buildings.js`). Needs `npm i three@0.170.0` in that folder and Playwright with Chromium.
