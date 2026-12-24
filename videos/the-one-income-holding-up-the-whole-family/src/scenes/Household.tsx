import React from 'react';
import {Canvas} from '../components/Artwork';
import {Budget} from '../components/Budget';
import {lerpView, Tag} from '../components/Home';
import {BOY_X, EARNER_X, Feed, GIRL_X, PARTNER_X, Stage, WIDE} from '../components/Stage';
import {clamp01, easeInOut, prog} from '../lib/anim';
import {useClock} from '../lib/scene';
import {wordFrame} from '../lib/timeline';

export const NO_BILLS = [0, 1, 2].map(() => ({land: 0, stamp: 0}));
const TIGHT = {z: 1.7, sy: 1080, px: 215};

export const HouseholdScene: React.FC = () => {
  const {g, t} = useClock();
  const one = wordFrame('s2', '^one$');
  const flow = prog(g, one - 1, 30, easeInOut);
  const view = lerpView(TIGHT, WIDE, prog(t, 8, 30, easeInOut));
  const holding = g < one + 14;
  return <Canvas>
    <Stage g={g} view={view} time={0}
      people={[
        {who: 'earner', x: EARNER_X, expression: 'concerned', ...(holding ? {gesture: 'phoneBoth' as const, item: 'phone' as const, gaze: {y: 4}} : {gaze: {x: 4, y: 3}})},
        {who: 'girl', x: GIRL_X, expression: 'warmSmile', gaze: {x: -3}},
        {who: 'boy', x: BOY_X, expression: 'neutral', gaze: {y: 3}},
        {who: 'partner', x: PARTNER_X, expression: g > one ? 'concerned' : 'neutral', gaze: {x: -5, y: 1}},
      ]}
      onTable={<>
        <Budget g={g} income={clamp01((flow - .35) / .65)} bills={NO_BILLS}/>
        <Feed x={EARNER_X} p={clamp01(flow / .35)}/>
      </>}/>
    <Tag opacity={prog(t, 26, 10)}/>
  </Canvas>;
};
