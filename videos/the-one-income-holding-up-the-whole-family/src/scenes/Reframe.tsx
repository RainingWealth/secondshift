import React from 'react';
import {Canvas} from '../components/Artwork';
import {ALL_BILLS, Budget} from '../components/Budget';
import {Armchair, Chair, lerpView, Tag} from '../components/Home';
import {PlanBoard} from '../components/Plan';
import {TableThings} from '../components/TableThings';
import {BOY_X, EARNER_X, Feed, GIRL_X, PARTNER_X, PLAN_VIEW, Stage, STUDY} from '../components/Stage';
import {easeInOut, mix, prog} from '../lib/anim';
import {useClock} from '../lib/scene';
import {wordFrame} from '../lib/timeline';
import {STUDY_X} from './Assumption';

export const ReframeScene: React.FC = () => {
  const {g, t} = useClock();
  const plan = wordFrame('s6', '^plan$'), what = wordFrame('s6', '^what$'), happens = wordFrame('s6', '^happens$');
  const move = prog(t, 0, 30, easeInOut);
  const lift = prog(t, 0, 12, easeInOut);
  const open = prog(g, plan - 12, 16, easeInOut);
  const kids = prog(t, 9, 8);
  return <Canvas>
    <Stage g={g} view={lerpView(STUDY, PLAN_VIEW, move)} time={1} turn={1}
      behind={<>
        {move < 1 ? <g opacity={1 - move}><Armchair x={200}/></g> : null}
        <g opacity={kids}><Chair x={GIRL_X} s={.8}/><Chair x={BOY_X} s={.8}/></g>
      </>}
      people={[
        {who: 'earner', x: mix(200, EARNER_X, move), expression: 'reflective', slump: 1 - move, drop: 14 * (1 - move), lean: -6 * (1 - move),
          gesture: move < .5 ? 'rest' : 'onTable', hands: move >= .5, gaze: {x: 4, y: -3}},
        {who: 'girl', x: GIRL_X, expression: 'neutral', gaze: {y: -4}, opacity: kids, seat: false},
        {who: 'boy', x: BOY_X, expression: 'neutral', gaze: {y: -4}, opacity: kids, seat: false},
        {who: 'partner', x: mix(STUDY_X, PARTNER_X, move), expression: 'reflective', gesture: move < .4 ? 'chin' : 'onTable', gaze: {x: -4, y: move < .4 ? 5 : -3}},
      ]}
      onTable={<>
        <g opacity={prog(g, plan, 16)}><TableThings/></g>
        {lift < 1 ? <g opacity={1 - lift} transform={`translate(0 ${-70 * lift})`}>
          <Budget g={g} income={1} bills={ALL_BILLS} broken={1} dim={1}/><Feed x={mix(200, EARNER_X, move)} p={1} broken={1} opacity={1 - prog(t, 0, 10)}/>
        </g> : null}
      </>}/>
    {open > .3 ? <g opacity={Math.max(0, Math.min(1, (open - .3) / .45))}><PlanBoard g={g} open={open} cards={[plan, what, happens].map((at) => ({land: prog(g, at - 3, 14), active: 0}))}/></g> : null}
    <Tag/>
  </Canvas>;
};
