import React from 'react';
import {Canvas} from '../components/Artwork';
import {ALL_BILLS, Budget, Shield} from '../components/Budget';
import {Armchair, Chair, lerpView, Tag} from '../components/Home';
import {Feed, GIRL_X, PARTNER_X, Stage, STUDY, WIDE} from '../components/Stage';
import {easeInOut, prog} from '../lib/anim';
import {useClock} from '../lib/scene';
import {wordFrame} from '../lib/timeline';
import {RESTING} from './Interruption';

export const STUDY_X = 790;

export const AssumptionScene: React.FC = () => {
  const {g, t, dur} = useClock();
  const interrupted = wordFrame('s4', '^interrupted');
  const promise = wordFrame('s5', '^promise$'), nothing = wordFrame('s5', '^nothing$'), wrong = wordFrame('s5', '^wrong');
  const broken = prog(g, interrupted, 12);
  const swap = prog(t, 0, 16, easeInOut);
  return <Canvas>
    <Stage g={g} view={lerpView(WIDE, STUDY, prog(t, 10, dur - 10, easeInOut))} time={1} turn={1}
      behind={<>
        <Armchair x={200}/>
        {swap < 1 ? <g opacity={1 - swap}><Chair x={PARTNER_X}/></g> : null}
        <Shield x={500} y={440} show={prog(g, promise, 14)} gone={prog(g, nothing + 4, wrong - nothing + 20, (x) => x)}/>
      </>}
      people={[
        RESTING,
        {who: 'girl', x: GIRL_X + 30, expression: 'neutral', gaze: {x: -5}, opacity: 1 - prog(t, 0, 9)},
        {who: 'partner', x: STUDY_X, expression: 'reflective', gesture: 'chin', gaze: {x: -4, y: 5}, opacity: prog(t, 5, 10)},
      ]}
      onTable={<><Budget g={g} income={1} bills={ALL_BILLS} broken={broken} dim={1}/><Feed x={200} p={1} broken={broken} dim={1}/></>}/>
    <Tag/>
  </Canvas>;
};
