# Production notes: The Luggage That Went on Its Own Holiday

## Delivered
75.5 s, 1080x1920, 30 fps, H.264 (yuv420p, bt709) with AAC 48 kHz stereo, -14.0 LUFS, true peak -1.9 dBFS.

| File in `output/` | What it is |
|---|---|
| `the-luggage-that-went-on-its-own-holiday.mp4` | Finished film |
| `the-luggage-that-went-on-its-own-holiday.srt` | Subtitles, timed from the spoken words |
| `narration.wav`, `narration.mp3`, `audio/stem-*.mp3` | All voices, then one track per speaker |
| `thumbnail.png` | Vertical cover |
| `character-suitcase-sheet.png` | Cast and suitcase reference |
| `contact-sheet.png` | Storyboard, 24 frames from the finished film |

## Actual costs
Paid services: S$0. No paid voice, image, video, music or stock service was used. Claude usage is not metered here and is not included.

## Outstanding before publication
1. **Voice rights.** The voices are Microsoft Edge's en-SG neural voices, reached through the unofficial `edge-tts` tool. Microsoft does not grant commercial rights through that route. For paid distribution, regenerate the same voices through a licensed Azure Speech account, or confirm rights another way.
2. **Advertising review.** Get the review your principal or firm requires for insurance advertising before posting or boosting. The film names no insurer, amount, delay period or payout, and says "may include" and "depending on your policy".
3. **Remotion licence.** Free for individuals and for-profit organisations with up to 3 employees. A larger organisation needs a company licence.
4. **Listen once by ear.** All audio checks were measured or transcribed by software. Nobody has listened to it. Check comic timing, Jason's voice and the word "Rain".
5. **TRAVEL keyword.** The film asks viewers to message TRAVEL. The auto-reply is not part of this project.

Nothing has been published or uploaded to any ad or social platform.

## Limitations
- **"Rain" may be misheard.** Speech recognition sometimes hears "ring", with or without music, so it comes from the synthetic voice. The end card shows "Message Rain: TRAVEL" for about 4.5 seconds. Put the name in the post caption too.
- **Opening line.** Speech recognition garbles "Spain?! We're in Switzerland!" when given the whole film, but the base.en model reads it correctly as a short clip. Tested as clips, the voice alone and the full mix gave the same words, so the music is not masking it.
- Jason and the narrator are the same voice. Jason is raised about 4 semitones with light room sound.
- The baggage hall has one quiet filtered airport announcement that is not in the script.
- MISSING LUGGAGE and UNEXPECTED EXPENSES are never spoken, so the captions emphasise "luggage was nowhere" and "holiday expense" instead.
- Scenes 2 to 7 were built by a Sonnet agent, which hit its usage limit. Scene 8, the corrections and the final checks were done by the lead model.

## Checks
| Check | Result |
|---|---|
| Full decode, 2,265 frames | No errors |
| Narration, SRT and on-screen copy against the brief | Match |
| Search for insurer names, amounts, claim and payout wording | None found |
| Voice above music and effects | At least 7.8 dB on every line |
| Picture and sound offset | 0 ms |
| Word error, Whisper base.en | 6.5%, misses the 5% target. One of the 8 errors is US spelling (traveling). The rest are the opening line and "Rain" |

## Sources
Country outlines: Natural Earth (public domain). Instruments: FluidR3 GM soundfont. Music and effects: composed and synthesised by the scripts here. Type: Inter (SIL Open Font Licence).

## Rebuild
```
npm ci
pip install edge-tts==7.4.2 mido scipy numpy pillow faster-whisper
apt-get install fluidsynth fluid-soundfont-gm rubberband-cli ffmpeg
npm run assets        # voices, timeline, effects, music
npm run render        # picture, then lossless mix
npm run master        # finished MP4
python3 scripts/qa_transcribe.py && python3 scripts/check_copy.py
```
Script, voices and pacing are in `src/config/production.json`. Scene timing follows the spoken words.
