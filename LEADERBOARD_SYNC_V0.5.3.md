# The Lost Light v0.5.3 — Hall of Light final-score synchronization

## Reported symptom
A completed student sees **995 Light Points** and the Pelopor Cahaya ending, but the online Hall of Light shows **320 LP, Quest 3/15 · Dalam proses**, with a flickering leaderboard.

## Underlying separation
- The victory panel uses current local game state (for example 995 LP).
- Hall of Light in a connected room reads Firebase Realtime Database standings (for example a stale 320 LP record).
- The previous client sent standing updates without waiting for an acknowledgment, and suppressed repeat submissions. Failed uploads could silently leave Firebase at Quest 3.
- The GitHub repository currently includes Firebase rules permitting progress up to 15 and school scene presence, but **the actual Firebase Console rules may differ**; we have not inspected live deployment. A deployed rule that only permits progress <=3 would reject later uploads. Merging a PR does **not** deploy database rules.
- Recreating all leaderboard rows on every update can cause flickering.

## Fix
1. The player's own row in Hall of Light reflects the current local game state while online standings are catching up. It is marked as pending when Firebase hasn't confirmed the score; this does **not** claim the server accepted it.
2. Standings writes are serialized and the latest state rechecked. The final submission is awaited; rejected writes are retried on subsequent sync attempts, with an explicit error instead of pretending they succeeded.
3. The scoreboard does not rebuild identical rows on each event, reducing flashing/flickering.
4. A visible message distinguishes **local pending** from **confirmed synchronization**.

## Firebase Rules — required verification
In **Firebase Console → Realtime Database → Rules**, verify that the active rules match the repository's current firebase.rules.json, particularly:
- rooms/$room/standings/$uid/progress: newData is a number between 0 and **15** (not 3).
- rooms/$room/players/$uid/scene: accepts village, interior, path, house-self, house-future, house-courage, house-mystery and school.
- Anonymous authenticated client is permitted to write only its own uid standings/presence.

**Publish** corrected Rules in Firebase Console if they differ. Updating just GitHub is insufficient. The actual cause of a rejected server write must be verified using an error message / live rules before calling it confirmed.

## Test checklist
- Finish Quest 15 in a joined room. Victory score and own leaderboard row should match; own row shows Quest selesai.
- Wait for Firebase confirmation and check the pending status disappears.
- Open the room from a *different account/device* to confirm other players also see the final LP (local overlay alone is not enough).
- Temporarily simulate a denied write / broken connection: local score stays correct, sync warning is shown, and no false online confirmation is claimed.
- Recover connection or correct Firebase Rules and check that uploads are retried.
- Observe leaderboard on mobile for flickering when score changes.
- Ensure unrelated participant scores stay server-reported.

## Automated verification
- JavaScript syntax passes for altered scripts.
- Mocked UI test confirmed: local 995 LP / 15/15 finished overlays stale Firebase 320 LP / 3/15 for the same uid; another player's 330 LP remains unchanged; rows are not recreated for identical state; pending/confirmed states render distinctly.
- Full live Firebase multiplayer test remains necessary.
