import React from 'react';
import {Canvas} from '../components/Artwork';
import {ALL_BILLS, Budget, Shield} from '../components/Budget';
import {Armchair, lerpView, Tag} from '../components/Home';
import {PARTNER_X, Stage, STUDY} from '../components/Stage';
import {easeInOut, prog} from '../lib/anim';
import {useClock} from '../lib/scene';
import {wordFrame} from '../lib/timeline';
import {RESTING} from './Interruption';

export const STUDY_X = 790;
/** The cut in from the evening wide: the children have left the table and the partner has sat down. */
const CUT_IN = {z: 1.09, sy: 810, px: 535};

export const AssumptionScene: React.FC = () => {
  const {g, t, dur} = useClock();
  const interrupted = wordFrame('s4', '^interrupted');
  const promise = wordFrame('s5', '^promise$'), nothing = wordFrame('s5', '^nothing$'), wrong = wordFrame('s5', '^wrong');
  const broken = prog(g, interrupted, 12);
  return <Canvas>
    <Stage g={g} view={lerpView(CUT_IN, STUDY, prog(t, 0, dur, easeInOut))} time={1} turn={1}
      behind={<>
        <Armchair x={200}/>
        <Shield x={500} y={440} show={prog(g, promise, 14)} gone={prog(g, nothing + 4, wrong - nothing + 20, (x) => x)}/>
      </>}
      people={[
        RESTING,
        {who: 'partner', x: STUDY_X, expression: 'reflective', gaze: {x: -4, y: 4}},
      ]}
      onTable={<Budget g={g} income={1} bills={ALL_BILLS} broken={broken} dim={1}/>}/>
    <Tag/>
  </Canvas>;
};
