# The Lost Light v0.4.1 — Three-altar treasure hunts

## Problem solved
Players could previously find a brightly labeled MIRROR/SCROLL/SPARK immediately upon entering each room. This made the interior exploration feel like a formality rather than a puzzle.

## New discovery loop
1. Enter the house. Item remains hidden and **cannot be collected directly**.
2. Explore the room and find a small note near the entrance (roughly x=276,y=396).
3. Read a short riddle. There are three unlabelled runic altars in the room, marked by **crescent moon, star, leaf**.
4. Approach a rune and use INTERACT. Picking a rune before reading the note gives a nudge back to the note.
5. A wrong symbol gives narrative feedback. After **two mistakes**, a clearer context hint appears. No LP or heart penalties for the exploration puzzle.
6. The correct rune reveals the hidden item and summons the mentor NPC. Talk to the NPC and finish the existing learning challenge.
7. If an objective learning answer is wrong, the existing Guardian detour still applies.

## Room differences
| Location | Riddle theme | Right altar | Hidden item |
|---|---|---|---|
| House of Self | Nighttime light and individual strengths | Crescent moon | Cermin Potensi |
| House of Future | Growing possibilities and responsible choices | Leaf | Gulungan Peta |
| House of Courage | A little light that guides forward | Star | Percikan Lentera |
| Sealed Archive (optional) | When the sun goes home | Crescent moon | Arsip Rahasia |

The puzzle requires **reading and comparing clues**, not pixel-perfect searching. Targets have a forgiving interaction radius and the hints ensure players do not get stuck indefinitely. Target treasure-hunt duration: 1–3 minutes per house (design estimate; actual classroom testing needed).

## Backward compatibility
- Previous session state `houseClues` remains respected: players who previously found their items do not lose progress.
- New `huntNotes` and `huntTries` flags persist in the existing local session.
- All quest rewards, sequence, Guardian hint detour, Village art, multiplayer and Firebase Rules remain unchanged.
- No additional Firebase deployment for this PR. Existing scene Rules from PR #16 must have been published separately if multiplayer is used.

## Test coverage
Automated simulated in-game interaction for all three required houses passed: premature altar attempt, note read, incorrect altar, stronger hint after second mistake, correct altar, mentor dialogue, quest completion, reward exactly once, persistence. JavaScript syntax also parsed successfully. Manual mouse/keyboard/touch and two-device Firebase playtests remain recommended.

## Manual playtest
Merge PR, refresh GitHub Pages, then use a new Quest 04 state or a student who has not found the room item. Approach the note, examine the symbols, choose an incorrect one twice, then decode the riddle. Repeat with the other two houses. Try exiting and re-entering to confirm the note and clue progress restore.
