import React from 'react';
import {Canvas} from '../components/Artwork';
import {CuteRig} from '../components/characters/CuteRig';
import {PayShield} from '../components/Icons';
import {Injured} from '../components/Injured';
import {BOARD, PlanBoard} from '../components/Plan';
import {NightRoom, Tag} from '../components/Sets';
import {at, toRig} from '../lib/act';
import {clamp01, easeInOut, easeOut, lin, mix, prog} from '../lib/anim';
import {useClock} from '../lib/scene';
import {SCENE, SEG} from '../lib/timeline';

/** Board state: the three kinds of cover arrive one at a time, then each is explained in turn. */
export const coverCards = (g: number) => {
  const starts = ['c2', 'c3', 'c4'].map((id) => SEG[id].start);
  const strokes = [at('c2', '^during') - 14, at('c3', '^support'), at('c4', '^depend')];
  const lands = [starts[0] - 8, starts[0] - 3, starts[0] + 2];
  const cards = starts.map((s, i) => ({
    land: prog(g, lands[i], 12, easeOut),
    active: prog(g, s + (i ? -5 : 6), 14, easeInOut) * (i < 2 ? 1 - prog(g, starts[i + 1] - 5, 14, easeInOut) : 1),
    p: prog(g, s + (i ? 2 : 14), 22, easeInOut),
    q: prog(g, strokes[i], i ? 18 : 24, easeInOut),
    // Income protection only: the red gap pulses, and after the partial bridge the part still open is bracketed.
    pulse: i ? 0 : g >= at('c2', '^may') - 2 && g < at('c2', '^during') - 14 ? Math.sin((g - at('c2', '^may') + 2) / (at('c2', '^during') - 12 - at('c2', '^may')) * Math.PI * 2) ** 2 : 0,
    mark: i ? 0 : prog(g, at('c2', '^disability') - 2, 12, easeInOut),
  }));
  return {cards, dimIdle: prog(g, starts[0] + 6, 14)};
};

export const Couple: React.FC<{g: number}> = ({g}) => {
  const c3 = SEG.c3.start, c4 = SEG.c4.start;
  const comfort = prog(g, c3 - 4, 12, easeInOut) * (1 - prog(g, c4 - 4, 12, easeInOut));
  // She walks over to the chair before resting her hand on him, so the arm keeps its own length.
  // As large as fits: his head stays under the plan card and his cast above the captions.
  const him = {x: 690, y: 1316, size: .7};
  const reach = 216 * him.size / .55;
  const step = prog(g, c3 - 10, 16, easeInOut) * (1 - prog(g, c4 - 4, 14, easeInOut));
  // She is taller, so she stands a little nearer: her feet may sit behind the captions.
  const her = {x: mix(272, him.x - reach, step), y: 1352 - Math.abs(Math.sin(step * Math.PI * 2)) * 8, size: him.size};
  const shoulder: [number, number] = [him.x - 148 * him.size, him.y - 385 * him.size];
  const hand = toRig(shoulder, her.x, her.y, her.size, 3 * comfort);
  const rest: [number, number] = [136, -254];
  const up = g < c3 ? (g >= at('c2', '^during') ? 1 : -4) : g < c4 ? 1 : -4;
  const facing = g >= at('c2', '^during') && g < c3;
  const rachel = {look: 'rachel' as const, t: g, size: her.size, position: {x: her.x, y: her.y}, lean: 3 * comfort,
    expression: (g < SEG.c2.start ? 'sad' : g < c4 ? 'concerned' : 'determined') as 'sad' | 'concerned' | 'determined', gaze: {x: comfort > .5 || facing ? 5 : 3, y: up},
    arms: {right: {elbow: [mix(138, 176, comfort), mix(-355, -362, comfort)] as [number, number], wrist: [mix(rest[0], hand[0], comfort), mix(rest[1], hand[1], comfort)] as [number, number]}}};
  return <g>
    <CuteRig {...rachel}/>
    <Injured x={him.x} y={him.y} size={him.size} t={g} expression={g < SEG.c2.start ? 'sad' : g < c4 ? 'concerned' : 'neutral'} gaze={{x: comfort > .5 || facing ? -5 : -3, y: up}}/>
    {comfort > .5 ? <CuteRig {...rachel} part="arms"/> : null}
  </g>;
};

export const BOARD_SCALE = .72;
export const CoversScene: React.FC = () => {
  const {g} = useClock();
  const from = SCENE.covers.start, turnIn = SEG.c2.start - 16;
  const open = prog(g, turnIn - 2, 10, easeInOut);
  const shield = 1 - prog(g, turnIn + 2, 9, easeInOut);
  const gap = at('c1', 'gap');
  const grow = prog(g, gap - 3, 6, easeOut);
  const k = prog(g, SEG.c2.start, SCENE.covers.end - SEG.c2.start, lin);
  // A small punch on each new sentence, and once inside the long first one.
  const punch = [at('c2', '^during'), SEG.c3.start, SEG.c4.start].reduce((z, f) => z + .035 * Math.sin(Math.PI * clamp01((g - f + 3) / 18)), 1);
  const {cards, dimIdle} = coverCards(g);
  // A cyan ring leaves the board on 'during' and again on 'disability', so the long sentence keeps moving.
  const rings = [at('c2', '^during'), at('c2', '^disability')];
  return <Canvas>
    <NightRoom z={1.1 + .06 * k} px={560} sy={1090} dark={mix(.56, .4, prog(g, from, 60, lin))} glow={.8} floor={1150}/>
    <Couple g={g}/>
    {open > 0 ? <g transform={`translate(540 ${BOARD.y + 14 - (punch - 1) * BOARD.h * BOARD_SCALE / 2}) scale(${BOARD_SCALE * punch * mix(.3, 1, open)}) translate(-540 ${-BOARD.y})`} opacity={clamp01(open * 2)}>
      <PlanBoard g={g} open={1} cards={cards} dimIdle={dimIdle} rise={12}/>
    </g> : null}
    {shield > 0 ? <g opacity={shield}><PayShield x={540} y={mix(525, 470, 1 - shield)} s={(1.8 + .4 * grow + .08 * Math.sin((g - from) / 5)) * mix(.5, 1, shield)} g={g}/></g> : null}
    {rings.map((f) => {const r = (g - f) / 18; return r > 0 && r < 1 ? <rect key={f} x={207 - r * 60} y={276 - r * 40} width={666 + r * 120} height={497 + r * 50} rx={30 + r * 30} fill="none" stroke="#21C6D7" strokeWidth={16 * (1 - r)} opacity={1 - r}/> : null;})}
    <Tag y={246}/>
  </Canvas>;
};
