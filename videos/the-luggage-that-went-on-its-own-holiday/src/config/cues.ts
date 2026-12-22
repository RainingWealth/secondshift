import {SCENE, SEG, segEnd, wordFrame} from '../lib/timeline';
// Every visual and sound cue, in frames relative to its scene. Cues hang on spoken words, so re-voicing re-times the film.
const w = (scene: string, seg: string, re: RegExp, nth = 0) => wordFrame(seg, re, nth) - SCENE[scene].start;
const end = (scene: string, seg: string) => segEnd(seg) - SCENE[scene].start;
const start = (scene: string, seg: string) => SEG[seg].start - SCENE[scene].start;
export const DUR = Object.fromEntries(Object.values(SCENE).map((s) => [s.id, s.dur])) as Record<string, number>;

export const T2 = {open: 0, opened: 16, jacketA: 20, jacketB: 34, title: 46, gloves: 50, scarf: 60, thermals: 70, jason: 84, close: w('S2', 's2b', /^packed/) - 2, shut: w('S2', 's2b', /^packed/) + 14, checkin: w('S2', 's2b', /^packed/) + 18};
export const T3 = {pick1: 30, pick2: 66, pick3: 96, stop: w('S3', 's3b', /^stopped/), tag: start('S3', 's3c') - 14, empty: w('S3', 's3c', /^nowhere/) - 4, jason: start('S3', 's3d') - 10, look: end('S3', 's3d') + 2, wide: end('S3', 's3d') + 12};
export const T4 = {type: 6, tagUp: end('S4', 's4a') - 6, map: start('S4', 's4b') - 6, split: w('S4', 's4b', /^taken/), landed: w('S4', 's4b', /^different/), spain: end('S4', 's4b') + 2, snow: end('S4', 's4b') + 40, wrong: end('S4', 's4b') + 45};
export const T5 = {inside: 42, gloves: w('S5', 's5a', /^gloves/) + 2, thermals: w('S5', 's5a', /^thermals/), neat: w('S5', 's5a', /^beautifully/), cold: start('S5', 's5b') - 4, spain: w('S5', 's5b', /^in$/) - 2, doors: end('S5', 's5b') + 2, indoor: start('S5', 's5c') - 10, look: end('S5', 's5c') + 1};
export const T6 = {dream: w('S6', 's6a', /^heading/) - 4, jacket: w('S6', 's6a', /^their/) - 2, gloves: w('S6', 's6a', /^expense/) - 3, thermals: w('S6', 's6a', /^buying/) - 2, pay: w('S6', 's6a', /^clothes/) + 4, beep: w('S6', 's6a', /^already/), receipt: w('S6', 's6a', /^owned/) - 2, photo: end('S6', 's6a') + 14, reveal: end('S6', 's6a') + 32, line1: end('S6', 's6a') + 42, line2: end('S6', 's6a') + 62};
export const T7 = {morph: 0, doc: 14, policy: w('S7', 's7a', /^depending/), a1: w('S7', 's7b', /^report/) - 4, a2: w('S7', 's7b', /^written/) - 6, a3: w('S7', 's7b', /^receipts/) - 10};
export const T8 = {spain: start('S8', 's8b') - 2, couple: w('S8', 's8b', /^plans/) + 6, card: start('S8', 's8c') - 4, cta: start('S8', 's8d') - 2};
