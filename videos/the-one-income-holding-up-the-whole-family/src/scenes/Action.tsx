import React from 'react';
import {Canvas, Label} from '../components/Artwork';
import {lerpView, Tag} from '../components/Home';
import {PlanBoard, PlanSheet} from '../components/Plan';
import {TableThings} from '../components/TableThings';
import {BOY_X, EARNER_X, END_VIEW, GIRL_X, PARTNER_X, PLAN_VIEW, Stage} from '../components/Stage';
import {COPY} from '../config/copy';
import {C} from '../config/theme';
import {easeInOut, easeOut, mix, prog} from '../lib/anim';
import {useClock} from '../lib/scene';
import {wordFrame} from '../lib/timeline';
import {distinctionCards} from './Distinction';

export const ActionScene: React.FC = () => {
  const {g, t} = useClock();
  const review = wordFrame('s8', '^review$');
  const move = prog(t, 6, 34, easeInOut);
  const sheet = prog(t, 8, 22, easeOut);
  const card = prog(g, review - 12, 12, easeInOut);
  const panel = prog(g, review - 8, 8, easeInOut);
  const out = prog(t, 0, 10, easeInOut);
  const last = distinctionCards(g);
  return <Canvas>
    <Stage g={g} view={lerpView(PLAN_VIEW, END_VIEW, move)} time={1} turn={1}
      people={[
        {who: 'earner', x: EARNER_X, expression: 'warmSmile', gaze: {x: 3}},
        {who: 'girl', x: GIRL_X, expression: 'warmSmile', gaze: {x: -2}},
        {who: 'boy', x: BOY_X, expression: 'warmSmile', gaze: {x: 2}},
        {who: 'partner', x: PARTNER_X, expression: 'warmSmile', gaze: {x: -3}},
      ]}
      onTable={<>
        {sheet < 1 ? <g opacity={1 - sheet}><TableThings/></g> : null}
        <g opacity={sheet} transform={`translate(0 ${mix(-120, 0, sheet)})`}><PlanSheet/></g>
      </>}/>
    {out < 1 ? <g opacity={1 - out} transform={`translate(0 ${-60 * out})`}><PlanBoard g={g} open={1} cards={last.cards} dimIdle={last.dimIdle}/></g> : null}
    <defs><linearGradient id="endWash" x2="0" y2="1"><stop stopColor={C.navy} stopOpacity=".95"/><stop offset=".8" stopColor={C.navy} stopOpacity=".88"/><stop offset="1" stopColor={C.navy} stopOpacity="0"/></linearGradient></defs>
    <rect width="1080" height="850" fill="url(#endWash)" opacity={card}/>
    {card > 0 ? <g opacity={card}>
      {COPY.endCard.map((line, i) => <Label key={line} x={540} y={386 + i * 98} size={84} anchor="middle" weight={900} fill={i === 2 ? C.cyan : C.white}>{line}</Label>)}
    </g> : null}
    {panel > 0 ? <g opacity={panel}>
      <rect x="92" y="634" width="896" height="104" rx="52" fill="#050D18" opacity=".4"/>
      <rect x="92" y="624" width="896" height="104" rx="52" fill={C.cyan}/>
      <Label x={540} y={692} size={51} anchor="middle" fill={C.navy} weight={800} spacing={-.8}>{COPY.cta}</Label>
    </g> : null}
    <Tag y={card > 0 ? 756 : 230} opacity={card > 0 ? card : 1 - move}/>
  </Canvas>;
};
