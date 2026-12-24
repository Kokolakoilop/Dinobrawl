# How the code is organised

Dino Brawl is a plain HTML5 canvas game: **no build step, no bundler, no npm**. `index.html` loads classic `<script>` files in a fixed order. All files share one global scope (top-level `const`/`let`/`function` are visible everywhere), so **the order in `index.html` matters** and names must stay unique.

| Order | File | What it holds |
|---|---|---|
| 1 | `js/config.js` | Optional Supabase URL/key (online features) |
| 2 | `js/atlases.js` | Sprite-sheet layout data |
| 3 | `js/core.js` | Canvas, keyboard state, global key listeners |
| 4 | `js/audio.js` | Sound effects, music, jingle, mute switches |
| 5 | `js/data.js` | Roster, modes, bot settings, world size, weapons, camera |
| 6 | `js/arena-kit.js` | Drawing helpers + platform textures |
| 7 | `js/arenas.js` | The 8 arenas (platforms, backgrounds, effects, hazards) |
| 8 | `js/dinosaurs.js` | Dinosaur stats, attacks, specials |
| 9 | `js/controls.js` | Key bindings, gamepad polling |
| 10 | `js/settings.js` | Settings screen, rebinding, modal windows |
| 11 | `js/profile.js` | Profile, stats, history |
| 12 | `js/cloud.js` | Optional Supabase sign-in / cloud save |
| 13 | `js/shop.js` | Dinocoins, challenges, shop, cosmetics |
| 14 | `js/online.js` | Online rooms, quick match, synchronisation |
| 15 | `js/fighters.js` | Match setup, combat, physics, wall climbing, game step |
| 16 | `js/ai.js` | Bot AI |
| 17 | `js/animation.js` | Procedural dinosaur drawing (used for skins without a sprite sheet) |
| 18 | `js/sprites.js` | Sprite loader and animation picker |
| 19 | `js/arena-system.js` | Parallax, platform movement/crumbling, walls, spawns, hazards, map-select screen |
| 20 | `js/touch-ui.js` | Mobile touch controls and overlay buttons |
| 21 | `js/render.js` | Home screen, character select, controls guide, HUD, main draw |
| 22 | `js/main.js` | Starts the loop |

Game loop: 60 fixed updates per second (`step()` in `fighters.js`), drawing every animation frame (`draw()` in `render.js`) with interpolation.

## Adding things
* **New dinosaur:** add it to `ROSTER` (`data.js`), `DINOS` (`dinosaurs.js`), `PERS`, `STY`, `DM`, `DET` (`data.js`), and a sprite entry in `SPRITE_FILES` / `SPR.k` (`sprites.js`) + `atlases.js`. Without sprites it is drawn procedurally.
* **New arena:** add an object to `ARENAS` (`arenas.js`): `p` (platforms), `L` (3 background painters), `fx`, optional `hz` (hazard with `init/step/draw`), `bz` (blast zones). The map-select grid is 4x2 (`cardXY` in `arena-system.js`).
* **New skin / cosmetic:** `SK` and `OTH` arrays in `shop.js`; map a sprite skin in `SPR.skin`.
