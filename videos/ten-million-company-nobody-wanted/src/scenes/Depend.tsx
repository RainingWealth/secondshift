import React from 'react';
import {Canvas, Cam, Card, Cast, Headline, Icon, INK, Label, Node, O, P, PAPER, Table, Wire, World, Avatar} from '../components/Artwork';
import {COPY} from '../config/copy';
import {C} from '../config/theme';
import {useClock} from '../lib/scene';
import {SEG, wordFrame} from '../lib/timeline';
import {mix} from '../lib/anim';

const Call: React.FC<{g: number; f: number}> = ({g, f}) => {
  const p = O(f, 6, 30);
  const buzz = Math.sin(f * 2.4) * (f > 14 && f < 40 ? 7 : 0);
  return <>
    <Cast look="customerRep" x={245} y={1010} size={.62} t={g} gesture="phone" expression="expectant" gaze={{x: 4}}/>
    <Cast look="founder" x={830} y={1215} size={.66} t={g} gesture="phone" expression="concerned" facing="left"/>
    <Wire a={[330, 650]} b={[760, 800]} p={p} bend={120} width={11}/>
    <g transform={`translate(${mix(330, 690, P(f, 12, 30)) + buzz} ${mix(650, 660, P(f, 12, 30)) - 60 * Math.sin(Math.PI * P(f, 12, 30))})`}><Node x={0} y={0} r={62} icon="phone" color={C.amber}/></g>
  </>;
};

const Approval: React.FC<{g: number; f: number}> = ({g, f}) => <>
  <Cast look="staff1" x={300} y={1175} size={.82} t={g} posture="seated" gesture="rest" expression="expectant" gaze={{x: 5}}/>
  <Table y={960}/>
  <g transform="translate(600 850) rotate(4)">
    <rect x="0" y="0" width="360" height="330" rx="10" fill={PAPER}/>
    <Label x={180} y={70} size={46} anchor="middle" fill={INK}>{COPY.approval}</Label>
    <path d="M40 115H320 M40 150H290 M40 185H310" stroke="#A9B1B8" strokeWidth="10" strokeLinecap="round"/>
    <path d="M40 280H320" stroke={C.redDeep} strokeWidth="5"/>
    <path d="M45 245l28 28 M73 245l-28 28" stroke={C.redDeep} strokeWidth="7" strokeLinecap="round"/>
  </g>
  {/* pen hovering, never signing */}
  <g transform={`translate(780 ${1040 + Math.sin(f / 9) * 10}) rotate(38)`}><rect x="-12" y="-170" width="24" height="160" rx="10" fill="#405773"/><path d="M-12 -12L0 26L12 -12Z" fill={C.amberSoft}/></g>
  <g opacity={O(f, 10, 16)}>
    <Avatar id="ap-f" look="founder" x={790} y={610} r={105} t={g}/>
    <Wire a={[790, 735]} b={[780, 838]} p={O(f, 18, 18)}/>
  </g>
</>;

const Process: React.FC<{g: number; f: number}> = ({g, f}) => <>
  {[['doc', 210], ['gear', 440], ['truck', 900]].map(([icon, x], i) => <g key={icon} opacity={O(f, i * 6, 10)}>
    <Card x={(x as number) - 90} y={860} w={180} h={180}/>
    <Icon name={icon as 'doc'} x={x as number} y={950} size={110} color={C.cyan}/>
  </g>)}
  <path d="M305 950H345 M535 950H575 M765 950H805" stroke={C.mute2} strokeWidth="10" strokeLinecap="round"/>
  <rect x="580" y="860" width="180" height="180" rx="22" fill={C.navy} stroke={C.amber} strokeWidth="7" strokeDasharray="22 16"/>
  <g opacity={O(f, 24, 14)}>
    <Avatar id="pm-f" look="founder" x={670} y={590} r={130} t={g}/>
    <Wire a={[670, 740]} b={[670, 850]} p={O(f, 34, 22)} width={11}/>
  </g>
</>;

export const DependScene: React.FC = () => {
  const {g} = useClock();
  const starts = ['depend_1', 'depend_2', 'depend_3'].map((id, i) => (i ? SEG[id].start - 6 : 0));
  const beat = g >= starts[2] ? 2 : g >= starts[1] ? 1 : 0;
  const f = g - (beat ? starts[beat] : SEG.depend_1.start - 4);
  const label = [COPY.customers, COPY.decisions, COPY.knowhow][beat];
  const View = [Call, Approval, Process][beat];
  return <Canvas>
    <World drift={g * .15} dark={.4}/>
    <Cam z={1 + .05 * P(f, 0, 80)} y={850}><View g={g} f={f}/></Cam>
    <Headline lines={[label]} f={f} at={beat === 0 ? wordFrame('depend_1', 'called') - SEG.depend_1.start - 14 : 8} y={340} size={82} accent={0}/>
  </Canvas>;
};
