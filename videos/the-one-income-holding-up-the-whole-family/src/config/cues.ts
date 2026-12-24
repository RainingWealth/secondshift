/** Effects anchored to a spoken word (offset in frames from the word's first frame). */
export type SoundCue = {
  segmentId: string; word: string; offsetFrames?: number; sfx: string;
  volume: number; durationFrames?: number; loop?: boolean;
  fadeInFrames?: number; fadeOutFrames?: number;
};
export const SFX_CUES: SoundCue[] = [
  // the argument
  {segmentId: 'd1', word: '^The$', offsetFrames: 1, sfx: 'slam', volume: .7},
  {segmentId: 'd1', word: '^The$', offsetFrames: -2, sfx: 'heart', volume: .55, durationFrames: 112, loop: true},
  {segmentId: 'd2', word: 'money', offsetFrames: 1, sfx: 'slam', volume: .35},
  {segmentId: 'd3', word: 'walk', offsetFrames: 0, sfx: 'slam', volume: .55},
  {segmentId: 'd4', word: '^How$', offsetFrames: -3, sfx: 'swish', volume: .35},
  {segmentId: 'd4', word: '^How$', offsetFrames: -2, sfx: 'heart', volume: .4, durationFrames: 72, loop: true},
  // the accident
  {segmentId: 'a1', word: '^Six$', offsetFrames: -5, sfx: 'swish', volume: .5},
  {segmentId: 'a1', word: '^he$', offsetFrames: 0, sfx: 'scooter', volume: .6, durationFrames: 78, fadeOutFrames: 12},
  {segmentId: 'a2', word: 'accident', offsetFrames: 4, sfx: 'thud', volume: .9},
  {segmentId: 'a2', word: 'accident', offsetFrames: 14, sfx: 'vibrate', volume: .45},
  {segmentId: 'a2', word: 'accident', offsetFrames: 41, sfx: 'vibrate', volume: .5},
  // home
  {segmentId: 'm1', word: '^He$', offsetFrames: -6, sfx: 'wheel', volume: .7},
  {segmentId: 'm2', word: '^But$', offsetFrames: -2, sfx: 'paper_soft', volume: .5},
  {segmentId: 'm2', word: '^leave', offsetFrames: 0, sfx: 'paper_tap', volume: .7},
  // the bills, each harder than the last
  {segmentId: 'b2', word: 'didn', offsetFrames: 0, sfx: 'slam', volume: .45},
  {segmentId: 'b3', word: 'didn', offsetFrames: 0, sfx: 'slam', volume: .62},
  {segmentId: 'b4', word: 'didn', offsetFrames: 0, sfx: 'slam', volume: .85},
  {segmentId: 'b3', word: 'Childcare', offsetFrames: -18, sfx: 'paper_soft', volume: .4},
  {segmentId: 'b4', word: 'Groceries', offsetFrames: -16, sfx: 'paper_soft', volume: .4},
  // nothing during "turn"
  {segmentId: 'c2', word: '^Income$', offsetFrames: -16, sfx: 'paper_slide', volume: .4},
  {segmentId: 'c2', word: '^replace', offsetFrames: 0, sfx: 'paper_tap', volume: .25},
  {segmentId: 'c2', word: '^disability', offsetFrames: 0, sfx: 'pop', volume: .25},
  {segmentId: 'c3', word: '^Life$', offsetFrames: -5, sfx: 'paper_soft', volume: .3},
  {segmentId: 'c4', word: '^Disability$', offsetFrames: -5, sfx: 'paper_soft', volume: .3},
  {segmentId: 'x1', word: '^If$', offsetFrames: -4, sfx: 'swish', volume: .25},
  {segmentId: 'x1', word: '^supports', offsetFrames: 0, sfx: 'chair', volume: .35},
];
