# Dino Brawl - Ultimate Extinction

A 2D dinosaur platform fighter for the browser (inspired by Brawlhalla / Smash style combat, with an original cast, art and maps). Plain HTML5 + JavaScript: **no installation, no build step**.

**Features:** 6 dinosaurs (T-Rex, Velociraptor, Triceratops, Stegosaurus, Pteranodon, Ankylosaurus) with pixel-art sprite sheets, 12 cosmetic skins, 2 weapons each, light/heavy/special attacks in up/down/side directions, double jump, dodge, wall climbing and wall jump, 8 arenas with hazards, bots (Easy/Normal/Hard), 2-4 local players, controller and touch support, Dinocoin shop and daily challenges, profile and stats, customisable controls, optional Google sign-in / cloud save / online rooms.

---------------------------------------------------------------------

## 1. Run it on Windows with Visual Studio Code (recommended)

1. Install **Visual Studio Code**: <https://code.visualstudio.com/> and a modern browser (Chrome, Edge or Firefox - not Internet Explorer).
2. Unzip the download (right-click the ZIP -> **Extract All...**), for example to `C:\Games\dino-brawl`.
3. Start VS Code -> **File -> Open Folder...** -> choose the `dino-brawl` folder (the one that contains `index.html`).
4. VS Code may ask *"Do you want to install the recommended extensions?"* -> click **Install**. (Otherwise: click the Extensions icon on the left, search for **Live Server** by *Ritwick Dey*, click **Install**.)
5. In the file list open **index.html**, then click **Go Live** in the bottom-right corner of VS Code (or right-click `index.html` -> **Open with Live Server**).
6. Your browser opens at `http://127.0.0.1:5500/index.html` - the game is running. Click **PLAY vs BOT** to start (the first click also enables sound).

Editing any file in VS Code and saving reloads the game automatically.

