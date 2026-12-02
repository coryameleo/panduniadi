# The Lost Light v0.5.0 — Chapter II: SMAN 1 Cilegon

## Source of map
The SMANCIL campus schematic is adapted from the user's uploaded *Denah Ruang Asesmen Sumatif Akhir Semester (SAS), Tahun Pelajaran 2026/2027, Lantai Bawah* photograph. It is condensed for gameplay, not an architectural reproduction or emergency/safety plan.

The game map depicts the overall placement of the aula and perpustakaan in the west, central courtyard and lapangan, gardens, canteen and eastern classroom cluster, and teacher room in the south/east area. The individual room labels from the source are represented in a compressed layout. **No interior scenes are yet attached to all individual campus rooms.** Quest interactions happen outdoors at reachable waypoints next to their landmark buildings.

School entrance: south gate, at the bottom of the map. Quest 07 shows a personalized **"Selamat datang di SMAN 1 Cilegon, [nickname]!"** reveal.

## Nine quest beats (07–15)
| Quest | Landmark | Focus | Interaction |
|---|---|---|---|
| 07 The Familiar Gate | Gerbang Utama | Chapter reveal | NPC dialogue |
| 08 Echoes in the Courtyard | Lapangan Tengah | Bullying, supporting a classmate | **Branch 1** |
| 09 The Quiet Shelf | Perpustakaan | Ruminasi/self-talk | Objective scenario |
| 10 Crossroads at the Canteen | Kantin | Peer pressure | Objective scenario |
| 11 A Moment to Breathe | Koridor Timur | Emotional regulation/help | **Branch 2** |
| 12 The Clock and the Desk | Koridor Barat | Time management | Objective scenario |
| 13 Digital Shadows | Taman Tengah | Cyberbullying and digital ethics | Objective scenario |
| 14 The Counseling Key | Ruang Guru / BK | Support networks and choice | **Branch 3** with Pak Pandu |
| 15 The Last Light | Lapangan Tengah | Final story synthesis | Story ending + leaderboard |

The user selected eight anchor locations: Gerbang, Lapangan, Kantin, Ruang Guru/BK, Koridor Timur, Koridor Barat, Perpustakaan, and Taman Tengah. Quest 08 and Quest 15 intentionally both happen at the lapangan.

## Three distinct story endings
Decisions in Quests 08, 11 and 14 build toward **Jembatan Empati**, **Penjaga Kesadaran**, or **Pelopor Cahaya**. The dominant choice type determines the ending; in an exact three-way tie, the final conversation at Quest 14 resolves the outcome. These are paths for narrative discussion, not personality diagnoses, scores, or moral rankings. Wrong answers only apply to objective scenario questions.

## Permanent portal checkpoint
After Quest 06 and the three fragments, the portal now opens to SMANCIL.
- The fantasy Chapter I quest progress and fragments are preserved.
- Students entering school get a personalized welcome plus checkpoint explanation.
- Wrong *objective* choices subtract one heart and up to 10 LP; players may retry while hearts remain.
- On zero hearts in Chapter II, a clear message offers **Jump to SMANCIL Portal**. The school run resets to Quest 07 with five hearts; no need to replay Quest 01–06.
- Score resets to the exact score recorded when first entering the SMANCIL portal. This prevents school LP farming or repeated-penalty accumulation across attempts.
- Personal branching choices do not reduce hearts.

## Implementation details
- New standalone canvas scene `school-world.js`, alongside the current village and houses. Original art and village layout unchanged.
- Chapter plot data and three endings in `school-chapter.js`; objective correct answers and teacher script are *prototype defaults*, not fixed BK syllabus.
- Saves school progress, choices, checkpoint LP, ending, hearts and attempt number with the existing session storage.
- New scene value `school` is accepted in committed Firebase Realtime Database rules, but **merging a GitHub PR does not deploy Firebase Rules**. An administrator must publish the new `firebase.rules.json` in Firebase Console or through a configured deployment workflow.
- Multiplayer `multiplayer.js` already passes the scene string through on write, but its peer scene whitelist must include `school` for same-scene peers to render; ensure this is tested.

## Validation
- JavaScript syntax checks pass for game, map, story, ending, multiplayer, original village renderer.
- All nine quest interaction waypoints are reachable from the south gate in an 8px-grid flood-fill against map collisions.
- Scripted UI integration simulated completion from Quest 07 through Quest 15 for each of the three pure branching paths; each produced the expected ending and finished progress 15/15.
- Simulated five wrong attempts in a school objective quest: zero hearts, checkpoint message, reset to Quest 07 with five hearts, restore portal LP and all three fantasy fragments.
- **Not yet manually browser-playtested** for visual appearance, timing, device scaling and two-device multiplayer; treat this PR as a first playable Chapter II draft.

## Next iteration
The school chapter currently uses waypoint NPCs and dialogue-based scenarios, not full indoor school room scenes or more elaborate treasure hunts. Plan richer exploration/NPC dialogue in one or two school zones, then tune total playtime toward the user's 30–45 minute goal. Topic/question editing by the teacher needs its own planned server-backed content workflow; current Teacher Studio is only a local demo.
