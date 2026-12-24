import {SEG, TL} from './timeline';

/** Open-mouth amount for a speaker at a global frame, taken from the measured word times. */
export const talk = (g: number, speaker: 'wife' | 'husband') => {
  for (const s of TL.scenes) for (const seg of s.segments) {
    if (seg.speaker !== speaker) continue;
    for (const w of seg.words) {
      if (g >= w.frame && g <= w.end * TL.fps) return .35 + .65 * Math.abs(Math.sin((g - w.frame) * .75 + .7));
    }
  }
  return 0;
};
export const at = (segId: string, word: string) => {
  const hit = SEG[segId].words.find((w) => new RegExp(word, 'i').test(w.spoken));
  if (!hit) throw new Error(`no ${word} in ${segId}`);
  return hit.frame;
};
/** Camera shake offset: a short, decaying judder starting on frame `hit`. */
export const shake = (g: number, hit: number, amp: number, dur = 7): [number, number] => {
  const k = g - hit;
  if (k < 0 || k >= dur) return [0, 0];
  const d = (1 - k / dur) * amp;
  return [Math.cos(k * 2.6) * d * .6, (k % 2 ? -1 : 1) * d];
};

/** World point to a CuteRig's own units, allowing for the lean of the upper body. */
export const toRig = (world: [number, number], x: number, y: number, size: number, lean = 0): [number, number] => {
  const px = (world[0] - x) / size, py = (world[1] - y) / size + 228;
  const a = -lean * Math.PI / 180;
  return [px * Math.cos(a) - py * Math.sin(a), px * Math.sin(a) + py * Math.cos(a) - 228];
};
