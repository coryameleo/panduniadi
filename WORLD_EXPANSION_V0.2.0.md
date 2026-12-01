# The Lost Light — World Expansion v0.2.0

This build introduces **Path of Light** to the north of the original **Village of Light** without changing its art or the existing Quest 01–03 story logic.

## Player journey
1. From Village of Light, go to Guardian in the north.
2. Continue along the **central northern exit** (x=348–408, y<=50) to enter **Path of Light**.
3. On the new map, find four houses. Stand near the doorway and press **E / Space / INTERACT** to inspect the quest teaser.
4. Travel north to see the **Sealed Portal**. It is a teaser, not an active portal or SMANCIL school map yet.
5. Follow the central road south (x=350–418, y>=490) to return to Village of Light at x=384,y=83.

## Scene map
- Original scene: `village` — unchanged visual renderer, collision rectangles and NPC positions.
- Original interior: `interior` — unchanged.
- New scene: `path` — independent static canvas in `path-world.js`.
- House of Self: Quest 04 placeholder.
- House of Future: Quest 05 placeholder.
- House of Courage: Quest 06 placeholder.
- The Sealed Archive: extra exploration location.
- Portal: present visually, **locked until future quest build**.

## Session + multiplayer
- `scene: 'path'` is restored from existing `sessionStorage` session data.
- Existing `TLLGame.getState()` exposes the player's scene and coordinates; no changes to Firebase configuration or Rules.
- Existing peer renderer filters `p.scene===scene`, so players on different maps do not overlap.
- Existing leaderboard and Quest 03 celebration remain unchanged in this first world-foundation build; the final ending moves to Quest 15 in a later quest-system update.

## Classroom target
Plan for **one class period**: 30–45 minutes of game time for all 15 quests, plus 10–15 minutes for discussion and reflection. This is a design target, not a measured completion time. Individual tasks should be short and varied.

## Testing after merge
- Start new game and restore previous session.
- Talk to Guardian, navigate north and enter Path of Light.
- Walk to **all four house doors**, press E/INTERACT and check the correct message.
- Walk to northern portal, interact and verify it remains locked.
- Walk south and return to original village; finish Quest 01–03 as usual.
- Test two devices in the same room, with both on different maps and on the same map.
- Verify leaderboard, original interior, HP/LP and victory display.
- Check keyboard and on-screen D-pad mobile controls.

## Scope limits
This PR builds the explorable map **only**, not Quest 04–15, SMANCIL map, interiors of new houses or full quest progression. The player can visit the new region before finishing Quest 03 in this foundation build; quest gates will be added deliberately during Quest 04–06 implementation.
