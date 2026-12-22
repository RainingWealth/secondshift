import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {SCENE, SEG, TL} from './timeline';
import {clamp01} from './anim';
import {T2, T3, T4, T5, T6, T7, T8} from '../config/cues';

const seg = Object.values(SEG);
const sm = (x: number) => x * x * (3 - 2 * x);
/** 0..1: how much someone is speaking at global frame f (with attack and release) */
const speaking = (f: number) => {
  let v = 0;
  for (const s of seg) v = Math.max(v, Math.min(sm(clamp01((f - (s.start - 7)) / 8)), sm(clamp01((s.start + s.dur + 9 - f) / 13))));
  return v;
};
/** Music and ambience duck about 8 dB under speech. The comedic silences are cut into music.wav itself. */
export const musicVolume = (f: number) => 0.46 * (1 - 0.8 * speaking(f)) * (f >= SCENE.S4.start + T4.spain - 2 && f < SCENE.S4.start + T4.snow ? 0.68 : 1); // the flourish is written hot

type Fx = {src: string; at: number; vol: number; loop?: boolean; dur?: number; fadeIn?: number; fadeOut?: number};
const fx: Fx[] = [];
const S = (id: string, cue: number) => SCENE[id].start + cue;
const hit = (src: string, at: number, vol: number, o: Partial<Fx> = {}) => fx.push({src: `audio/sfx/${src}.wav`, at: Math.max(0, Math.round(at)), vol, ...o});
const bed = (src: string, from: number, to: number, vol: number, fadeIn = 6, fadeOut = 6) => hit(src, from, vol, {loop: true, dur: Math.round(to - from), fadeIn, fadeOut});
const E = (id: string) => SCENE[id].end;

// S1: cold wind against a sunny belt
bed('wind', 0, 122, 0.24, 2, 20); bed('belt', 0, S('S2', 4), 0.16, 2, 12);
hit('notify', 0, 0.2); hit('whoosh', 100, 0.34);
// S2: home, packing, check-in
bed('amb_room', S('S2', 0), S('S2', T2.checkin), 0.14); hit('case_shut', S('S2', 1), 0.2);
[T2.jacketA, T2.jacketB, T2.gloves, T2.scarf, T2.thermals].forEach((c, i) => hit('cloth', S('S2', c + 7), i < 2 ? 0.4 : 0.28));
hit('case_shut', S('S2', T2.shut) - 3, 0.5);
bed('amb_hall', S('S2', T2.checkin), E('S2'), 0.2, 4, 8); bed('belt', S('S2', T2.checkin), E('S2'), 0.24, 3, 8); hit('wheels', S('S2', T2.checkin) + 8, 0.14, {dur: 40, fadeOut: 20});
// S3: the belt, the crowd, then nothing
bed('belt', S('S3', 0), S('S3', T3.stop), 0.42, 6, 1); bed('amb_hall', S('S3', 0), S('S3', T3.stop), 0.3, 6, 24);
hit('announce', S('S3', 4), 0.09, {dur: T3.stop - 8, fadeOut: 20});
[T3.pick1, T3.pick2, T3.pick3].forEach((c) => { hit('cloth', S('S3', c), 0.18); hit('wheels', S('S3', c + 12), 0.13, {dur: 34, fadeIn: 4, fadeOut: 18}); });
hit('belt_stop', S('S3', T3.stop) + 4, 0.34);
bed('amb_room', S('S3', T3.jason), E('S3'), 0.12, 14, 6); hit('paper', S('S3', T3.tag) + 4, 0.2);
// S4: counter, map, two countries
bed('amb_hall', S('S4', 0), S('S4', T4.map), 0.12); hit('typing', S('S4', T4.type), 0.3); hit('paper', S('S4', T4.tagUp), 0.25); hit('whoosh', S('S4', T4.map) - 10, 0.28);
hit('pop', S('S4', T4.landed), 0.22);
bed('amb_spain', S('S4', T4.spain), S('S4', T4.snow), 0.26, 2, 1); bed('wheels', S('S4', T4.spain), S('S4', T4.snow), 0.12, 2, 1);
bed('wind', S('S4', T4.snow), S('S5', T5.inside), 0.5, 1, 4); hit('thud', S('S4', T4.wrong), 0.5);
// S5
hit('doors', S('S5', 0), 0.24); hit('wind_gust', S('S5', 14), 0.34);
[T5.inside, T5.gloves, T5.thermals].forEach((c) => hit('cloth', S('S5', c + 2), 0.24));
bed('wind', S('S5', T5.cold), S('S5', T5.spain), 0.46, 1, 1); bed('amb_spain', S('S5', T5.spain), S('S5', T5.doors), 0.26, 1, 1); bed('wind', S('S5', T5.doors), S('S5', T5.indoor) + 6, 0.5, 1, 10);
hit('doors', S('S5', T5.doors), 0.5); bed('amb_room', S('S5', T5.indoor), E('S5'), 0.18);
// S6: retail, then only the receipt
bed('amb_room', S('S6', 0), S('S6', T6.photo), 0.14); bed('amb_room', S('S6', T6.photo), E('S6') + 4, 0.05, 10, 10); hit('shop_bell', S('S6', 1), 0.24);
[T6.jacket, T6.gloves, T6.thermals].forEach((c) => hit('cloth', S('S6', c + 2), 0.3));
hit('beep', S('S6', T6.beep), 0.34); hit('printer', S('S6', T6.receipt), 0.4, {dur: 36}); hit('shutter', S('S6', T6.photo) + 9, 0.4); hit('tear', S('S6', T6.reveal) - 2, 0.32);
// S7
hit('paper', S('S7', T7.morph) + 2, 0.32); [T7.a1, T7.a2, T7.a3].forEach((c) => hit('paper', S('S7', c), 0.12)); hit('stamp', S('S7', T7.a2) + 26, 0.3); hit('paper', S('S7', T7.a3) + 20, 0.2);
// S8
bed('wind', S('S8', 0), S('S8', T8.spain), 0.09); bed('amb_spain', S('S8', T8.spain), S('S8', T8.couple), 0.22, 2, 3); bed('wind', S('S8', T8.couple), E('S8'), 0.07, 4, 30);
hit('pop', S('S8', T8.cta), 0.2); bed('wheels', S('S8', T8.card) + 6, S('S8', T8.card) + 52, 0.42, 6, 18); // the case rolls in under the end card

export const AudioLayer: React.FC = () => (
  <>
    <Audio src={staticFile('audio/music.wav')} volume={musicVolume} />
    {seg.map((s) => (
      <Sequence key={s.id} from={s.start} durationInFrames={Math.ceil(s.durSec * TL.fps) + 6} name={`vo-${s.id}`}><Audio src={staticFile(`audio/narration/${s.id}.wav`)} volume={s.id === 's1a' ? 1.35 : 1} /></Sequence>
    ))}
    {fx.map((e, i) => (
      <Sequence key={i} from={e.at} durationInFrames={e.dur ?? 240} name={`fx-${e.src.split('/').pop()}`}>
        <Audio src={staticFile(e.src)} loop={e.loop} volume={(f) => e.vol * clamp01((f + 1) / Math.max(1, e.fadeIn ?? 1)) * (e.dur && e.fadeOut ? clamp01((e.dur - f) / e.fadeOut) : 1) * (e.loop ? 0.7 * (1 - 0.82 * speaking(e.at + f)) : 1 - 0.5 * speaking(e.at + f))} />
      </Sequence>
    ))}
  </>
);
