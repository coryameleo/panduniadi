# The Lost Light v0.4.0 — Quest Exploration and NPC Dialogue

## Player experience
Each of the three quest houses is now a short adventure, not a one-click question:

1. **Enter the walkable house** from Path of Light.
2. **Search for its object** (a mirror, a scroll/map, or a lantern spark), positioned differently in each room.
3. **Find the object and interact**. A mentor NPC appears on the right side of the room.
4. **Speak with the mentor**, reading a multi-step dialogue between Player and the character.
5. **Answer the objective challenge** (and in House of Self, first select one personal strength without any right/wrong score).
6. If an objective answer is wrong, the player loses up to 10 LP (no heart loss) and gets a remedial mission: **walk out of the house → return to Village of Light → talk with Guardian → return to the mentor → retry**. The mentor will not offer a repeat question until Guardian guidance has been obtained.
7. Earn the existing fragment and LP reward; the next house unlocks. The portal still requires all three fragments.

## Characters, themes and objects
| House | Hidden object | Mentor | Guidance topic | Reward |
|---|---|---|---|---|
| House of Self | Cermin Potensi (central) | Ibu Peri Liora | Strengths, self-awareness, small achievable steps | +60 LP |
| House of Future | Gulungan Peta (west) | Penjaga Nara | Choices, priorities, consequences | +80 LP |
| House of Courage | Percikan Lentera (east) | Ksatria Arga | Resilience, learning strategies and asking for help | +90 LP |
| Sealed Archive | Arsip Rahasia (central) | Pustakawan Senja | Optional school mystery clue | No required quest |

## Learning design
Personal self-reflection responses are **not** graded correct/incorrect or sent to a class room. Only the application question about growth mindset in House of Self has a right/wrong response. Incorrect objective responses unlock hints rather than forcing a dead end.

## Compatibility and state
- Original Quest 01–03, village visual, Balai Desa and player avatar art unchanged.
- Existing Quest 04–06 completion flags and earned LP stay intact on upgrades.
- `houseClues` and `guidanceNeeded` persist with the existing sessionStorage data. Previously completed houses remain complete.
- The fourth house remains an optional narrative discovery.
- Multiplayer movement uses existing house scene identifiers; no new Firebase Rules changes are needed beyond the rules in PR #16. **Firebase Rules must already be deployed manually** for multiplayer to work correctly in Path of Light and new houses.

## Automated checks
- Script syntax validation for `game.js`, `house-interiors.js`, `multiplayer.js` and original visual renderer.
- Simulated House of Self flow passed: no auto-quiz → find mirror → NPC dialogue → ungraded strength choice → wrong application answer → Guardian detour saved.
- Simulated Guardian guidance retrieval and saving tested.
- Simulated House of Future and House of Courage success passed, including LP reward and progress states.
- Manual browser + two-device playtests remain necessary.

## Suggested regression test
Open a saved session after Quest 03, enter House of Self and find the central mirror. Only then does Ibu Peri Liora appear. Talk to her, deliberately answer the second (objective) challenge incorrectly, exit house, travel south to Village of Light and speak with Guardian; return to Liora and answer correctly. Do the same exploration in House of Future (west clue) and House of Courage (east clue), then check that the portal activates at 3/3 fragments. Finally re-open the page and verify no duplicate rewards.
