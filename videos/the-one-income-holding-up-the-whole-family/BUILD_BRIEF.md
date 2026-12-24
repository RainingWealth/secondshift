# Picture brief: The One Income Holding Up the Whole Family

You are building the picture for a 44.6 s vertical (1080x1920, 30 fps) Remotion explainer for Singapore families with one main earner. Narration, word timings, audio and scripts are finished. You write the React/SVG scenes.

## Read first
`src/components/Artwork.tsx` (Canvas, Cam, Card, Cast, Headline, Label, Icon, Wire, Table, StrongHand), `src/components/characters/CuteRig.tsx` (props, gestures, looks), `src/lib/{anim,scene,timeline}.ts*`, `src/config/{theme,copy}.ts`, `src/data/timeline.json`. `git show origin/claude/confident-cori-w94sbz:videos/ten-million-company-nobody-wanted/src/scenes/Hook.tsx` and the other scenes there show the house pattern.

## You may write
`src/scenes/*.tsx`, new files under `src/components/`, `src/Video.tsx`, `src/Thumbnail.tsx`, `src/CharacterSheet.tsx`. Do NOT touch `scripts/`, `src/data/`, `src/config/`, `src/lib/audio.tsx`, `src/components/Captions.tsx`, `package.json`, or anything outside this folder. No new dependencies, no network, no git commits.

## House rules
- Every beat takes its timing from `wordFrame(segmentId, regex)`, `SEG`, or `useClock()` (`g` global frame, `t` scene frame, `dur`). Never hard-code a word time.
- One continuous HDB home. Build `src/components/Home.tsx`: a dining/kitchen wall with window (HDB block opposite, sky), counter, shelf, pendant lamp, wall calendar, fridge; `time` 0 morning to 1 evening changes sky, window glow and lamp. Navy/charcoal environment with warm pools of light. Same room, table and furniture positions in every scene. Shaded volumes, contact shadows, parallax between window, wall, table and foreground.
- One family on the `Cast`/CuteRig rig, wrapped in `src/components/Family.tsx`: earner = look `daniel`, partner = `rachel`, children = `girl` and `boy`. Same looks and relative scale in all scenes, children visibly smaller than adults. Expressions restrained: neutral, concerned, reflective, warmSmile. Never tearful, shocked or comic.
- One budget prop, `src/components/Budget.tsx`: a paper sheet with a cyan income line on top and three amber expense lines (Mortgage, Childcare, Groceries). The same prop appears in household, bills, interruption, assumption and becomes the plan in reframe/distinction.
- Colour has meaning: off-white type; amber = bills and decisions; red = disrupted income line only; cyan = steady income, planning, stability. No neon glow.
- Text: main type inside x 60 to 1020, y 220 to 1250. Captions occupy y 1285 to 1440: keep faces and budget details out of y 1230 to 1460. Below y 1460 only scenery. Nothing important right of x 960 between y 900 and 1500. Labels at least 40 px, headings 80 px or more. No text overlapping faces or other text.
- All words come from `COPY`. No figures, dollar amounts, insurer names, policy documents, ticks, hospital imagery, accident, diagnosis, crutches or bandages.
- A meaningful visual change every 1 to 3 s in the first 11 s, then every 2 to 4 s. Camera always gently moving. No full-screen text except the end card, which sits over the family.
- Hands meet what they hold; seated bodies are behind the table; props sit on surfaces with a shadow. No floating objects.

## Scenes (ids are fixed in timeline.json)
1. `disruption` (0-143). Frame 0 must already be a strong thumbnail: extreme close-up of a phone vibrating on the breakfast table beside half-made toast, a mug and a kaya jar, morning light, the parent's hand (`StrongHand`) reaching in. The phone screen is large and readable (phone at least 420 px wide). `COPY.opening` at the top from frame 0. At s1a `^message$` snap push-in. At s1b `^I$` the bubble `COPY.message` pops on the phone, readable within 10 frames, holds to the end. Phone jitters for the first 20 frames only. No logo.
2. `household` (144-216). Pull back from the same phone and table to reveal parent holding the phone, partner, two children at breakfast. At `^one$` a single cyan income line draws from the earner into the budget sheet.
3. `bills` (217-325). Camera goes to the table and budget. Three bill papers land on s2 `^mortgage`, `^childcare`, `^groceries`, each with icon, name, and an amber `DUE` marker stamping in 6 to 8 frames later. All three readable together at the end.
4. `interruption` (326-412). Same room at evening (cross from morning in the first 20 frames: sky, lamp on, calendar page turns). Earner resting on a chair at home in the same clothes, tired but fine. In front, the budget: bill markers pulse softly from s4 `^still$`.
5. `assumption` (413-611). At s4 `^interrupted` the income line dims to a broken red dash and stops moving; bills unchanged. Hold on the partner studying the budget at the table in lamplight. At s5 `^promise$` a faint shield outline appears; from `^nothing$` to `^wrong` it dissolves into particles. Quiet.
6. `reframe` (612-717). The budget sheet reorganises into a cyan-edged planning view: three separate cards labelled `COPY.covers`, landing on s6 `^plan$`, `^what$`, `^happens$`. Earner joins partner at the table.
7. `distinction` (718-1123). Three cards, one active at a time (s7a, s7b, s7c), others dimmed but legible. Each active card shows its label, its `COPY.risks` line, and a simple moving icon of the RISK: (a) income line with a gap, partly bridged at `^replace$` by a shorter cyan segment that clearly does NOT fill the whole gap; (b) an empty chair beside a family group, soft cyan underline at `^support$`; (c) a page of lines where one clause gets underlined in amber at `^depend$`. Family stays visible, small and calm, behind or below the cards. Never show money arriving, a stamp or a tick.
8. `action` (1124-1338). The whole family sits together at the table with the plan, lamp on, warm. At s8 `^review$` minus 6 the end card `COPY.endCard` fades in over a softly darkened upper area while the family stays visible below it, with `COPY.cta` as a cyan button-like panel. Both hold still and fully readable to the last frame. `COPY.label` small under it.

`COPY.label` also sits small (28 px, muted) near y 232 in scenes 2 to 7.

`Thumbnail.tsx`: scene 1 composition with the message showing. `CharacterSheet.tsx`: the four family members, no text needed.

## Done when
`npx tsc --noEmit` is clean and every scene is implemented with no TODO or placeholder. If you can render, run `npx remotion still src/index.ts Main /tmp/x.png --frame=N` and look at the picture; if the sandbox blocks the browser, say so and rely on careful coordinates: work out bounding boxes of characters and text before placing them (rig at size 1: feet at y, head centre about y-612). Finish with a short list of files written and anything you are unsure of.
