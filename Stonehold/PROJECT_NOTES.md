# Stonehold – project notes

A browser game in the style of Clash of Clans: build a village, train an army, raid enemy bases and defend your own. All names, art and designs are original, and nothing is copied from Supercell.

- **Play:** open `stonehold.html` in any modern browser (Chrome, Edge, Safari or Firefox). No install and no internet needed, apart from the two Google Fonts.
- **Live version:** https://claude.ai/artifact/P6SjVR65bTKBS2v1iCMypD
- **Saves:** progress is stored in the browser's localStorage under the key `stonehold2`. Clearing site data, or using "Start a new village" in the More tab, wipes it.

---

## 1. How the project grew

| Step | What was asked | What was built |
|---|---|---|
| 1 | "Can we create a game like Clash of Clans?" | A flat top-down prototype: gold and grain, 7 buildings, 3 troops, a random enemy base, 3-star scoring |
| 2 | "Make the graphics better, close to CoC" | A 3D-style angled (isometric) view, chunky cartoon buildings, animated troops, a forest border, building and troop pictures on the cards |
| 3 | "Add all suggested features and improve the graphics more" | Builders and timers, a training queue, zoom and drag camera, sound and music, smarter troop pathing, 3 new troops, 2 new defenses, 2 traps, 3 spells, a hero, a 15-stage campaign, attacks on your base with revenge, leagues, moving buildings, a tutorial, day and night, weather, and many more effects |
| 4 | "Use these in the game and improve it" (your Figma building art, village picture and character bible) | Your 8 building sprites replace the drawn Keep, Barracks, Cannon, Archer tower, Gold mine, Potion well, Vault and walls; grain renamed to **potion**; the 5 bible characters (Stonefist, Sparkshot, Boulderback, Stormtalon, Ember Chief) with their abilities; your village picture as the title screen; grass tiles under the remaining drawn buildings |
| 7 | "Improve the builder hut; Clash of Clans–style upgrades with Keep to level 7; add a training camp that shows the troops" | 3D-rendered hut and army camp; Keep 7 with per-Keep caps (`LIM`, `MAXB`); upgrade screen with stat comparison; army camps hold troops; barracks to level 8; troops to 8, spells to 6; heroes upgraded by builders with Keep-based caps |
| 6 | "Use these characters, at least three as heroes unlocked at different levels; add an upgrade lab; improve the base view and buildings" | 4 new heroes (Keep 2–5) and 10 new troops from your renders; Laboratory with research to level 5; Keep and buildings to level 5; cliffs, river, bridge, boulders; redrawn hut, altar, mortar and a new Lab; level flags and glows |
| 8 | "Do it all" (fixes, art, balance, rewards, spells, replays, mobile, online, clans) | v9: see HANDOFF.md. Phone popup fix, identical replays, 3D altar/mortar/lab/spell factory/traps/obstacles with three looks, hour-long mine storage and a 6th hut, Freeze and Earthquake with a Spell factory, obstacles, daily rewards, 14 achievements, recorded attack replays, full screen and desktop install, raids on real players, clans with chat and troop donations |
| 5 | "Use the characters I gave you; update everything" | All 7 troops and the hero now use painted renders in battle and on their cards (Stonefist and Sparkshot from your Figma file; Boulderback, Stormtalon, Ember Chief from your bible prompts and new Sapper and Healer, made with Canva); Sky guard sprite; glossy spell flasks; new gold and gem icons |

Online play (v9) uses the live page's built-in shared storage; there's no separate server.

---

## 2. Everything in the game

