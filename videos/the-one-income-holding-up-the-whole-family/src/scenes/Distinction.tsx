import React from 'react';
import {Canvas} from '../components/Artwork';
import {Tag} from '../components/Home';
import {PlanBoard} from '../components/Plan';
import {TableThings} from '../components/TableThings';
import {BOY_X, EARNER_X, GIRL_X, PARTNER_X, PLAN_VIEW, Stage} from '../components/Stage';
import {easeInOut, prog} from '../lib/anim';
import {useClock} from '../lib/scene';
import {SEG, wordFrame} from '../lib/timeline';

/** Board state for any frame, so the next scene can fade out exactly what this one ended on. */
export const distinctionCards = (g: number) => {
  const starts = ['s7a', 's7b', 's7c'].map((id) => SEG[id].start);
  const strokes = [wordFrame('s7a', '^replace$'), wordFrame('s7b', '^support$'), wordFrame('s7c', '^depend$')];
  const cards = starts.map((at, i) => ({
    land: 1,
    active: prog(g, at - 5, 14, easeInOut) * (i < 2 ? 1 - prog(g, starts[i + 1] - 5, 14, easeInOut) : 1),
    p: prog(g, at + 2, 22, easeInOut),
    q: prog(g, strokes[i], 18, easeInOut),
  }));
  return {cards, dimIdle: prog(g, starts[0] - 5, 14)};
};

export const DistinctionScene: React.FC = () => {
  const {g} = useClock();
  const {cards, dimIdle} = distinctionCards(g);
  const up = {y: -4};
  return <Canvas>
    <Stage g={g} view={PLAN_VIEW} time={1} turn={1}
      people={[
        {who: 'earner', x: EARNER_X, expression: 'reflective', gaze: {x: 4, ...up}},
        {who: 'girl', x: GIRL_X, expression: 'neutral', gaze: g % 150 < 90 ? up : {x: -5}},
        {who: 'boy', x: BOY_X, expression: 'neutral', gaze: (g + 60) % 170 < 100 ? up : {x: 5}},
        {who: 'partner', x: PARTNER_X, expression: 'reflective', gaze: {x: -4, ...up}},
      ]}
      onTable={<TableThings/>}/>
    <PlanBoard g={g} open={1} cards={cards} dimIdle={dimIdle}/>
    <Tag/>
  </Canvas>;
};
