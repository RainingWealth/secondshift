import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {SEG, TL, wordFrame} from './timeline';
import {clamp01} from './anim';
import {SFX_CUES} from '../config/cues';
import production from '../config/production.json';

const segments = Object.values(SEG);
const musicDuck = (production as {music?: {duck?: number}}).music?.duck ?? 0.5;
const smooth = (value: number) => value * value * (3 - 2 * value);

/** Duck the score under active narration and fade it in from the start. */
export const musicVolume = (frame: number) => {
  let speech = 0;
  for (const segment of segments) {
    const inLevel = smooth(clamp01((frame - (segment.start - 6)) / 8));
    const outLevel = smooth(clamp01((segment.start + segment.dur + 10 - frame) / 14));
    speech = Math.max(speech, Math.min(inLevel, outLevel));
  }
  return 0.9 * (1 - musicDuck * speech) * (0.4 + 0.6 * smooth(clamp01(frame / 12)));
};

type Fx = {src: string; at: number; volume: number; duration?: number; loop?: boolean; fadeIn?: number; fadeOut?: number};
const effects: Fx[] = [];
for (const cue of SFX_CUES) {
  const segment = SEG[cue.segmentId];
  if (!segment) continue;
  let at: number;
  try {
    at = wordFrame(cue.segmentId, cue.word) + (cue.offsetFrames ?? 0);
  } catch (_) {
    continue;
  }
  effects.push({src: `audio/sfx/${cue.sfx}.wav`, at: Math.max(0, at), volume: cue.volume,
    duration: cue.durationFrames, loop: cue.loop, fadeIn: cue.fadeInFrames, fadeOut: cue.fadeOutFrames});
}

export const AudioLayer: React.FC = () => (
  <>
    <Audio src={staticFile('audio/music.wav')} volume={musicVolume} />
    {segments.map((segment) => (
      <Sequence key={segment.id} from={segment.start} durationInFrames={Math.ceil(segment.durSec * TL.fps) + 6} name={`voice-${segment.id}`}>
        <Audio src={staticFile(`audio/narration/${segment.id}.wav`)} volume={1} />
      </Sequence>
    ))}
    {effects.map((effect, index) => (
      <Sequence key={index} from={effect.at} durationInFrames={effect.duration ?? (effect.loop ? 120 : 240)} name={`effect-${index}`}>
        <Audio src={staticFile(effect.src)} loop={effect.loop} volume={(frame) => effect.volume * clamp01(frame / Math.max(1, effect.fadeIn ?? 1)) * (effect.duration && effect.fadeOut ? clamp01((effect.duration - frame) / effect.fadeOut) : 1)} />
      </Sequence>
    ))}
  </>
);
