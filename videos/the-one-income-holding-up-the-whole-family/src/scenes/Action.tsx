import React from 'react';
import {Easing} from 'remotion';
import {Canvas, Label} from '../components/Artwork';
import {lerpView, Tag} from '../components/Home';
import {BOARD, PlanBoard, PlanSheet} from '../components/Plan';
import {TableThings} from '../components/TableThings';
import {BOY_X, EARNER_X, END_VIEW, GIRL_X, PARTNER_X, PLAN_VIEW, Stage} from '../components/Stage';
import {COPY} from '../config/copy';
import {C} from '../config/theme';
import {easeInOut, easeOut, lin, prog} from '../lib/anim';
import {useClock} from '../lib/scene';
import {wordFrame} from '../lib/timeline';
import {distinctionCards} from './Distinction';

export const ActionScene: React.FC = () => {
  const {g, t} = useClock();
  const review = wordFrame('s8', '^review$');
  const move = prog(t, 4, 34, easeInOut);
  // The plan arrives once the camera is nearly down, so no hands cross its words and it stays above the captions.
  const sheet = prog(t, 22, 6, lin);
  // End card: the wash lands first (6 frames), then all the text in 8, finished by frame 1202.
  const start = Math.min(review - 12, 1188);
  const wash = prog(g, start, 6, lin);
  const card = prog(g, start + 6, 8, easeOut);
  const out = prog(t, 0, 12, Easing.in(Easing.cubic));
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
        <g opacity={sheet}><PlanSheet/></g>
      </>}/>
    {card > 0 ? null : <Tag opacity={1 - move}/>}
    {out < 1 ? <g transform={`translate(0 ${-(BOARD.y + BOARD.h + 40) * out})`}><PlanBoard g={g} open={1} cards={last.cards} dimIdle={last.dimIdle}/></g> : null}
    <defs><linearGradient id="endWash" x2="0" y2="1"><stop stopColor={C.navy} stopOpacity=".95"/><stop offset=".8" stopColor={C.navy} stopOpacity=".88"/><stop offset="1" stopColor={C.navy} stopOpacity="0"/></linearGradient></defs>
    <rect width="1080" height="820" fill="url(#endWash)" opacity={wash}/>
    {card > 0 ? <g opacity={card}>
      {COPY.endCard.map((line, i) => <Label key={line} x={540} y={348 + i * 98} size={84} anchor="middle" weight={900} fill={i === 2 ? C.cyan : C.white}>{line}</Label>)}
    </g> : null}
    {card > 0 ? <g opacity={card}>
      <rect x="92" y="596" width="896" height="104" rx="52" fill="#050D18" opacity=".4"/>
      <rect x="92" y="586" width="896" height="104" rx="52" fill={C.cyan}/>
      <Label x={540} y={654} size={51} anchor="middle" fill={C.navy} weight={800} spacing={-.8}>{COPY.cta}</Label>
    </g> : null}
    {card > 0 ? <Tag y={718} opacity={card}/> : null}
  </Canvas>;
};
