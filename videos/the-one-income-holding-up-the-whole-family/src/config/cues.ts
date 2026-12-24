/** Effects anchored to spoken words. */
export type SoundCue = {
  segmentId: string; word: string; offsetFrames?: number; sfx: string;
  volume: number; durationFrames?: number; loop?: boolean;
  fadeInFrames?: number; fadeOutFrames?: number;
};
export const SFX_CUES: SoundCue[] = [
  {segmentId: 's1a', word: '^The$', offsetFrames: -10, sfx: 'vibrate', volume: 0.55},
  {segmentId: 's1a', word: '^The$', offsetFrames: -10, sfx: 'room', volume: 0.6, durationFrames: 118, fadeOutFrames: 30},
  {segmentId: 's1b', word: '^I$', offsetFrames: -4, sfx: 'vibrate', volume: 0.3},
  {segmentId: 's2', word: '^In$', offsetFrames: 0, sfx: 'kitchen', volume: 0.4},
  {segmentId: 's2', word: '^one$', offsetFrames: -2, sfx: 'paper_soft', volume: 0.25},
  {segmentId: 's2', word: 'mortgage', offsetFrames: 0, sfx: 'paper_tap', volume: 0.4},
  {segmentId: 's2', word: 'childcare', offsetFrames: 0, sfx: 'paper_tap', volume: 0.4},
  {segmentId: 's2', word: 'groceries', offsetFrames: 0, sfx: 'paper_tap', volume: 0.4},
  {segmentId: 's4', word: '^By$', offsetFrames: -6, sfx: 'room', volume: 0.6, durationFrames: 118, fadeInFrames: 12, fadeOutFrames: 40},
  {segmentId: 's4', word: '^still$', offsetFrames: 0, sfx: 'calendar', volume: 0.35},
  {segmentId: 's5', word: '^The$', offsetFrames: -24, sfx: 'paper_soft', volume: 0.16},
  {segmentId: 's6', word: '^plan$', offsetFrames: -6, sfx: 'paper_slide', volume: 0.28},
  {segmentId: 's6', word: '^what$', offsetFrames: 0, sfx: 'paper_tap', volume: 0.22},
  {segmentId: 's6', word: '^happens$', offsetFrames: 0, sfx: 'paper_tap', volume: 0.22},
  {segmentId: 's7b', word: '^Life$', offsetFrames: -6, sfx: 'paper_soft', volume: 0.16},
  {segmentId: 's7c', word: '^Disability$', offsetFrames: -6, sfx: 'paper_soft', volume: 0.16},
  {segmentId: 's8', word: '^If$', offsetFrames: -8, sfx: 'chair', volume: 0.25},
];
