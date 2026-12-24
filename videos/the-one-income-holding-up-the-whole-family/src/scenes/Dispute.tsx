import React from 'react';
import {Canvas} from '../components/Artwork';
import {Burst, Heading, Mug, NightRoom, OverdueBill, Tag, Wash} from '../components/Sets';
import {CuteRig} from '../components/characters/CuteRig';
import {Injured} from '../components/Injured';
import {at, shake, talk, toRig} from '../lib/act';
import {clamp01, easeInOut, easeOut, lin, mix, prog, rand} from '../lib/anim';
import {useClock} from '../lib/scene';

export const SLAM = 3;
const CUT_HER = 50, CUT_HIM = 81, CUT_CHILD = 113, CUT_BACK = 140;

/** Shot 1: tight two-shot, her hand slamming the bill. Also the thumbnail (g = 0). */
const TwoShot: React.FC<{g: number}> = ({g}) => {
  const hit = g - SLAM;
  const [sx, sy] = shake(g, SLAM, 22);
  const punch = mix(1, 1.09, prog(g, at('d1', '^due') - 1, 4));
  const jump = hit >= 0 && hit < 12 ? Math.sin(hit / 12 * Math.PI) : 0;
  const fall = prog(g, 0, SLAM, lin);
  const billX = 372, billY = 1108;
  const her = {x: 208, y: 1590, size: 1.28};
  const lean = 9;
  const hand = toRig([mix(520, billX - 16, fall), mix(920, billY - 24, fall)], her.x, her.y, her.size, lean);
  const rest = toRig([96, 1084], her.x, her.y, her.size, lean);
  const table = <g>
    <path d="M-120 1042H430L476 1180H-140Z" fill="#6E5446"/>
    <path d="M-110 1046H425" stroke="#C9A98A" strokeWidth="5" opacity=".5"/>
    <path d="M-140 1180H476V1222H-140Z" fill="#46362F"/>
    <path d="M60 1222H104V1700H60Z M372 1222H416V1700H372Z" fill="#35292A"/>
  </g>;
  const props = {look: 'rachel' as const, t: g, size: her.size, position: {x: her.x, y: her.y}, expression: 'angry' as const, gaze: {x: 5, y: 1}, lean, talk: talk(g, 'wife'),
    fierce: true, arms: {right: {elbow: [mix(266, 188, fall), mix(-446, -330, fall)] as [number, number], wrist: hand}, left: {elbow: [-170, -330] as [number, number], wrist: rest}}};
  return <g>
    <NightRoom z={1.2} px={600} sy={1100}/>
    <g transform={`translate(${sx} ${sy}) translate(440 800) scale(${punch}) translate(-440 -800)`}>
      <Injured x={678} y={1235} size={.91} t={g} expression="angry" gaze={{x: -5}} lean={-2} fierce/>
      <CuteRig {...props}/>
      {table}
      <OverdueBill x={billX} y={billY - jump * 16} s={.62} r={-10 + jump * 4} flat={.6}/>
      <Mug x={70} y={1130 - jump * 90} r={-jump * 24} s={1.05}/>
      {[0, 1, 2, 3].map((i) => {
        const k = Math.max(0, hit), fly = clamp01(k / 26);
        return <g key={i} transform={`translate(${220 + i * 70 + (i - 1.4) * 130 * easeOut(fly)} ${1100 - Math.sin(fly * Math.PI) * (110 + rand(i) * 120) + fly * 40}) rotate(${(rand(i + 4) - .5) * 260 * fly + i * 14})`} opacity={hit < 0 ? 0 : 1 - clamp01((k - 20) / 10)}>
          <rect x="-38" y="-24" width="76" height="48" rx="4" fill="#EFE9DC"/><path d="M-26 -8H22 M-26 8H8" stroke="#B9B3A6" strokeWidth="6"/></g>;
      })}
      <CuteRig {...props} part="arms"/>
      <Burst x={billX} y={billY - 20} k={hit} r={115}/>
      {hit < 0 ? <g fill="none" stroke="#FFE7BC" strokeWidth="11" strokeLinecap="round" opacity=".85"><path d="M500 842Q552 856 566 902 M520 800Q600 818 616 896"/></g> : null}
    </g>
    <Wash h={600}/>
    <Heading/>
  </g>;
};

/** Shot 2: her, head and shoulders, leaning in and jabbing at the bill. */
const HerClose: React.FC<{g: number}> = ({g}) => {
  const k = prog(g, CUT_HER, CUT_HIM - CUT_HER, lin);
  const jab = prog(g, at('d2', 'money') - 3, 4);
  const size = mix(2.14, 2.24, jab);
  const her = {x: mix(352, 370, k), y: 625 + 628 * size, size};
  const lean = mix(5, 9, jab);
  const bill: [number, number] = [878, 1226];
  const tip: [number, number] = [mix(930, 868, jab), mix(1050, 1150, jab)];
  const hand = toRig(tip, her.x, her.y, her.size, lean);
  const props = {look: 'rachel' as const, t: g, size: her.size, position: {x: her.x, y: her.y}, expression: 'angry' as const, gaze: {x: 5, y: 2}, lean, talk: talk(g, 'wife'),
    fierce: true, arms: {right: {elbow: [208, -455] as [number, number], wrist: hand}, left: {elbow: [-170, -330] as [number, number], wrist: [-150, -215] as [number, number]}}};
  const [sx, sy] = shake(g, at('d2', 'money') + 1, 12);
  return <g transform={`translate(${sx} ${sy})`}>
    <NightRoom z={1.9} px={420} py={520} sy={820} dark={.44}/>
    <CuteRig {...props}/>
    <path d="M-60 1170H1140L1240 1430H-160Z" fill="#6E5446"/>
    <path d="M-50 1174H1130" stroke="#C9A98A" strokeWidth="6" opacity=".5"/>
    <path d="M-160 1430H1240V2000H-160Z" fill="#2E2526"/>
    <OverdueBill x={bill[0]} y={bill[1]} s={.9} r={-8} flat={.6}/>
    <CuteRig {...props} part="arms"/>
    <Burst x={bill[0] - 10} y={bill[1] - 40} k={g - at('d2', 'money') - 1} r={110}/>
  </g>;
};

