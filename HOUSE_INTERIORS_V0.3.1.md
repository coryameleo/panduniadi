# House Interior Exploration — v0.3.1

## Player flow
1. From Path of Light, approach the door of **House of Self**, **House of Future**, **House of Courage**, or **The Sealed Archive**.
2. Press **E / Space / INTERACT**. The player transitions to a dedicated **walkable interior**, not directly to a quest modal.
3. Walk north to the illuminated **quest object** and press INTERACT. The original Quest 04–06 (or the optional Archive clue) appears. All existing rewards/progression and sequential quest unlock rules are retained.
4. Walk south to the **EXIT** and press INTERACT. The player returns to the same house door on Path of Light.
5. House scenes and the outdoor return location are saved in sessionStorage for browser-tab restoration.

## Scope
- Adds independent `house-interiors.js` scene visuals and explicit per-room collision data.
- Does NOT change existing Village of Light art, Balai Desa interior, the three quiz/quest scripts, rewards, HP/LP or the portal unlock requirements.
- Houses share a clear accessible layout with four different colors, props, names and quest-object appearances.
- Multiplayer recognizes each room independently (house-self, house-future, house-courage, house-mystery). Players within the same room see one another; players in other scenes do not overlap.

## IMPORTANT: Deploy Firebase Rules
The previous committed `firebase.rules.json` was **stale**: it only allowed `village` and `interior` for player presence, and only allowed progress <=3 in standings, even after world expansion. This PR updates the rule definitions to allow `path` and the four house scenes and to allow quest progress <=15.

**The rules file does not auto-deploy to Firebase when this GitHub PR is merged.** In Firebase Console → Realtime Database → Rules, replace/publish the current rules with the updated `firebase.rules.json` from this PR (or deploy using Firebase CLI if configured). Until the Rules are published, server-side multiplayer writes for Path of Light and the new rooms may be rejected.

## Verification
- JS syntax pass for game, quest houses, path world, multiplayer and original visual.
- Simulated UI journey: interact outside → house scene (no immediate quiz) → move to interior quest object → Quest 04 completion and persistence → exit → Path of Light → second house → session persistence. All passed.
- Manual browser playtest still required: all four houses, mobile movement, collisions, multiplayer with two devices, old saved sessions, and teacher overlay.
