# The One Income Holding Up the Whole Family, version 2

9:16, 1080x1920, 30 fps, H.264 (yuv420p)/AAC, 55.07 s. For Singapore families with one main earner.
Illustrative fictional composite. No figure, insurer or payout claim. Spec: BUILD_BRIEF.md.
## Scenes (frames)
dispute 0-185, accident 186-404, aftermath 405-561, bills 562-801, turn 802-1012, covers 1013-1427, action 1428-1651.
The injury is one component (src/components/Injured.tsx); he is uninjured only in 186-343.
## Build
Needs Node, Python 3 (edge-tts, numpy, mido, pyspellchecker, faster-whisper), ffmpeg with the rubberband filter, fluidsynth and fluid-soundfont-gm.

```bash
npm ci
npm run assets   # re-fetches the voices; timings can shift, so re-check stills after
npm run render && npm run master
npm run qa && npm run check && npm run thumbnail
cp src/data/captions.json output/the-one-income-holding-up-the-whole-family.captions.json
```
Audio, stills and MP4s are generated, not committed.
## Voices (Edge TTS)
Narrator en-SG-WayneNeural (-3%, -2 Hz). Wife en-SG-LunaNeural. Husband en-SG-WayneNeural up 3 semitones, light room.
Rate and pitch are tuned per line in production.json; `say` punctuation on three lines leaves captions unchanged.
## Measured on the current render
- 1652 frames, video 55.07 s, audio 55.10 s; full decode with ffmpeg: no errors.
- Loudness -14.1 LUFS, true peak -1.9 dBFS, range 3.6 LU.
- Speech over ducked music (computed from the stems): 17.4 dB overall, lowest line 14.6 dB. Music is silent in "turn".
- Speech recognition on the final mix: word error 1.7% (2 of 119: "can't" heard as "can", "policy's" as "policies").
- Timing: median -49 ms, p80 164 ms, audio offset 0 ms.
- Typecheck, copy and spelling checks pass.
## Files (output/)
- the-one-income-holding-up-the-whole-family.mp4, .srt, .captions.json (word-timed)
- thumbnail.png (frame 0), narration.wav, narration.mp3
- Review sheets: work/final_sheet.png, work/hook_sheet.png
## Open before publishing
- Listen on a phone: nobody has listened by ear, so the acting in the voices is unjudged.
- Compliance review.
- Re-voice through licensed Azure before paid ads; the Edge route is unofficial.
- Remotion company licence if the team is 4 or more.

Nothing has been published.
