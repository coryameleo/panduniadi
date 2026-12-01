# The Lost Light — Quest 04–06 and Awakening Portal (v0.3.0)

## What's playable
- **Quest 04 — The Mirror of Self** (House of Self): player selects a skill/strength they'd like to grow; all options are valid. One short reflective thought is invited but not recorded or evaluated. +60 LP, Fragment of Self.
- **Quest 05 — Crossroads of Choices** (House of Future): choose a responsible response to conflicting school priorities. A wrong answer gets guidance and up to -10 LP, then retry; correct answer +80 LP, Fragment of Future.
- **Quest 06 — The Courage Trial** (House of Courage): growth-mindset scenario with feedback/retry. A wrong answer gets up to -10 LP; correct answer +90 LP, Fragment of Courage.
- **The Sealed Archive**: optional school-related story clue, not a graded quest.
- **Portal**: sealed while fewer than three fragments are collected; shows **PORTAL ACTIVE** and a glowing effect after Quest 04–06. Interaction reveals a short story teaser. Teleport to SMANCIL is NOT enabled until the school map is ready.

## Rules
- Quest 04–06 unlock after **Quest 03: The Broken Bond**.
- Quest progression is sequential: Self → Future → Courage.
- The original Quest 03 completion no longer triggers early victory/confetti or marks players finished. The real final victory is reserved for Quest 15.
- Completion rewards are applied **once per quest** and progress is saved with the existing session data.
- Existing sessions that already finished Quest 03 can continue directly to Quest 04 without replaying earlier quests.
- Multiplayer now preserves the `path` scene when decoding player positions and supports a total progress scale of 15 quests.
- Leaderboard shows `Quest X/15` while the student is playing.
- No Firebase Rules changes required.

## Playtest checklist
1. Open a saved game which has completed Quest 03, walk north past Guardian.
2. At House of Self, choose any strength, confirm, check +60 LP.
3. Try to enter House of Courage early: it should ask you to complete the previous quest.
4. At House of Future, select a wrong option: lose at most 10 LP and retry; a correct answer should award +80 LP once.
5. At House of Courage, complete the growth-mindset challenge: +90 LP, and the portal should visibly glow.
6. Revisit a completed house: LP should NOT be awarded again.
7. Try the portal before and after collecting three fragments.
8. Refresh/reopen the same browser tab: fragments should restore from sessionStorage.
9. With two students sharing a room, confirm both are visible on Path of Light and progress is displayed on leaderboard.
10. Check the original Guardian, Pak Lurah, Mira/Bima, Balai Desa and room UI.

## Automated checks
- Syntax parsed for all altered JS files.
- Interactive mock DOM integration test passed: Quest 04, Quest 05, Quest 06, saved progression, portal activation and no premature final completion.
- Actual browser and two-device Firebase testing remain necessary.

## Scope
Only current text-based quest interactions are implemented; interiors for the new houses and SMANCIL school map are future work. Village art and original coordinates/collisions are unchanged.

## Classroom pacing
Design target: **30–45 minutes to complete all 15 quests**, followed by **10–15 minutes of teacher-led reflection** in one agreed classroom session; classroom testing will determine whether the timing fits.
