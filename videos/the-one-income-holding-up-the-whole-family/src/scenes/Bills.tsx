import React from 'react';
import {Canvas} from '../components/Artwork';
import {Budget} from '../components/Budget';
import {lerpView, Tag} from '../components/Home';
import {BILLS_VIEW, BOY_X, EARNER_X, Feed, GIRL_X, PARTNER_X, Stage, WIDE} from '../components/Stage';
import {easeInOut, prog} from '../lib/anim';
import {useClock} from '../lib/scene';
import {wordFrame} from '../lib/timeline';

export const BillsScene: React.FC = () => {
  const {g, t} = useClock();
  const words = ['mortgage', 'childcare', 'groceries'].map((w) => wordFrame('s2', w));
  const bills = words.map((at) => ({land: prog(g, at - 5, 12, (x) => x), stamp: prog(g, at + 7, 7)}));
  const down = {y: 5};
  return <Canvas>
    <Stage g={g} view={lerpView(WIDE, BILLS_VIEW, prog(t, 0, 26, easeInOut))} time={0}
      people={[
        {who: 'earner', x: EARNER_X, expression: 'concerned', gaze: {x: 4, y: 4}},
        {who: 'girl', x: GIRL_X, expression: 'neutral', gaze: down},
        {who: 'boy', x: BOY_X, expression: 'neutral', gaze: down},
        {who: 'partner', x: PARTNER_X, expression: 'concerned', gaze: {x: -5, y: 4}},
      ]}
      onTable={<><Budget g={g} income={1} bills={bills}/><Feed x={EARNER_X} p={1}/></>}/>
    <Tag/>
  </Canvas>;
};
