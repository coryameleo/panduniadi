# Village Visual Remaster v0.1.0a

This update is **visual-only** and keeps the current playable build intact.

## What changes
- Adds an original procedural pixel-art renderer for the existing village canvas.
- Replaces the background visuals with textured grass, cobblestone, terracotta-roof cottages, shrubs, flower beds and an illuminated central tree.
- Keeps the **same canvas dimensions (768 x 528)** and the **exact house and NPC coordinates** from the original renderer.
- Uses a cached offscreen canvas for the background: the decorative scene is drawn once, then blitted each frame.
- Keeps the previous canvas background renderer as a fallback if the visual module is unavailable.

## What stays untouched
- Quest dialogue, questions, answers, difficulty, Light Points, penalties and hearts
- Guardian, Pak Lurah, Mira and Bima interactions
- Building entrances, interiors, collisions and movement speed
- Multiplayer, room IDs, Firebase configuration and Realtime Database Rules
- Leaderboard, victory screen, nickname, avatars and teacher demo

## Visual QA after merge
1. Open the village on desktop and on a phone. Compare readability, contrast and frame pacing.
2. Walk to Guardian; finish Pak Lurah and The Broken Bond.
3. Enter and exit Balai Desa at the **same position as before**.
4. Join the same room from two devices; ensure both can see one another.
5. Check the leaderboard and ending. No Firebase Rules update is needed.

## Limitations
- This is the **first art pass**, not the full hand-painted tileset from the moodboard.
- Existing characters and Balai Desa interior still use their previous drawings.
- No new map areas, quests or music are added in this patch.
- JavaScript syntax and the separation of gameplay from the rendering change were checked. Live browser playtesting has not yet been completed.
