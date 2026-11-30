# The Lost Light

Educational Adventure RPG for SMA — **prototype v0.0.1**.

## Play
Open `index.html` in your browser or deploy via GitHub Pages. No dependencies are required.

- Enter a nickname and choose one of eight simple avatars.
- Walk using WASD/arrow keys or touch directional controls.
- Approach NPCs and use E/Space/INTERACT.
- Speak to Guardian, then Pak Lurah; answer two BK questions to earn a Light Fragment.
- Click the key icon for the **local teacher demo** (demo PIN: `1234`).
- Edit the first question locally or export local results as CSV (opens in Excel).

## Current limitations
This is a **single-player vertical-slice prototype**, not a production classroom game. Online multiplayer, teacher authentication, room controls, cloud question publishing, class analytics, final pixel art assets, sound, and school map are not implemented yet.

The PIN is visible in source code and **is not secure authentication**. Never store sensitive student answers in this demo. Data stays in browser localStorage; clearing it can erase saved settings. CSV export is not a native XLSX file.

## Development
Changes are prepared on `dev/the-lost-light-v0.0.1` for review before merging into `main`.
