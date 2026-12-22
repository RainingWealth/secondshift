import React from 'react';
import {Canvas, Cam, Card, CaseLabel, Cast, Headline, INK, Label, O, P, PAPER, StrongHand, Table, World} from '../components/Artwork';
import {COPY} from '../config/copy';
import {C} from '../config/theme';
import {useClock} from '../lib/scene';
import {wordFrame} from '../lib/timeline';
import {mix} from '../lib/anim';

const Milestone: React.FC = () => <g>
  <Card x={330} y={505} w={420} h={215} r={14} fill="#22324A" stroke="#B69B6A" strokeWidth={14}>
    <Label x={540} y={636} size={78} anchor="middle" fill={C.amberSoft}>{COPY.milestone}</Label>
    <path d="M420 672H660" stroke="#B69B6A" strokeWidth="6"/>
  </Card>
</g>;

/** Folder open on the conference table, the stamped page on top. */
const Folder: React.FC<{stampScale: number}> = ({stampScale}) => <g>
  <path d="M95 880H505L540 920H985L1040 1270H40Z" fill="#8B7650" stroke="#B69B6A" strokeWidth="5"/>
  <g transform="rotate(-3 540 1050)">
    <rect x="200" y="850" width="680" height="400" rx="10" fill={PAPER} stroke="#C9C4B8" strokeWidth="4"/>
    <path d="M250 915H640 M250 950H830 M250 985H780 M250 1200H560" stroke="#A9B1B8" strokeWidth="10" strokeLinecap="round"/>
    <g transform={`translate(540 1095) rotate(-6) scale(${stampScale}) translate(-540 -1095)`}>
      <rect x="265" y="1025" width="550" height="140" rx="14" fill="none" stroke={C.redDeep} strokeWidth="13"/>
      <Label x={540} y={1130} size={100} anchor="middle" fill={C.redDeep} weight={900}>{COPY.stamp}</Label>
    </g>
  </g>
</g>;

export const HookScene: React.FC = () => {
  const {g, t} = useClock();
  const cut = wordFrame('hook_2', '^Then') - 4;
  const ask = wordFrame('hook_2', '^What') - 3;
  if (g < cut) {
    const snap = O(g, 0, 10);
    const focus = P(g, 30, 14);
    return <Canvas>
      <World drift={t * .2} dark={.15}/>
      <Cam z={1 + .05 * snap + .0006 * t} y={1050}>
        <g style={{filter: `blur(${2.5 - 2.5 * snap + 4 * focus}px)`}}><Milestone/></g>
        <Table y={790}/>
        <g transform="translate(0 -45)" style={{filter: `blur(${2.2 * focus}px)`}}><Folder stampScale={mix(1.12, 1, O(g, 0, 7))}/></g>
        <StrongHand x={mix(1180, 955, O(g, 8, 34))} y={mix(820, 960, O(g, 8, 34))} scale={.92} mirror angle={-16}/>
      </Cam>
      <CaseLabel/>
      <Headline lines={COPY.opening} f={g} at={-12} y={325} size={94} accent={1} accentFill={C.red}/>
    </Canvas>;
  }
  const q = O(g, ask, 10);
  return <Canvas>
    <World drift={t * .2} dark={.25}/>
    <Cam z={1 + .04 * P(g, cut, 110)} y={800}>
      <Cast look="adviser" x={285} y={1275} size={.86} t={g} posture="seated" gesture="onTable" expression="concerned" gaze={{x: 5}} chair/>
      <Cast look="founder" x={800} y={1275} size={.9} t={g} posture="seated" gesture="onTable" expression={g >= ask + 28 ? 'stunned' : 'neutral'} gaze={{x: -5}} facing="left"/>
      <Table y={1040}/>
      <g transform="translate(540 1135) rotate(-4)">
        <rect x="-150" y="-55" width="300" height="120" rx="8" fill={PAPER}/>
        <Label x={0} y={25} size={48} anchor="middle" fill={C.redDeep}>{COPY.stamp}</Label>
        <path d="M-115 45H115" stroke={INK} strokeWidth="4" opacity=".3"/>
      </g>
    </Cam>
    <CaseLabel/>
    <g opacity={q} transform={`translate(540 400) scale(${.92 + .08 * q}) translate(-540 -400)`}>
      <Card x={60} y={290} w={960} h={250} r={36} fill={PAPER} stroke={C.red} strokeWidth={8}/>
      <path d="M300 536L270 610L390 536Z" fill={PAPER}/>
      <path d="M300 540L270 610L390 540" fill="none" stroke={C.red} strokeWidth="8"/>
      {COPY.question.map((line, i) => <Label key={line} x={540} y={400 + i * 98} size={76} anchor="middle" fill={INK} weight={900}>{line}</Label>)}
    </g>
  </Canvas>;
};