### Resources
- **Gold** and **potion** come from gold mines and potion wells, which fill up over time (even while you're away, up to 8 hours) and are collected with a tap. The Keep and Vaults set how much you can store.
- **Gems** skip timers and research. You start with 250 and earn more from campaign stars (+10 each) and the tutorial (+50).
- **Trophies** come from raids and defenses and decide your league.

### Buildings (limits at Keep level 1 / 2 / 3)
| Building | Size | Cost | Build time | Notes |
|---|---|---|---|---|
| Keep | 3×3 | 1200 / 3000 gold to upgrade | 60s / 180s | Raises limits and storage; grows towers as it levels up |
| Builder's hut | 2×2 | 800 gold | instant | 2 / 3 / 4. Each hut is one builder |
| Gold mine | 2×2 | 150 potion | 10s | 2 / 3 / 4. 54 gold per minute per level |
| Potion well | 2×2 | 150 gold | 10s | 2 / 3 / 4. Your sprite, with a glowing flask |
| Vault | 2×2 | 300 potion | 20s | 1 / 2 / 2. +1500 storage per level |
| Barracks | 2×2 | 250 gold | 20s | 1 / 2 / 2. 15 troop space per level; its level unlocks troops |
| Hero altar | 2×2 | 900 potion | 30s | 1. Needed for heroes (one more joins at each Keep level). Hero levels come from the Lab |
| Laboratory | 2×2 | 500 gold | 30s | 1. Researches troops, spells and heroes |
| Archer tower | 2×2 | 350 gold | 25s | Range 5, hits ground and air |
| Cannon | 2×2 | 300 gold | 20s | Range 3.6, ground only, small splash |
| Mortar | 2×2 | 800 gold | 40s | 0 / 1 / 2. Range 2–7, big splash, ground only |
| Sky guard | 2×2 | 1000 gold | 45s | 0 / 1 / 1. Range 6, air only, heavy rockets |
| Wall | 1×1 | 20 gold | instant | 20 / 40 / 60. Your stone pillars, joined by wall segments; gold at level 2, purple at level 3 |
| Bomb trap | 1×1 | 200 gold | instant | Hidden; explodes under ground troops |
| Spring trap | 1×1 | 300 gold | instant | Hidden; flings small ground troops away |

Upgrade cost is the base cost × (level + 1). Upgrade time is the build time × (level + 1) × 1.5. A building stops working while it's being built or upgraded.

### Upgrade rules (v8, Clash of Clans style)
- **Keep:** levels 1–7. Upgrade 1000 / 2500 / 6000 / 12000 / 25000 / 50000 gold; 1m / 3m / 10m / 30m / 1h / 2h. Base storage 1000 / 2500 / 5000 / 10000 / 20000 / 35000 / 50000.
- **Max building level per Keep level** (`MAXB` in a_data.js): mine/well 2-4-6-8-10-11-12; vault 1-3-5-7-8-9-10; barracks 2-3-4-5-6-7-8; army camp 1-2-3-4-5-6-7; lab 1-2-3-4-5-6-7; archer tower 2-3-4-6-7-8-9; cannon 2-3-4-5-7-8-9; mortar 0-1-2-3-4-5-6; sky guard 0-1-2-3-4-5-6; wall 2-3-4-5-6-7-8; bomb 1-2-3-3-4-5-6.
- **Cost** of the next level = base cost × 1.7^level (walls × 2^level). **Time** = base time × 1.75^level. Walls and traps are instant.
- **Stats:** hitpoints +35% per level, defense damage +30% per level. Vault storage 1500 → 47000. Army camp space 20/30/35/40/45/50/55.
- **Barracks unlocks:** 1 Stonefist, Sparkshot · 2 Sapper, Pilfer · 3 Boulderback, Gobshot · 4 Ironguard, Foxrider · 5 Healer, Bladewarden · 6 Stormtalon, Duskwing · 7 Grovestag, Voidhound · 8 Frost Wyrm, Jade Dragon.
- **Lab:** troops up to level 8 and spells up to 6, capped at Lab level + 1. Cost = troop cost × 8 × 1.6^(level−1); time = 30s × 1.6^level.
- **Heroes:** upgraded by a builder, not available in battle while upgrading. Max level by Keep: 5/10/15/20/25/30/35. +7% health and +6% damage per level. Cost 350 × level^1.3 potion; time 30s × level^1.5.
- **Visuals:** buildings have 5 looks spread over their levels (`tier()` in a_data.js).
- **3D renders:** the hut and army camp were modelled in three.js (lib.js, hut.js, acamp.js), rendered with an orthographic camera at 45° yaw, 30° pitch to match the board, and cropped to a transparent PNG.

### Keep levels (v7, replaced by v8 above)
The Keep now goes to level 5 (upgrade 1200 / 3000 / 6000 / 12000 gold; 60s / 3m / 6m / 12m). Every other building can be upgraded up to the Keep's level, to a maximum of 5. Limits per Keep level 1–5 are in `LIM` (a_data.js). The new **Laboratory** (2×2, 500 gold, 30s, one per village) is in the Army row of the Build tab.

### Troops (trained with potion)
From the character bible. The save keys inside the code are still the old ones (`knight`, `archer`, `brute`, `drake`, `hero`), so old saves keep working.

| Troop | Cost | Space | Barracks level | Role and ability |
|---|---|---|---|---|
| Stonefist | 30 | 1 | 1 | Melee. **Rock Slam:** every 3rd punch stuns defenses within ~2 tiles for 1.6s |
| Sparkshot | 45 | 1 | 1 | Ranged (3.2 tiles). **Chain Bolt:** each bolt jumps to a second building for half damage |
| Sapper | 60 | 2 | 1 | Runs at walls and explodes (14× damage to walls) |
| Boulderback | 180 | 5 | 2 | Tank, goes for defenses. **Rune Ward:** below half health, takes half damage |
| Healer | 220 | 8 | 2 | Flies; heals ground troops |
| Stormtalon | 420 | 12 | 3 | Flying bomber, goes for mines, wells and vaults. **Siege Dive:** first bomb on a resource building does 3× damage |
| Pilfer | 40 | 1 | 1 | Goblin thief, goes for resources, 2.5× damage to mines, wells and vaults |
| Gobshot | 70 | 2 | 2 | Goblin archer, range 3.6 |
| Ironguard | 160 | 4 | 2 | Armored knight, takes 30% less damage |
| Foxrider | 200 | 4 | 3 | Fast, goes for defenses, leaps over walls |
| Bladewarden | 260 | 6 | 3 | Paladin, sword sweeps hit every building next to him |
| Duskwing | 300 | 6 | 3 | Flying sorceress, shadow bolts (range 3) |
| Grovestag | 340 | 7 | 4 | Forest spirit, heals all troops around it |
| Voidhound | 420 | 8 | 4 | Crystal beast, goes for defenses, drains life with each bite |
| Frost Wyrm | 700 | 15 | 4 | Flying ice dragon, splash breath that freezes defenses |
| Jade Dragon | 1000 | 20 | 5 | Flying fire dragon, big splash damage |

### Heroes (need a Hero altar; one more joins at each Keep level)
Tap a hero's card to drop them; tap the card again for their ability (once per battle).

| Hero | Keep level | Style | Ability |
|---|---|---|---|
| Ember Chief | 1 | Melee | **Magma Quake:** lava pool burns buildings for 5s and heals him 30% |
| Frostmaw (polar bear) | 2 | Melee tank | **Glacier Roar:** freezes defenses within 3.6 tiles for 3.5s+ and enrages him for 7s |
| Ninefang (nine-tailed fox) | 3 | Ranged fox-fire | **Foxfire:** 9 spirit flames hit the 9 closest buildings |
| Hollow King (wraith) | 4 | Ranged soul bolts | **Soul Harvest:** a 5s field that drains buildings and heals your troops |
| Ashwing (phoenix) | 5 | Flying fire | **Sunfire:** fire nova plus a lava patch. Rises once from her ashes with full health |

### Laboratory
- Research one troop, spell or hero at a time, paid in potion. Lab level N allows research up to level N+1 (max 5).
- Troops: +20% health and damage per level (healing too). Heroes: +25% health and +20% damage per level. Spells: Lightning +20% damage, Heal +20% healing, Rage stronger and longer.
- Cost: troops cost × 6 × level + 250 × level; spells cost × 5 × level; heroes 650 × level + 400 × (level − 1). Time grows with level. Finish early with gems.
- Raiders who attack your village use troops at their own level (1–5).
- Old saves keep working: a Hero altar above level 1 becomes the Ember Chief's level.

### Spells (potion, slots = Keep level + 1, +2 at Spell factory level 5; need a Spell factory)
- **Freeze** (250, factory 3): a ring that freezes defenses for 3.5s (+0.5s per level).
- **Earthquake** (300, factory 4): 12% of each building's health (+3% per level), 4× on walls.
- **Lightning** (150): 3 strikes on buildings.
- **Heal** (150): a ring that heals troops for 7s.
- **Rage** (200): a ring that gives +60% speed and +80% damage for 7s.

### Modes
- **Find a match:** a random enemy base near your level. Wins earn trophies and loot.
- **Campaign:** 15 stages, from Mudfoot Camp to Dread Keep, using 4 wall layouts. Each stage unlocks after you get a star on the one before it.
- **Defense:** raiders attack while you're away (70% chance after more than 90s offline) and every 7–12 minutes while you play. Watch the replay or jump to the result. You lose up to 25% of your resources, scaled by how much they destroy.
- **Revenge:** attack whoever raided you, using the button in the defense log.
- **Test my base:** a practice defense where nothing is lost.
- **Leagues:** Unranked 0, Bronze 100, Silver 300, Gold 600, Crystal 1000, Champion 1600.
- **Tutorial:** 5 steps (collect, build a farm, finish it, train 5 knights, win campaign stage 1). Gives +50 gems.

### Controls
- Tap to select, build or collect. Drag to look around. Pinch, scroll or use the +/− buttons to zoom.
- In battle: tap grass to drop a troop, hold to drop many. The red tiles are too close to buildings.
- Select a building and use **Move** to rearrange your base.

### Atmosphere and graphics
- Isometric view; buildings shaded with gradients plus brick and wood textures, outlines and shadows.
- Builders walk to jobs and hammer; scaffolding and progress bars show while work is underway.
- Day and night every 5 minutes, with glowing windows, torches and fireflies at night.
- Weather: rain or falling leaves at random, plus drifting cloud shadows.
- Chimney smoke, waving flags, a spinning mine wheel and windmill, and sparkling gold piles.
- Battle effects: explosion flashes, smoke, debris, screen shake, lightning, cannonballs and mortar shells flying in arcs, rocket trails, and fire breath.
- Sound effects and music are generated in the browser (Web Audio, no audio files): a calm tune at home and a faster one in battle.

---

## 3. Files in this bundle

```
Stonehold/
├─ stonehold.html      ← the complete game (play this)
├─ PROJECT_NOTES.md    ← this file
├─ build.sh            ← rebuilds stonehold.html from src/
├─ art/                ← your original sprites and the v7 character cutouts
└─ src/
   ├─ head.html        HTML layout + all CSS (header, board, tabs, cards, title screen)
   ├─ a0_art.js        Your building art, wall pillar + segment, title picture (embedded WebP/JPEG)
   ├─ a1_chars.js      All 7 troop renders + hero + Sky guard, cut out and embedded
   ├─ a2_newchars.js   v7: 4 heroes + 10 troops, plus the fortress title picture
   ├─ a3_buildings.js  v8: 3D-rendered Builder's hut and Army camp
   ├─ a_data.js        Game data (buildings, troops, spells, leagues, stages), save/load, sound and music engine
   ├─ b_draw.js        Isometric drawing kit, sprite drawing (`sprB`, `wallSpr`), drawn buildings, every character, scenery
   ├─ c_raid.js        Battle engine: base generator, pathfinding (A*), troop AI, defenses, traps, spells, hero, results
   ├─ d_ui.js          Effects, builders, rendering, day/night, weather, camera and touch input, thumbnails
   ├─ f_meta.js        v9: daily rewards, achievements, obstacles, replay list
   ├─ g_online.js      v9: shared-storage online play: published villages, real raids, hits, clans, chat, donations
   └─ e_panel.js       Tabs and menus, tutorial, timers and queue, attacks on your base, button handling, game loop
```

**To edit:** change files in `src/`, then run `bash build.sh` (or just join them in this order: head, a0, a1, a2, a3, a, b, c, d, f, g, e). The parts share one scope, so they must stay in this order.

---

## 3b. v9 data at a glance
- `S.st` stats counters, `S.ach` achievement stars claimed, `S.dly` daily streak, `S.reps` attack replays, `S.cc` clan reinforcements, `S.clan` clan id, `S.name` chief name, `S.obsT` next obstacle spawn.
- Replays store the seed, troop levels, army, and every drop as `[step, key, x, y]` (abilities as `[step, '!hero']`). `makeRaid('replay',{rep})` plays one back.
- Shared storage rules (declared on the live page): `villages` readable by everyone, each player writes only `villages/<their id>`; everything else is default (read: view, write: Contributor).

## 4. Handy tweaks

| To change… | Edit |
|---|---|
| Build times | the `bt:` values in `DEF` (a_data.js); Keep times in `upTime` |
| Costs, HP, damage, range | `DEF`, `U` (troops), `SP` (spells), `HERO` in a_data.js |
| How many of each building | `LIM` in a_data.js |
| Starting resources or layout | `fresh()` in a_data.js |
| Gem speed-up price | `gemCost` in a_data.js |
| Battle length | `time:` in `makeRaid` (c_raid.js); currently 150s for attacks, 90s for defenses |
| Day length | `dayNight()` in d_ui.js (the 300 means 5 minutes) |
| How often you're attacked | `nextRaid` and `incoming()` in e_panel.js |
| Campaign stage names | `STG` in a_data.js |
| Music notes | `MH` (home) and `MB` (battle) in a_data.js |
| How big a sprite sits on its tiles | `FIT` in b_draw.js (1 = fills the footprint) |
| Glow/sparkle spot on a sprite | `SPOT` in b_draw.js (x, y as a fraction of the picture) |
| Swap in new art | re-run the packing step (or replace the base64 strings in a0_art.js); keep transparent PNGs cropped tight to the tile |

---

## 5. How some of it works

- **Isometric math:** the grid is 18×18. A grid point (x, y, height) becomes screen coordinates through `P(x,y,z) = [ox+(x−y)·hw, oy+(x+y)·hh − z·hw]`. Taps are converted back the other way, taking the camera zoom and pan into account (`tileOf`).
- **Draw order:** buildings, troops and builders are sorted by x+y each frame so nearer things are drawn over farther ones. The static grass and forest are drawn once into an off-screen image.
- **Pathfinding:** A* on the grid. Empty tiles cost 1, wall tiles cost 9 (so troops prefer going around), and other buildings block the way. Troops work out a new path whenever a wall or building is destroyed.
- **Timers:** the end time of each job is saved as a real timestamp, so builds and training finish even while the game is closed.
- **Attacks on your base:** these reuse the same battle engine with AI attackers on a copy of your village. "See result" runs the whole simulation at once.

---

## 6. Ideas for next time

- **Art still to make** in your Figma style: Builder's hut, Hero altar, Mortar, Laboratory, the two traps, plus separate art for building levels 2–5 (right now levels show as tint, flags and glow).

- **Real online multiplayer:** accounts, storing everyone's village on a server, and matchmaking against real players' bases. A web version could use something like Supabase or Firebase; a proper mobile game usually means rebuilding in Unity with its own backend.
- Clans with chat and donating troops, clan wars.
- More spells (freeze, earthquake), hero equipment.
- Obstacles to clear (trees and rocks inside the village that give gems).
- Achievements and daily rewards.
- Real battle replays (recording every deploy rather than re-simulating).
- Packaging as a phone app (a PWA, or Capacitor for app stores).