/** Shot 3: him, fist up, then down on the armrest while the camera pulls out to the whole chair and cast. */
const HimHit: React.FC<{g: number}> = ({g}) => {
  const walk = at('d3', 'walk');
  const out = prog(g, walk - 3, 8, easeOut);
  const push = prog(g, CUT_HIM, walk - CUT_HIM, lin);
  const [sx, sy] = shake(g, walk, 24);
  const size = mix(mix(1.95, 2.05, push), .98, out), x = mix(560, 510, out), y = mix(700 + 578 * size, 1205, out);
  return <g>
    <NightRoom z={mix(1.8, 1.1, out)} px={620} py={600} sy={mix(820, 800, out)} dark={.4}/>
    <g transform={`translate(${sx} ${sy})`}>
      <Injured x={x} y={y} size={size} t={g} expression="angry" fierce gaze={{x: -5}} talk={talk(g, 'husband')} lift={1 - prog(g, walk - 4, 4, lin)} lean={mix(-4, 0, out)}/>
      <Burst x={x - 190 * size} y={y - 252 * size} k={g - walk} r={90}/>
    </g>
  </g>;
};

/** Shot 4: the child in the doorway, watching. */
const Child: React.FC<{g: number}> = ({g}) => {
  const k = prog(g, CUT_CHILD, CUT_BACK - CUT_CHILD, lin);
  const z = 1 + .08 * k;
  return <g>
    <rect width="1080" height="1920" fill="#0B1322"/>
    <g transform={`translate(470 800) scale(${z}) translate(-470 -800)`}>
      <rect x="150" y="300" width="640" height="1400" fill="#C79558"/>
      <rect x="150" y="300" width="640" height="1400" fill="#3A2A2E" opacity=".35"/>
      <path d="M150 1700L330 1260H610L790 1700Z" fill="#FFD9A0" opacity=".22"/>
      <CuteRig look="girl" t={g} size={1.95} position={{x: 440, y: 1660}} expression={g < CUT_CHILD + 10 ? 'worried' : 'sad'} gaze={{x: 5}} talk={0}
        arms={{left: {elbow: [-150, -350], wrist: [-200, -430]}}}/>
      <path d="M-200 250H262V1900H-200Z" fill="#18243A"/>
      <path d="M262 250V1900" stroke="#6D5A50" strokeWidth="40"/>
      <path d="M262 300H830" stroke="#6D5A50" strokeWidth="40"/>
      <path d="M810 280V1900" stroke="#6D5A50" strokeWidth="40"/>
      <path d="M830 250H1300V1900H830Z" fill="#18243A"/>
      {/* the hand holding the door frame */}
      <g transform="translate(262 822)">{[0, 1, 2, 3].map((i) => <rect key={i} x="-16" y={i * 30} width="62" height="26" rx="13" fill="#F0C8A6" stroke="#CD9976" strokeWidth="4"/>)}</g>
    </g>
    <g transform="translate(2260 0) scale(-1 1)"><Injured x={1000} y={1330} size={.82} t={g} expression="sad" gaze={{x: 4, y: 4}} slump={.5} lids={{drop: .4, slant: -.3}}/></g>
  </g>;
};

/** Shot 5: him again; the fight goes out of his eyes. */
const HimDrop: React.FC<{g: number}> = ({g}) => {
  const k = prog(g, CUT_BACK, 46, easeInOut);
  const drop = prog(g, at('d4', 'work') + 2, 10, easeInOut);
  const size = mix(1.22, 1.34, k), y = 690 + 578 * size;
  return <g>
    <NightRoom z={1.6} px={700} py={560} sy={800} dark={.46} glow={.7}/>
    <Injured x={480 - 30 * k} y={y} size={size} t={g} sorrow expression={drop > .5 ? 'sad' : 'hurt'} gaze={{x: mix(-5, -2, drop), y: mix(0, 4, drop)}}
      talk={talk(g, 'husband')} slump={.9 * drop} lids={{drop: mix(.12, .5, drop), slant: -.35}}/>
  </g>;
};

export const DisputeShots: React.FC<{g: number}> = ({g}) => <Canvas>
  {g < CUT_HER ? <TwoShot g={g}/> : g < CUT_HIM ? <HerClose g={g}/> : g < CUT_CHILD ? <HimHit g={g}/> : g < CUT_BACK ? <Child g={g}/> : <HimDrop g={g}/>}
  <Tag y={246}/>
</Canvas>;

export const DisputeScene: React.FC = () => <DisputeShots g={useClock().g}/>;
