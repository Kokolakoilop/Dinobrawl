# Sprite sheet format

Every dinosaur has two transparent PNG sheets (default skin + one cosmetic skin) in `assets/sprites/<dinosaur>/`.

* Cell size: **224 x 224 px**, up to 12 frames per row, one animation per row (row numbers start at 0).
* All dinosaurs face **right**. The sprite is drawn at its feet anchor, **(88, 200)** inside each cell, so every frame lines up.
* The layout of each sheet is described in `js/atlases.js` (`SPRITE_ATLAS`).
* Normal animation entry: `[row, frameCount, fps]`. Attack entry: `[row, windupFrames, strikeFrames, recoveryFrames]`.
* The game picks the frame from the fighter state in `js/sprites.js` (`sAnim`). Attack frames are matched to the real hit timing (wind-up, strike, recovery).
* To replace art: draw new frames with the same cell size/anchor and row order, overwrite the PNG, keep the atlas numbers (or update `js/atlases.js`).
* Scale in game is set per dinosaur in `SPR.k` (`js/sprites.js`).

## T-Rex

Files: `trex/trex_default.png`, `trex/trex_lava.png`

| Row | Animation | Frames | Notes |
|---|---|---|---|
| 0 | idle | 6 | 8 fps |
| 1 | walk | 8 | 10 fps |
| 2 | run | 8 | 14 fps |
| 3 | jump | 3 | 10 fps |
| 4 | double_jump | 4 | 14 fps |
| 5 | fall | 3 | 8 fps |
| 6 | land | 3 | 12 fps |
| 7 | dodge | 5 | 16 fps |
| 8 | wall_cling | 2 | 4 fps |
| 9 | wall_climb | 6 | 10 fps |
| 10 | wall_jump | 4 | 12 fps |
| 11 | hit | 2 | 10 fps |
| 12 | knockback | 4 | 12 fps |
| 13 | side_light | 7 | wind-up 2 / strike 2 / recovery 3 |
| 14 | side_heavy | 10 | wind-up 4 / strike 2 / recovery 4 |
| 15 | side_special | 11 | wind-up 4 / strike 3 / recovery 4 |
| 16 | up_light | 7 | wind-up 2 / strike 2 / recovery 3 |
| 17 | up_heavy | 10 | wind-up 4 / strike 2 / recovery 4 |
| 18 | up_special | 11 | wind-up 4 / strike 3 / recovery 4 |
| 19 | down_light | 7 | wind-up 2 / strike 2 / recovery 3 |
| 20 | down_heavy | 10 | wind-up 4 / strike 2 / recovery 4 |
| 21 | down_special | 11 | wind-up 4 / strike 3 / recovery 4 |

## Velociraptor

Files: `velociraptor/velociraptor_default.png`, `velociraptor/velociraptor_cyber.png`

| Row | Animation | Frames | Notes |
|---|---|---|---|
| 0 | idle | 6 | 9 fps |
| 1 | walk | 8 | 12 fps |
| 2 | run | 8 | 16 fps |
| 3 | jump | 3 | 10 fps |
| 4 | double_jump | 4 | 14 fps |
| 5 | fall | 3 | 8 fps |
| 6 | land | 3 | 12 fps |
| 7 | dodge | 5 | 18 fps |
| 8 | wall_cling | 2 | 4 fps |
| 9 | wall_climb | 6 | 12 fps |
| 10 | wall_jump | 4 | 12 fps |
| 11 | hit | 2 | 10 fps |
| 12 | knockback | 4 | 12 fps |
| 13 | side_light | 7 | wind-up 2 / strike 2 / recovery 3 |
| 14 | side_heavy | 10 | wind-up 4 / strike 2 / recovery 4 |
| 15 | side_special | 11 | wind-up 4 / strike 3 / recovery 4 |
| 16 | up_light | 7 | wind-up 2 / strike 2 / recovery 3 |
| 17 | up_heavy | 10 | wind-up 4 / strike 2 / recovery 4 |
| 18 | up_special | 11 | wind-up 4 / strike 3 / recovery 4 |
| 19 | down_light | 7 | wind-up 2 / strike 2 / recovery 3 |
| 20 | down_heavy | 10 | wind-up 4 / strike 2 / recovery 4 |
| 21 | down_special | 11 | wind-up 4 / strike 3 / recovery 4 |

## Triceratops

Files: `triceratops/triceratops_default.png`, `triceratops/triceratops_gold.png`

| Row | Animation | Frames | Notes |
|---|---|---|---|
| 0 | idle | 6 | 8 fps |
| 1 | walk | 8 | 10 fps |
| 2 | run | 8 | 13 fps |
| 3 | jump | 3 | 10 fps |
| 4 | double_jump | 4 | 14 fps |
| 5 | fall | 3 | 8 fps |
| 6 | land | 3 | 12 fps |
| 7 | dodge | 5 | 16 fps |
| 8 | wall_cling | 2 | 4 fps |
| 9 | wall_climb | 6 | 10 fps |
| 10 | wall_jump | 4 | 12 fps |
| 11 | hit | 2 | 10 fps |
| 12 | knockback | 4 | 12 fps |
| 13 | side_light | 7 | wind-up 2 / strike 2 / recovery 3 |
| 14 | side_heavy | 10 | wind-up 4 / strike 2 / recovery 4 |
| 15 | side_special | 11 | wind-up 4 / strike 3 / recovery 4 |
| 16 | up_light | 7 | wind-up 2 / strike 2 / recovery 3 |
| 17 | up_heavy | 10 | wind-up 4 / strike 2 / recovery 4 |
| 18 | up_special | 11 | wind-up 4 / strike 3 / recovery 4 |
| 19 | down_light | 7 | wind-up 2 / strike 2 / recovery 3 |
| 20 | down_heavy | 10 | wind-up 4 / strike 2 / recovery 4 |
| 21 | down_special | 11 | wind-up 4 / strike 3 / recovery 4 |

