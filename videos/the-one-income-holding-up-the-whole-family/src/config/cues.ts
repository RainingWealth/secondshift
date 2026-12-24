/** Effects anchored to spoken words. */
export type SoundCue = {
  segmentId: string; word: string; offsetFrames?: number; sfx: string;
  volume: number; durationFrames?: number; loop?: boolean;
  fadeInFrames?: number; fadeOutFrames?: number;
};
export const SFX_CUES: SoundCue[] = [];
