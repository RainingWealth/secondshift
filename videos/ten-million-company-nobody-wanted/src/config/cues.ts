/** Effects anchored to spoken words. */
export type SoundCue = {
  segmentId: string; word: string; offsetFrames?: number; sfx: string;
  volume: number; durationFrames?: number; loop?: boolean;
  fadeInFrames?: number; fadeOutFrames?: number;
};
export const SFX_CUES: SoundCue[] = [
  {segmentId: 'hook_1', word: '^He$', offsetFrames: -4, sfx: 'slap', volume: .5},
  {segmentId: 'hook_2', word: '^Then$', offsetFrames: -6, sfx: 'paper_slide', volume: .3},
  {segmentId: 'built_1', word: '^For$', offsetFrames: -4, sfx: 'room', volume: .5, durationFrames: 120, fadeInFrames: 15, fadeOutFrames: 30},
  {segmentId: 'depend_1', word: 'called', offsetFrames: -8, sfx: 'vibrate', volume: .4},
  {segmentId: 'depend_2', word: 'waited', sfx: 'pen_tap', volume: .35},
  {segmentId: 'depend_3', word: 'Even', offsetFrames: -3, sfx: 'paper_soft', volume: .3},
  {segmentId: 'buyer_1', word: '^He$', offsetFrames: -3, sfx: 'paper_slide', volume: .26},
  {segmentId: 'buyer_2', word: 'customers', sfx: 'pencil', volume: .35},
  {segmentId: 'buyer_2', word: 'decisions', sfx: 'pencil', volume: .35},
  {segmentId: 'buyer_2', word: 'momentum', sfx: 'pencil', volume: .35},
  {segmentId: 'buyer_2', word: 'stepped', sfx: 'tick', volume: .35},
  {segmentId: 'team_3', word: '^A$', offsetFrames: -4, sfx: 'notify', volume: .28},
  {segmentId: 'plan_1', word: 'mostly', sfx: 'pen_tap', volume: .3},
  {segmentId: 'plan_1', word: 'comes', offsetFrames: 14, sfx: 'folder', volume: .5},
  {segmentId: 'lesson_6', word: 'three', sfx: 'paper_soft', volume: .2},
  {segmentId: 'lesson_7', word: '^Who$', offsetFrames: -3, sfx: 'paper_tap', volume: .25},
  {segmentId: 'lesson_8', word: '^Can$', offsetFrames: -3, sfx: 'paper_tap', volume: .25},
  {segmentId: 'lesson_9', word: '^Are$', offsetFrames: -3, sfx: 'paper_tap', volume: .25},
];