## Stegosaurus

Files: `stegosaurus/stegosaurus_default.png`, `stegosaurus/stegosaurus_ice.png`

| Row | Animation | Frames | Notes |
|---|---|---|---|
| 0 | idle | 6 | 7 fps |
| 1 | walk | 8 | 9 fps |
| 2 | run | 8 | 12 fps |
| 3 | jump | 3 | 10 fps |
| 4 | double_jump | 4 | 14 fps |
| 5 | fall | 3 | 8 fps |
| 6 | land | 3 | 12 fps |
| 7 | dodge | 5 | 16 fps |
| 8 | wall_cling | 2 | 4 fps |
| 9 | wall_climb | 6 | 9 fps |
| 10 | wall_jump | 4 | 12 fps |
| 11 | hit | 2 | 10 fps |
| 12 | knockback | 4 | 12 fps |
| 13 | side_light | 7 | wind-up 2 / strike 2 / recovery 3 |
| 14 | side_heavy | 10 | wind-up 4 / strike 2 / recovery 4 |
| 15 | side_special | 11 | wind-up 4 / strike 3 / recovery 4 |
| 16 | up_light | 7 | wind-up 2 / strike 2 / recovery 3 |
| 17 | up_heavy | 10 | wind-up 4 / strike 2 / recovery 4 |
| 18 | up_special | 11 | wind-up 4 / strike 3 / recovery 4 |
| 19 | down_light | 7 | wind-up 2 / strike 2 / recovery 3 |
| 20 | down_heavy | 10 | wind-up 4 / strike 2 / recovery 4 |
| 21 | down_special | 11 | wind-up 4 / strike 3 / recovery 4 |

## Pteranodon

Files: `pteranodon/pteranodon_default.png`, `pteranodon/pteranodon_neon.png`

| Row | Animation | Frames | Notes |
|---|---|---|---|
| 0 | idle | 6 | 8 fps |
| 1 | walk | 8 | 12 fps |
| 2 | run | 8 | 16 fps |
| 3 | jump | 3 | 10 fps |
| 4 | double_jump | 4 | 14 fps |
| 5 | fall | 3 | 8 fps |
| 6 | land | 3 | 12 fps |
| 7 | dodge | 5 | 16 fps |
| 8 | wall_cling | 2 | 4 fps |
| 9 | wall_climb | 6 | 12 fps |
| 10 | wall_jump | 4 | 12 fps |
| 11 | hit | 2 | 10 fps |
| 12 | knockback | 4 | 12 fps |
| 13 | side_light | 7 | wind-up 2 / strike 2 / recovery 3 |
| 14 | side_heavy | 10 | wind-up 4 / strike 2 / recovery 4 |
| 15 | side_special | 11 | wind-up 4 / strike 3 / recovery 4 |
| 16 | up_light | 7 | wind-up 2 / strike 2 / recovery 3 |
| 17 | up_heavy | 10 | wind-up 4 / strike 2 / recovery 4 |
| 18 | up_special | 11 | wind-up 4 / strike 3 / recovery 4 |
| 19 | down_light | 7 | wind-up 2 / strike 2 / recovery 3 |
| 20 | down_heavy | 10 | wind-up 4 / strike 2 / recovery 4 |
| 21 | down_special | 11 | wind-up 4 / strike 3 / recovery 4 |

## Ankylosaurus

Files: `ankylosaurus/ankylosaurus_default.png`, `ankylosaurus/ankylosaurus_bone.png`

| Row | Animation | Frames | Notes |
|---|---|---|---|
| 0 | idle | 6 | 7 fps |
| 1 | walk | 8 | 9 fps |
| 2 | run | 8 | 12 fps |
| 3 | jump | 3 | 10 fps |
| 4 | double_jump | 4 | 14 fps |
| 5 | fall | 3 | 8 fps |
| 6 | land | 3 | 12 fps |
| 7 | dodge | 5 | 16 fps |
| 8 | wall_cling | 2 | 4 fps |
| 9 | wall_climb | 6 | 9 fps |
| 10 | wall_jump | 4 | 12 fps |
| 11 | hit | 2 | 10 fps |
| 12 | knockback | 4 | 12 fps |
| 13 | side_light | 7 | wind-up 2 / strike 2 / recovery 3 |
| 14 | side_heavy | 10 | wind-up 4 / strike 2 / recovery 4 |
| 15 | side_special | 11 | wind-up 4 / strike 3 / recovery 4 |
| 16 | up_light | 7 | wind-up 2 / strike 2 / recovery 3 |
| 17 | up_heavy | 10 | wind-up 4 / strike 2 / recovery 4 |
| 18 | up_special | 11 | wind-up 4 / strike 3 / recovery 4 |
| 19 | down_light | 7 | wind-up 2 / strike 2 / recovery 3 |
| 20 | down_heavy | 10 | wind-up 4 / strike 2 / recovery 4 |
| 21 | down_special | 11 | wind-up 4 / strike 3 / recovery 4 |

