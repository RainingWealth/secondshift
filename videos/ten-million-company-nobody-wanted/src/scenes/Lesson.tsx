import React from 'react';
import {Avatar, Canvas, Card, Cast, Headline, Icon, Label, Node, O, P, Wire, World, lerp2, IconName} from '../components/Artwork';
import {COPY} from '../config/copy';
import {C} from '../config/theme';
import {useClock} from '../lib/scene';
import {SEG, wordFrame} from '../lib/timeline';
import {mix} from '../lib/anim';

const ICONS: IconName[] = ['phone', 'team', 'gear', 'truck', 'doc', 'calendar'];
const HUB = [540, 830] as const;
const RING = ICONS.map((_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 3;
  return [540 + 360 * Math.cos(a), 830 + 310 * Math.sin(a)] as const;
});

/** Founder-centred web that tightens around him. */
const Around: React.FC<{g: number}> = ({g}) => {
  const pull = P(g, SEG.lesson_3.start, 40);
  return <>
    {RING.map((n, i) => {
      const at = lerp2(n, HUB, pull * .42);
      return <g key={i}><Wire a={HUB} b={at} p={1} width={10}/><Node x={at[0]} y={at[1]} r={66} icon={ICONS[i]} color={C.amber}/></g>;
    })}
    <Avatar id="lesson-f" look="founder" x={HUB[0]} y={HUB[1]} r={mix(125, 165, pull)} t={g} expression="reflective"/>
  </>;
};

/** Ownership spread: named role cards, a written workflow, a second person leading the meeting. */
const Spread: React.FC<{g: number; from: number}> = ({g, from}) => {
  const roles = [{look: 'staff2' as const, x: 205, icon: 'phone' as const}, {look: 'staff1' as const, x: 540, icon: 'gear' as const}, {look: 'worker1' as const, x: 875, icon: 'truck' as const}];
  return <>
    {roles.map((r, i) => {
      const p = O(g, from + i * 8, 16);
      return <g key={r.look} opacity={p} transform={`translate(0 ${(1 - p) * 40})`}>
        <Card x={r.x - 140} y={520} w={280} h={290} stroke={C.cyan}/>
        <Avatar id={`role-${r.look}`} look={r.look} x={r.x} y={650} r={105} t={g} ring={C.cyan} expression="confident"/>
        <Node x={r.x + 92} y={745} r={44} icon={r.icon} color={C.cyan}/>
        <Label x={r.x} y={792} size={30} anchor="middle" fill={C.mute2} spacing={2}>{COPY.roles[i]}</Label>
      </g>;
    })}
    <Wire a={[345, 665]} b={[400, 665]} p={O(g, from + 26, 10)} color={C.cyan}/>
    <Wire a={[680, 665]} b={[735, 665]} p={O(g, from + 26, 10)} color={C.cyan}/>
    <g opacity={O(g, from + 30, 16)}>
      <Card x={65} y={850} w={430} h={390} stroke={C.cyan}/>
      {[0, 1, 2, 3].map((i) => <g key={i}>
        <rect x="105" y={885 + i * 84} width="350" height="62" rx="12" fill="#2D3F5C"/>
        <Icon name="check" x={142} y={916 + i * 84} size={46} color={C.cyan} width={12}/>
        <path d={`M190 ${916 + i * 84}h${230 - (i % 2) * 60}`} stroke={C.mute2} strokeWidth="10" strokeLinecap="round"/>
      </g>)}
    </g>
    <g opacity={O(g, from + 40, 16)}>
      <Card x={530} y={850} w={485} h={390} stroke={C.cyan}/>
      <defs><clipPath id="meet"><rect x="530" y="850" width="485" height="390" rx="22"/></clipPath></defs>
      <g clipPath="url(#meet)">
        <Cast look="staff2" x={665} y={1345} size={.52} t={g} gesture="presenting" expression="warmSmile" gaze={{x: 4}}/>
        <Cast look="customerRep" x={905} y={1345} size={.52} t={g} expression="happy" gaze={{x: -4}} facing="left"/>
        <rect x="530" y="1180" width="485" height="80" fill="#31425E"/>
      </g>
    </g>
  </>;
};

const Questions: React.FC<{g: number}> = ({g}) => {
  const rows = ['lesson_7', 'lesson_8', 'lesson_9'].map((id) => SEG[id].start - 3);
  return <>
    {COPY.checks.map((label, i) => {
      const p = O(g, rows[i], 12);
      const y = 610 + i * 220;
      return <g key={label} opacity={p} transform={`translate(${(1 - p) * 60} 0)`}>
        <Card x={60} y={y} w={960} h={180} r={28} stroke={g >= rows[i] && g < (rows[i + 1] ?? 1e9) ? C.cyan : '#3E5070'} strokeWidth={6}/>
        <Node x={162} y={y + 90} r={58} icon={(['phone', 'gear', 'doc'] as const)[i]} color={C.cyan}/>
        <Label x={250} y={y + 90 + (i === 2 ? 19 : 23)} size={i === 2 ? 54 : 66} weight={900}>{label}</Label>
      </g>;
    })}
  </>;
};

export const LessonScene: React.FC = () => {
  const {g, t} = useClock();
  const spread = SEG.lesson_4.start - 8;
  const list = SEG.lesson_6.start - 8;
  const realise = wordFrame('lesson_2', '^He') - 2;
  return <Canvas>
    <World drift={t * .12} dark={g < spread ? .55 : .35}/>
    {g < spread ? <>
      <g transform={`translate(540 830) scale(${1.04 - .04 * P(g, realise, 60)}) translate(-540 -830)`}><Around g={g}/></g>
      <Headline lines={COPY.realisation} f={g} at={SEG.lesson_3.start} y={305} size={72} accent={1}/>
    </> : g < list ? <>
      <g transform={`translate(540 830) scale(${mix(1.18, 1, P(g, spread, 45))}) translate(-540 -830)`}><Spread g={g} from={spread}/></g>
    </> : <>
      <Headline lines={COPY.takeaway} f={g} at={list + 2} y={330} size={86} accent={0} accentFill={C.cyan}/>
      <Questions g={g}/>
    </>}
  </Canvas>;
};
