# The Lost Light — Kenney Tiny Town Visual Pass v0.1.0b

## Source and license
- Asset pack: **Tiny Town 1.1** by Kenney (11 January 2023).
- License: **Creative Commons Zero (CC0)**: https://creativecommons.org/publicdomain/zero/1.0/
- Author website: https://kenney.nl/
- Source: user-provided `kenney_tiny-town.zip`.
- Optimized atlas: `assets/kenney-tiny-town-atlas.png` (64 selected original 16x16 tiles from the packed tilesheet, combined into an 8x8 sheet; 2.4 KB).
- The atlas includes original transparent assets. The custom arrangement and composition are created for this game.

## Implementation (visual-only)
- `kenney-visual.js` draws a static village scene once to an offscreen 768x528 canvas, using the original pixel tiles.
- It is loaded **after** existing `visual.js` and **before** existing `game.js` using deferred scripts.
- Only `window.TLLVisual.drawVillage` is replaced after the Kenney atlas has loaded successfully.
- If the atlas fails to load, `visual.js` remains active, so the game retains the previous Village design.
- Houses stay at the current coordinates, and entrance cues remain near the original Balai Desa interaction point. Other objects are decorative only.
- No new network service, npm package or Firebase Rules needed.

## Explicitly unchanged
- `game.js`, collision rectangles, map dimensions and world coordinates.
- Guardian, Pak Lurah, Mira, Bima, quest logic, penalties and scoring.
- Controls, HP, leaderboard, confetti, Firebase multiplayer and room sync.
- Building interiors, avatars, NPC character sprites and teacher demo.

## QA after merge
1. Verify original Kenney graphics load (green trees, earth paths, house walls and windows).
2. From the starting position, find Guardian and complete Quest 01.
3. Enter and leave Balai Desa and answer Pak Lurah questions.
4. Talk to Mira and Bima and trigger the end screen.
5. Join one room with phone and laptop; compare each other's positions.
6. Confirm leaderboard values and collision have not changed.
7. Check mobile visual legibility. If visuals do not appear, refresh the page.

The code and asset integrity have been checked, but real-device browser testing remains necessary. This is the **first Kenney pass**; future versions can refine building roofs and sprite layering.
