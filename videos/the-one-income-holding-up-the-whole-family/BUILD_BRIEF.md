# Version 2 brief: the argument, the accident, the gap

Vertical 1080x1920, 30 fps, about 54 s. Version 1 was rejected by the owner: it opened too still, nobody could tell who had been hurt or how, the earner just sat in an armchair, and no problem was visible. Version 2 must hook with a real argument in the first second and make the injury unmistakable in every present-day frame.

## People (CuteRig, same looks as version 1)
- HIM: look `daniel`, the only earner. After the accident, in EVERY present-day scene: sits in a wheelchair (large wheel, handles and footrest visible), one leg in a white cast sticking out on the raised footrest, one arm in a pale blue sling across the chest, a small plaster on the forehead. Build this once as `src/components/Injured.tsx`. It must read at phone size in one glance. In the flashback he is uninjured.
- HER: look `rachel`, the partner, now his caregiver as well.
- KIDS: `girl` and `boy`.

## Script and voices (exact words)
Voices: narrator = en-SG-WayneNeural, rate -3%, pitch -2Hz. HER = en-SG-LunaNeural. HIM = en-SG-WayneNeural raised about 3 semitones with light room sound, the treatment used in `git show origin/claude/pensive-ride-7ittl6:videos/the-luggage-that-went-on-its-own-holiday/scripts/narration.py` and its production.json. Dialogue must sound heated or hurt, not read out: tune rate, pitch and volume per line (argument lines quicker and louder, "Who insured your income?" slow and quiet). Never shout-distort.

1. `dispute`  HER: "The mortgage is due Friday. Where's the money?"  HIM: "I can't even walk! How am I supposed to work?"
2. `accident` NARR: "Six weeks earlier, he left for work like any other morning. Then came the accident."
3. `aftermath` NARR: "He survived. But he can't do his job, and his paid leave has run out."
4. `bills` NARR: "His was the only salary. The mortgage didn't stop. Childcare didn't stop. Groceries didn't stop."
5. `turn` HER: "We insured the bike. We insured the phone. Who insured your income?"
6. `covers` NARR: "That's the gap. Income protection may replace part of your income during a covered disability. Life cover may support your family if you die. Disability benefits depend on the policy's terms."
7. `action` NARR: "If one income supports your family, review the gap before you need to."

Speech starts within 0.2 s of frame 0. Gaps inside the argument at most 0.15 s so they talk over each other's heels. A full second of silence after "Who insured your income?".

## Scenes
1. `dispute` (night, 0-7 s). FRAME 0 is mid-action: tight two-shot, her hand slamming a bill stamped OVERDUE on the table, both faces angry, wheelchair, cast and sling all visible, heading `ONE ACCIDENT. NO PAY CHEQUE.` on screen. Camera shake 6 frames on the slam, papers and mug jump. Cut on every change of speaker: close on her (angry, leaning in, pointing at the bill), then close on him (hits the wheelchair armrest at "walk!", camera pulls back fast to show the whole wheelchair and cast). Cutaway of about 1 s: the child in the doorway watching, then back to him, eyes dropping. At least five shots in seven seconds.
2. `accident` (6 s). Morning colours. He waves from the door in work clothes and helmet; then riding a motorbike along an HDB road, moving parallax, coffee-shop awnings; on "Then came" headlights flare across the frame, white flash, hard cut to black for 6 frames with one dull thud. Then: his helmet lying cracked on the wet road and his phone, screen cracked, vibrating, showing the caller name `Home`. No collision shown, no blood, no body, no siren.
3. `aftermath` (6 s). She wheels him in through the front door past his work bag and shoes on the rack; close on the bag hook; then the budget sheet with the income line cyan until "paid leave", where it snaps red with a small jolt.
4. `bills` (7 s). Rhythm scene: each "didn't stop" slams its bill (Mortgage, Childcare, Groceries) down with a shake, each harder than the last. Between slams, one-second shots of her doing everything: feeding the boy, helping him with the sling, holding the phone. End on all three bills with DUE markers, the red income line above.
5. `turn` (6 s). Music out. Close on her, tired rather than angry, slow push. On "bike" and "phone" small icons with a cyan shield appear beside her; on "your income" a third, a pay cheque, appears with an EMPTY dashed red shield. Hold one second on his face, no words.
6. `covers` (14 s). The empty shield becomes the plan board from version 1 (income protection, life cover, disability cover, one at a time, risk pictures as in version 1: the bridge does not fill the gap). Keep the couple visible below, him in the wheelchair. More movement than version 1: something changes every 2 to 3 s.
7. `action` (8 s). She takes his good hand; children come to the table. End card as in version 1 (`COPY.endCard`, `COPY.cta`), complete from "review" and still to the last frame, at least 4.5 s.

## Rules
- Pace: a new shot or clear visual event every 1 to 1.5 s until 20 s, then every 2 to 3 s. Use punch-ins, whip pans, shake on impacts, dramatic low light and big expressions (angry, hurt, alarmed, sad are all allowed now). Serious drama, never slapstick.
- Text inside x 60-1020, y 220-1250. Captions in y 1285-1440, two lines at most, word-timed; speaker label for HIM and HER lines if the Captions component supports it (`HUSBAND`, `WIFE`). Faces and key props outside the caption band.
- Colours: navy night, amber bills, red only for the lost income line, the OVERDUE stamp and the empty shield, cyan for cover and planning.
- Tag `ILLUSTRATIVE FICTIONAL COMPOSITE` small in every scene.
- Never: dollar amounts, waiting periods, insurer or product names, money arriving, ticks, claim approval, blood, a hospital bed, any wording that says he had or would have received a payout. Life cover pays on death only.
- Sound: heartbeat-low tension bed under the argument, slam, thud, phone buzz, chair wheel, paper; silence at `turn`; warm score from `covers`. No sirens, crash or harsh highs. Narration and dialogue at least 12 dB above music.
