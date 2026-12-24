import React from 'react';
import {Canvas} from '../components/Artwork';
import {ALL_BILLS, Budget, SHEET} from '../components/Budget';
import {lerpView, Tag} from '../components/Home';
import {PlanBoard} from '../components/Plan';
import {TableThings} from '../components/TableThings';
import {BOY_X, EARNER_X, GIRL_X, PARTNER_X, PLAN_VIEW, Stage, WIDE} from '../components/Stage';
import {easeInOut, easeOut, lin, mix, prog} from '../lib/anim';
import {useClock} from '../lib/scene';
import {wordFrame} from '../lib/timeline';

/** Hard cut to everyone at the table. The sheet lifts and narrows above the captions while the camera pulls back, then hands over to the board in 8 frames. */
export const ReframeScene: React.FC = () => {
  const {g, t} = useClock();
  const plan = wordFrame('s6', '^plan$'), what = wordFrame('s6', '^what$'), happens = wordFrame('s6', '^happens$');
  const move = prog(t, 0, 18, easeOut);
  const lift = prog(t, 0, 18, easeOut);
  const swap = prog(g, plan - 12, 8, lin);
  const open = mix(.7, 1, prog(g, plan - 12, 12, easeInOut));
  const gaze = {x: 4, y: swap > 0 ? -3 : 4};
  const sheet = swap < 1 ? <g opacity={1 - swap} transform={`translate(540 ${mix(SHEET.y, 735, lift)}) scale(${mix(1, .55, lift)}) translate(-540 ${-SHEET.y})`}>
    <Budget g={g} income={1} bills={ALL_BILLS} broken={1} dim={1}/>
  </g> : null;
  return <Canvas>
    <Stage g={g} view={lerpView(WIDE, PLAN_VIEW, move)} time={1} turn={1}
      people={[
        {who: 'earner', x: EARNER_X, expression: 'reflective', gaze},
        {who: 'girl', x: GIRL_X, expression: 'neutral', gaze: {y: gaze.y}},
        {who: 'boy', x: BOY_X, expression: 'neutral', gaze: {y: gaze.y}},
        {who: 'partner', x: PARTNER_X, expression: 'reflective', gaze: {...gaze, x: -4}},
      ]}
      onTable={<>
        <g opacity={prog(t, 6, 8)}><TableThings/></g>
        {t < 1 ? sheet : null}
      </>} front={t < 1 ? null : sheet}/>
    {swap > 0 ? <g opacity={swap}><PlanBoard g={g} open={open} cards={[plan, what, happens].map((at) => ({land: prog(g, at - 3, 14), active: 0}))}/></g> : null}
    <Tag/>
  </Canvas>;
};
