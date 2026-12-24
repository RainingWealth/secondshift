# The One Income Holding Up the Whole Family

9:16 explainer, 1080x1920, 30 fps, H.264 (yuv420p)/AAC, 44.6 s. For Singapore families with one main earner.
Illustrative fictional composite. It makes no figure, insurer or payout claim.
## Build
Needs Node, Python 3 (edge-tts, numpy, mido, pyspellchecker, faster-whisper), ffmpeg, fluidsynth and fluid-soundfont-gm.

```bash
npm ci
npm run assets   # re-fetches the voice; timings can shift, so re-check stills after
npm run render
npm run master
npm run qa && npm run check && npm run thumbnail
cp src/data/captions.json output/the-one-income-holding-up-the-whole-family.captions.json
```
Audio, stills and MP4s are generated, not committed.

## Measured on the current render
- Video 44.63 s (1339 frames), audio 44.70 s; full decode with ffmpeg: no errors.
- Loudness -14.0 LUFS, true peak -2.0 dBFS, range 2.1 LU.
- Narration over ducked music while speaking: 15.2 dB overall, lowest line 12.4 dB.
- Music bed drops from -34.4 to -59.9 dBFS at 15.1-16.5 s.
- Speech-recognition check: CHECK, not a pass. Word error 7.1% against a 5% limit (salary, childcare,
  "the pay cheque", "policy's", "gap" misheard). Narration alone scored 8.1%. Listen to those words.
- Timing: median -49 ms, p80 189 ms, audio offset 0 ms.
- Typecheck, copy and spelling checks pass ("doesn" added to the spelling allow list).

## Voice and assets
Voice: Edge TTS en-SG-WayneNeural, rate -3%, pitch -2Hz.
Art: original SVG in code. Music: original score, FluidR3_GM soundfont (MIT). Effects: synthesised. Fonts: Inter (OFL).

## Files (output/)
- the-one-income-holding-up-the-whole-family.mp4, .srt, .captions.json (word-timed)
- thumbnail.png, narration.wav, narration.mp3
- Review sheet from the final MP4: work/final_sheet.png

## Open before publishing
- Listen on a phone: nobody has listened to it by ear.
- Compliance review.
- Re-voice through licensed Azure before paid ads; the Edge route is unofficial.
- Remotion company licence if the team is 4 or more.

Nothing has been published.
