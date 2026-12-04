# The Lost Light — Mobile UI Revision v0.5.4

## Goal
Ensure the game is legible and touch-friendly on mobile phones. Quest and input controls must not cover doors, NPCs, labels or game exploration.

## Implemented
- Reorganized the in-game HUD into two header rows: **title and username at top-left**, **quest tracker at top-right**, then hearts/LP/leaderboard/teacher access below.
- Moved the quest tracker out of the canvas. It displays the active quest title plus a **specific next-step hint**.
- Moved **Interact** out of the canvas into an external controls row next to the D-pad. Interact is compact (minimum 44px+ touch area); D-pad retains accessible touch targets.
- Removed the previous top-left and bottom-right canvas overlays, freeing the map and door art.
- Dynamic quest guidance and soft pulse highlights follow Guardian, Balai Desa, Mira/Bima, Archives, house entry, clues, the village return road, portal and school quest waypoints.
- Responsive CSS covers narrow portrait phones (including widths around 320px), general small screens (up to 720px), short landscape viewports, and pointer-fine desktop layouts. Canvas remains width-responsive with original 768x528 source dimensions.
- No changes to quest resolution, rewards, death/checkpoints, score calculation, sync, Firebase Rules, story, scenes, or visual game assets.

## Verification completed before PR
- JavaScript syntax: PASS.
- Mocked game boot/scene draw and quest tracker for eight conditions: first Guardian, Pak Lurah, mandatory Village Archive, Mira-Bima, House of Self entry, indoor house note, SMANCIL gate and Ruang Guru/BK. **8/8 passed**.
- HTML structure: exactly one questBox, questHint, questTracker, interact, dpad and canvas. Interact and D-pad are outside the canvas area; old overlay markup has been removed.
- CSS structural checks: 179 open and 179 close braces, breakpoints for 720px, 365px, short landscape and desktop.
- Verified no changes to visual.js, multiplayer.js, firebase.rules.json, path-world.js or school-world.js compared with main.

## Browser/mobile acceptance testing after merge
1. Open on iPhone/Android portrait and landscape. Confirm tracker header remains readable and **does not overlap the play area**.
2. Confirm **Interact** and D-pad are below the canvas and do not cover the house entrances or NPCs, with comfortable tap targets.
3. Start Quest 01, confirm Guardian objective and pulse highlight appear near the tree at the north of Village.
4. Progress into Balai Desa, Path of Light, a house interior and SMANCIL; verify the HUD objective changes correctly and targets are highlighted.
5. Confirm keyboard (WASD/arrows, E/Space), touch D-pad and Interact all work as before.
6. Test a joined multiplayer room, leaderboard open, finishing quest, score synchronization and session restore.

Live phone browser screenshots and physical device interaction have **not yet been tested** in this coding environment; only code-level and mocked integration checks were run.
