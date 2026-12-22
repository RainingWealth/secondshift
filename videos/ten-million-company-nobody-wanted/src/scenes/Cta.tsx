import React from 'react';
import {Avatar, Canvas, CaseLabel, Cast, Label, Node, O, P, Wire, World, IconName} from '../components/Artwork';
import {COPY} from '../config/copy';
import {C} from '../config/theme';
import {useClock} from '../lib/scene';
import {SEG, wordFrame} from '../lib/timeline';
import {mix} from '../lib/anim';

/** The business running with the founder outside its centre. */
const Operating: React.FC<{g: number}> = ({g}) => {
  const hub = [420, 850] as const;
  const people = [{look: 'staff2' as const, p: [205, 725] as const}, {look: 'staff1' as const, p: [635, 725] as const}, {look: 'worker1' as const, p: [420, 1070] as const}];
  const nodes: Array<[number, number, IconName]> = [[420, 640, 'phone'], [190, 970, 'doc'], [650, 970, 'truck']];
  return <>
    {people.map((a, i) => people.slice(i + 1).map((b) => <Wire key={a.look + b.look} a={a.p} b={b.p} p={1} color={C.cyan} width={6} opacity={.5}/>))}
    {people.map((a) => <Wire key={a.look} a={hub} b={a.p} p={1} color={C.cyan}/>)}
    {nodes.map(([x, y, icon]) => <g key={icon}><Wire a={hub} b={[x, y]} p={1} color={C.cyan}/><Node x={x} y={y} r={48} icon={icon} color={C.cyan}/></g>)}
    <Node x={hub[0]} y={hub[1]} r={82} icon="company" color={C.cyan}/>
    {people.map((a) => <Avatar key={a.look} id={`cta-${a.look}`} look={a.look} x={a.p[0]} y={a.p[1]} r={82} t={g} ring={C.cyan} expression="confident"/>)}
  </>;
};

export const CtaScene: React.FC = () => {
  const {g, t, dur} = useClock();
  const want = SEG.cta_2.start - 8;
  const message = wordFrame('cta_3', 'Message') - 4;
  const back = P(t, 0, dur - 60);
  const card = O(g, want, 14);
  const big = O(g, message, 12);
  return <Canvas>
    <World drift={t * .1} dark={.3}/>
    <g transform={`translate(540 880) scale(${mix(1.13, 1, back)}) translate(-540 -880)`}>
      <g transform={`translate(0 ${mix(-60, 0, back)})`}>
        <g transform={`translate(${mix(70, 0, back)} 0)`}><Operating g={g}/></g>
        <Cast look="founder" x={mix(840, 905, P(t, 30, 70))} y={1185} size={.6} t={g} expression="warmSmile" gaze={{x: -6, y: -2}} facing="left"/>
      </g>
    </g>
    <g opacity={card}>
      <rect x="90" y="300" width="900" height="172" rx="30" fill={C.amber}/>
      <rect x="90" y="300" width="900" height="172" rx="30" fill="none" stroke={C.amberSoft} strokeWidth={6 * big}/>
      <Label x={540} y={421} size={96} anchor="middle" fill={C.navy} weight={900}>{COPY.cta}</Label>
      <Label x={540} y={540} size={48} anchor="middle">{COPY.offer}</Label>
    </g>
    <CaseLabel x={540} y={1248} anchor="middle"/>
  </Canvas>;
};
