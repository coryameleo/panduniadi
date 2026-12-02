# The Lost Light v0.5.2 — Village Archive & Guardian Gate

## Why
The Village Archive was only a +10 LP optional hint, and players could cross the northern edge of the starting village even without finishing the relevant village objectives. This made the story inconsistent: the Path of Light portal itself was locked behind three fragments, while the Guardian crossing was unguarded.

## New Chapter I exit requirements
All three village requirements must be satisfied:
1. **Pak Lurah's signature** — complete Village Permit (Quest 02).
2. **Arsip Desa** — inspect the archive on the west side of Balai Desa interior and take the hint (+10 LP once only).
3. **Fragment of Friendship** — complete Mira and Bima's story (Quest 03).

When approaching the northern map boundary without these requirements, the player is returned just south of the Guardian and receives an actionable checklist. To cross north, even after completing all three requirements, the player needs to speak with Guardian once: he celebrates the three required accomplishments and explicitly says to **walk north past him to Path of Light**.

Guardian dialogue before quest 01 remains unchanged. Existing Guardian hint duties (Mira/Bima or the house-quest wrong-answer detour) still take priority, as before.

## Old save migration
- Existing players already in Path of Light or house scenes with a missing required village item are gently returned to the village near Guardian. Their earned LP, quest completions and treasure-hunt progress are retained.
- Already completed Chapter II / SMANCIL sessions are not reset.
- Existing Path of Light saves that had completed all three items receive implicit Guardian approval to prevent needless backtracking.
- The new Guardian permission flag is saved so it is not lost on refresh.

## Checks
- Syntax validation of game JS passes.
- Simulated three missing-condition cases all blocked northern exit and showed correct hint.
- Simulated fully completed village: talking to Guardian grants approval, then northern exit enters Path of Light.
- Simulated old Path of Light save missing the archive: moved to village with LP intact.
- Simulated old Path of Light save with requirements complete: remained in Path of Light.
- Manual real-browser keyboard/touch and two-device multiplayer tests remain necessary.

## No change
Existing house quests 04–06, SMANCIL 07–15, school checkpoint, three endings, Firebase Rules, multiplayer and original village visual remain unchanged. No new Firebase Rules publication required.