### Other ways to start the game
| Method | How | Notes |
|---|---|---|
| Double-click | Open `index.html` | Works for offline play. Google sign-in and online rooms will not work from a `file://` page. |
| `start-game.bat` | Double-click it | Needs Python (<https://www.python.org/downloads/>, tick *Add Python to PATH*). Starts a server and opens `http://localhost:8000`. |
| VS Code terminal | **Terminal -> New Terminal**, then `py -m http.server 8000` | Open `http://localhost:8000`. Stop with Ctrl+C. |
| VS Code task | **Terminal -> Run Task... -> Start local server** | Same as above. |

---------------------------------------------------------------------

## 2. Controls

| Action | Player 1 | Player 2 | Controller | Touch |
|---|---|---|---|---|
| Move | A / D | Left / Right | Stick or D-pad | Left stick |
| Jump (press again in the air = double jump) | W or Space | Up (or Num 0) | A | JUMP button / flick stick up |
| Drop through a thin platform | S (tap) | Down (tap) | Stick down | Flick stick down |
| Light attack | J | , (comma) | X | LIGHT |
| Heavy attack | K | . (full stop) | Y | HEAVY |
| Special attack | L | / | B | SPECIAL |
| Dodge | Left Shift | Right Shift | RB / RT | DODGE |
| Grab / throw a crate | E | ' (apostrophe) | LB / LT | GRAB |

* **Aim attacks:** hold **W/Up** (or **S/Down**) while pressing an attack for **up / down** attacks (launcher, ground sweep, air stomp).
* **Wall climbing:** in the air, press toward the main platform's side wall to cling, hold **Up** to climb and pull yourself onto the platform, jump away from the wall for a **wall jump**.
* **Pause:** **P** or **Esc** (offline matches). Press Esc again to quit to the menu.
* **Character select:** P1 uses A/D to change dinosaur and S for weapon; P2 uses Left/Right and Down. W / Up or the **Map** button opens the arena grid. Enter or **FIGHT!** starts.
* **Change keys:** home screen -> gear icon -> click a key box and press the new key. Saved on this device.
* A controller works as soon as you press a button once. Controller 1 = Player 1, controller 2 = Player 2.

## 3. Game modes
* **PLAY vs BOT** (1v1), **2 Players**, **2v2**, **Free-for-all** (up to 4). The **Bots** button cycles Easy / Normal / Hard.
* **Online** (needs setup, section 4): create a room, join with a 5-letter code, or quick match.
* **Hazards ON/OFF** (select screen and map screen) - switch off for competitive play. Hazards are always off in online matches.
* After 90 seconds a match enters overtime (damage rises, walls get slippery) so it always ends.

## 4. Optional: Google sign-in, cloud save and online play
Everything else works without this. The game must be opened through a web address (Live Server / `start-game.bat`), not by double-clicking.

1. Create a free project at <https://supabase.com>.
2. In Supabase: **SQL Editor -> New query**, paste the contents of `supabase/schema.sql`, click **Run**.
3. **Project Settings -> API**: copy the **Project URL** and the **anon public** key. Paste them into `js/config.js`. (Never use the `service_role` key.)
4. Google login: <https://console.cloud.google.com> -> create a project -> **APIs & Services -> Credentials -> Create credentials -> OAuth client ID -> Web application**. In Supabase go to **Authentication -> Providers -> Google**, switch it on, copy the **Callback URL** it shows into Google's *Authorised redirect URIs*, then paste Google's Client ID and Secret back into Supabase. (Google will first ask you to set up an OAuth consent screen - external, add your email as a test user.)
5. Supabase **Authentication -> URL Configuration**: add `http://127.0.0.1:5500` and `http://localhost:5500` (and later your web address) to **Redirect URLs**.
6. Reload the game. **Profile** now shows *Sign in with Google*; **Online** shows rooms and quick match. Online rooms need no table - they use Supabase Realtime.

## 5. Files
```
dino-brawl/
  index.html            page layout and script load order
  start-game.bat        Windows helper that starts a local server
  css/style.css         all styling
  js/                   game code (22 files, see docs/ARCHITECTURE.md)
  assets/sprites/       12 sprite-sheet PNGs (6 dinosaurs x 2 skins)
  assets/favicon.svg
  docs/                 ARCHITECTURE.md, SPRITE_FORMAT.md
  supabase/schema.sql   database table for cloud save
  .vscode/              recommended extension, Live Server and task settings
```
There are **no other external assets**: music and sound effects are generated in the browser, backgrounds and platforms are drawn by code, fonts are system fonts. The only external file the game can load is the Supabase library (`cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4`), and only if you fill in `js/config.js`.

## 6. Good to know
* **Browsers:** needs a recent browser (Chrome/Edge 105+, Firefox 110+, Safari 16+) - the menu layout uses CSS container units.
* **Saved data** (profile, Dinocoins, skins, key bindings, hazard setting) is stored in your browser's `localStorage` for the address you use. Opening the game from a different address (`5500` vs `8000`, or `file://`) starts with fresh data.
* **Not server-checked:** Dinocoins and stats are saved in the browser, so they can be edited by the player. Cloud save does not validate rewards.
* **Skins with sprite sheets:** Lava Rex, Cyber Raptor, Golden Triceratops, Frozen Stegosaurus, Neon Pteranodon, Bone Armor Ankylosaurus (plus the default look of every dinosaur). The other shop skins (Skeleton Rex, Neon Raptor, Crystal Triceratops, Lava Stegosaurus, Golden Pteranodon, Neon Ankylosaurus) are drawn procedurally by `js/animation.js`.
* The weapons are shown as part of the animation only for the T-Rex's bone; other weapon choices change stats but are not drawn on the sprite sheets.
* The sprite sheets were generated by a script that is not part of this package. They are ordinary PNGs - see `docs/SPRITE_FORMAT.md` to replace or edit them.

## 7. Troubleshooting
* **Blank/black game:** press **F12** -> *Console* and read the red error. Make sure the whole folder was extracted (not run from inside the ZIP) and `assets/sprites` exists.
* **No sound:** browsers block sound until you click once. Use the speaker icon on the home screen to mute/unmute music.
* **Dinosaurs look different from the preview:** the sprite files failed to load; check `assets/sprites/...` paths and the Console.
* **Google button does nothing / online says "cloud not connected":** `js/config.js` is empty or the page was opened with `file://`.
* **Play on a phone:** put the PC and phone on the same Wi-Fi, run with Live Server, open `http://<your-PC-IP>:5500` on the phone (touch controls appear automatically; rotate to landscape).
* **Publish it:** the folder is a static website - drag it onto <https://app.netlify.com/drop> or enable GitHub Pages. Add the final address to Supabase *Redirect URLs* if you use sign-in.
