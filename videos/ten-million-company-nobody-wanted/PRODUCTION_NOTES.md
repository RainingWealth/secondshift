# I Built a $10 Million Company Nobody Wanted to Buy

9:16 explainer, 1080x1920, 30 fps, H.264/AAC, 90.97 s (brief estimated 80 s; narration runs at natural speed).
Illustrative fictional composite. S$10M is a story premise, not a valuation or sale price.

## Build
Needs Node, Python 3 (edge-tts, numpy, mido, pyspellchecker, faster-whisper), ffmpeg, fluidsynth and fluid-soundfont-gm.

```bash
npm ci
npm run assets
npm run render
npm run master
npm run qa
npm run check
```

Audio, stills and MP4s are generated into gitignored folders.

## Measured on the current render
- Loudness -14.0 LUFS, true peak -1.9 dBFS.
- Speech-recognition word error 2.4%, audio offset 0 ms: pass.
- Typecheck, copy, figure and spelling checks pass.
- Stills from each beat inspected with the safe-zone overlay (before the closing-line re-record).

## Assets
Art: original SVG in code. Voice: Edge TTS en-SG-WayneNeural. Music: original score, FluidR3_GM soundfont (MIT).
Effects: synthesised. Fonts: Inter (OFL).

## Open before publishing
- Checkpoint approval (hook plus payoff).
- Listen on a phone: nobody has heard the voice.
- Compliance review.
- Re-voice through licensed Azure before paid ads; the Edge route is unofficial.
- Remotion company licence if the team is 4 or more.

Nothing has been published.
