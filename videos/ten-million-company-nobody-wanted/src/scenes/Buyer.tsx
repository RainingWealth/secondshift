import React from 'react';
import {Canvas, Card, Cast, Headline, Icon, INK, Label, Node, O, P, PAPER, Table, Wire, World} from '../components/Artwork';
import {COPY} from '../config/copy';
import {C} from '../config/theme';
import {useClock} from '../lib/scene';
import {wordFrame} from '../lib/timeline';
import {mix} from '../lib/anim';

export const BuyerScene: React.FC = () => {
  const {g, t} = useClock();
  const hits = [wordFrame('buyer_2', 'customers'), wordFrame('buyer_2', 'decisions'), wordFrame('buyer_2', 'momentum')];
  const they = wordFrame('buyer_2', '^They');
  const find = wordFrame('buyer_2', 'stepped') - 6;
  // Track down past revenue and history to the three questions.
  const scroll = mix(0, -200, P(g, they - 6, 30));
  const centre = [330, 610] as const;
  const nodes = [[150, 520], [500, 505], [330, 760]] as const;
  return <Canvas>
    <World drift={t * .25} dark={.35}/>
    <Cast look="founder" x={850} y={940} size={.52} t={g} posture="seated" gesture="rest" expression={g >= hits[0] ? 'worried' : 'confident'} gaze={{x: -5, y: 4}} facing="left"/>
    {nodes.map((n, i) => <g key={i}>
      <Wire a={centre} b={n} p={1}/>
      <Node x={n[0]} y={n[1]} r={52} icon={(['phone', 'team', 'gear'] as const)[i]} color={g >= hits[i] ? C.amber : C.mute2}/>
      <circle cx={n[0]} cy={n[1]} r={74} fill={C.navy} opacity={.65 * O(g, hits[i], 6) * (1 - O(g, hits[i] + 14, 18))}/>
    </g>)}
    <Node x={centre[0]} y={centre[1]} r={66} icon="company" color={C.amber}/>
    <Table y={790}/>
    <defs><clipPath id="sheet"><rect x="90" y="800" width="900" height="460" rx="18"/></clipPath></defs>
    <Card x={90} y={800} w={900} h={460} r={18} fill={PAPER} stroke="#C9C4B8"/>
    <g clipPath="url(#sheet)">
      <g transform={`translate(0 ${scroll})`}>
        {[COPY.revenue, COPY.history].map((row, i) => <g key={row}>
          <Label x={140} y={960 + i * 100} size={52} fill="#66758A">{row}</Label>
          <Icon name="check" x={910} y={942 + i * 100} size={70} color="#66758A" width={11}/>
          <path d={`M140 ${995 + i * 100}H950`} stroke="#C9C4B8" strokeWidth="4"/>
        </g>)}
        {COPY.buyerQuestions.map((q, i) => <g key={i}>
          <rect x="120" y={1100 + i * 120} width="840" height="108" rx="16" fill={g >= hits[i] ? '#FFDFA3' : '#E5E0D5'}/>
          <Label x={150} y={1144 + i * 120} size={40} fill={INK}>{q[0]}</Label>
          <Label x={150} y={1190 + i * 120} size={40} fill={INK}>{q[1]}</Label>
          <g opacity={O(g, hits[i], 8)}><Label x={900} y={1182 + i * 120} size={80} anchor="middle" fill={C.amberDeep} weight={900}>?</Label></g>
        </g>)}
      </g>
      <rect x="90" y="800" width="900" height="86" fill="#273344"/>
      <Label x={540} y={858} size={40} anchor="middle" spacing={3}>{COPY.checklist}</Label>
    </g>
    {g >= find ? <>
      <Headline lines={[COPY.finding[0]]} f={g} at={find} y={300} size={72}/>
      <Headline lines={[COPY.finding[1]]} f={g} at={find + 8} y={385} size={60} fill={C.amber}/>
    </> : null}
  </Canvas>;
};
