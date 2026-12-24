import React from 'react';
import {Canvas} from '../components/Artwork';
import {Budget} from '../components/Budget';
import {CuteRig} from '../components/characters/CuteRig';
import {Injured} from '../components/Injured';
import {Burst, Floor, NightRoom, Shadow, Tag} from '../components/Sets';
import {C} from '../config/theme';
import {at, shake, toRig} from '../lib/act';
import {clamp01, easeInOut, lin, mix, prog} from '../lib/anim';
import {useClock} from '../lib/scene';
import {SCENE} from '../lib/timeline';

/** Shot list: her doing everything between the three slams. */
const PHONE = 594, BILL1 = 622, FEED = 664, BILL2 = 691, SLING = 723, BILL3 = 750;

const slams = () => [at('b2', "didn"), at('b3', "didn"), at('b4', "didn")];

/** The sheet on the table with him behind it; bills slam down, each harder than the last. */
const Table: React.FC<{g: number; z: number; from: number; to: number}> = ({g, z, from, to}) => {
  const hits = slams();
  const bills = hits.map((h) => ({land: prog(g, h - 5, 5, lin), stamp: prog(g, h + 3, 5)}));
  const n = hits.filter((h) => g >= h).length - 1;
  const [sx, sy] = n >= 0 ? shake(g, hits[n], [16, 28, 42][n], 8 + n * 2) : [0, 0];
  const k = prog(g, from, to - from, lin);
  const zz = z + .05 * k + (n >= 0 ? [.02, .035, .055][n] * clamp01(1 - (g - hits[n]) / 8) : 0);
  return <g>
    <NightRoom z={1.25} px={560} sy={1000} dark={.5} floor={1300}/>
    <g transform={`translate(${sx} ${sy}) translate(529 900) scale(${zz}) translate(-529 -900)`}>
      <Injured x={490} y={866} size={.8} t={g} expression={n >= 0 ? 'hurt' : 'sad'} gaze={{x: (n - 1) * 3, y: 5}} slump={.2 + .25 * Math.max(0, n)}/>
      <path d="M20 1360H92V1700H20Z M990 1360H1062V1700H990Z" fill="#35292A"/>
      <rect x="-60" y="836" width="1200" height="590" rx="30" fill="#5B473D"/>
      <Budget g={g} income={1} broken={1} bills={bills}/>
      {hits.map((h, i) => <Burst key={h} x={104 + 20 + i * 274 + 131} y={1120} k={g - h} r={130 + i * 12}/>)}
    </g>
  </g>;
};

/** The only salary: close on the man who earned it, the lost line above him. */
const Earner: React.FC<{g: number}> = ({g}) => {
  const from = SCENE.bills.start;
  const k = prog(g, from, PHONE - from, lin);
  const size = 1.18 + .08 * k;
  return <g>
    <NightRoom z={1.7} px={640} py={560} sy={800} dark={.55} glow={.6} floor={1200}/>
    <Injured x={470} y={680 + 578 * size} size={size} t={g} expression="sad" gaze={{x: 3, y: -4}} lids={{drop: .26, slant: -.35}}/>
    <path d="M120 380H960" stroke={C.redDeep} strokeWidth="26" strokeDasharray="70 60" strokeLinecap="round" opacity={prog(g, from + 4, 8)}/>
  </g>;
};

/** Phone to her ear, a list in the other hand. */
const PhoneShot: React.FC<{g: number}> = ({g}) => {
  const k = prog(g, PHONE, BILL1 - PHONE, lin);
  return <g>
    <NightRoom z={1.5} px={420} py={640} sy={860} dark={.4} floor={1130}/>
    <Shadow x={852} y={1228} rx={220}/>
    <Injured x={850} y={1225} size={.55} t={g} expression="sad" gaze={{x: -5}}/>
    <CuteRig look="rachel" t={g} size={1.75 + .08 * k} position={{x: 400, y: 1960}} expression="worried" gaze={{x: -5, y: 2}} lean={-4}
      arms={{right: {elbow: [214, -370], wrist: [186, -530]}, left: {elbow: [-170, -300], wrist: [-60, -330]}}}
      headExtra={<g transform="translate(160 24) rotate(10)"><rect x="-34" y="-74" width="64" height="140" rx="16" fill="#141B29" stroke="#8FA0BC" strokeWidth="6"/>
        {[0, 1, 2].map((i) => <rect key={i} x="4" y={-14 + i * 28} width="50" height="22" rx="11" fill="#F2C9AC" stroke="#CE9B7E" strokeWidth="4"/>)}</g>}
      overArms={<g transform="translate(-40 -350) rotate(-8)"><rect x="-70" y="-60" width="120" height="150" rx="8" fill="#F4F1EA" stroke="#B9B3A6" strokeWidth="4"/>{[0, 1, 2, 3].map((i) => <path key={i} d={`M-48 ${-30 + i * 28}h${i % 2 ? 60 : 78}`} stroke="#9AA3B5" strokeWidth="9" strokeLinecap="round"/>)}</g>}/>
  </g>;
};

/** Feeding the boy. */
const Feed: React.FC<{g: number}> = ({g}) => {
  const k = prog(g, FEED, BILL2 - FEED, easeInOut);
  const her = {x: 300, y: 1560, size: 1.3};
  const spoon: [number, number] = [mix(480, 620, k), mix(1010, 940, k)];
  const hand = toRig([spoon[0] - 70, spoon[1] + 16], her.x, her.y, her.size, 6);
  const table = <g><path d="M-60 1140H1140L1220 1330H-140Z" fill="#6E5446"/><path d="M-140 1330H1220V1400H-140Z" fill="#46362F"/>
    <Floor y={1400}/><path d="M40 1400H110V1900H40Z M970 1400H1040V1900H970Z" fill="#35292A"/></g>;
  const rachel = {look: 'rachel' as const, t: g, size: her.size, position: {x: her.x, y: her.y}, expression: 'hurt' as const, gaze: {x: 5, y: 3}, lean: 6, slump: .35, sorrow: true, lids: {drop: .36, slant: -.45},
    arms: {right: {elbow: [190, -350] as [number, number], wrist: hand}, left: {elbow: [-150, -310] as [number, number], wrist: [-70, -286] as [number, number]}}};
  return <g>
    <NightRoom z={1.5} px={600} py={640} sy={720} dark={.38} floor={752}/>
    <Shadow x={786} y={846} rx={220}/>
    <g style={{filter: 'brightness(.8)'}}><Injured x={784} y={842} size={.55} t={g} expression="sad" gaze={{x: -5, y: 4}}/></g>
    <CuteRig look="boy" t={g} size={1.14} position={{x: 752, y: 1538}} expression={k > .55 ? 'worried' : 'neutral'} gaze={{x: -5, y: k > .55 ? 2 : 0}} talk={k > .55 && k < .85 ? .45 : 0}/>
    <CuteRig {...rachel}/>
    {table}
    <ellipse cx="620" cy="1180" rx="130" ry="36" fill="#E4DFD4"/><path d="M530 1178Q540 1240 620 1244Q700 1240 710 1178Z" fill="#D5CFC2"/><ellipse cx="620" cy="1178" rx="70" ry="18" fill="#D9A24E"/>
    <CuteRig {...rachel} part="arms"/>
    <g transform={`translate(${spoon[0]} ${spoon[1]}) rotate(-12)`}><path d="M-86 16L0 0" stroke="#C9D2D9" strokeWidth="14" strokeLinecap="round"/><ellipse cx="14" cy="-2" rx="30" ry="18" fill="#C9D2D9"/><ellipse cx="14" cy="-8" rx="20" ry="10" fill="#D9A24E"/></g>
  </g>;
};

/** Settling his sling. */
const SlingShot: React.FC<{g: number}> = ({g}) => {
  const k = prog(g, SLING, BILL3 - SLING, lin);
  const tug = Math.sin((g - SLING) / 4) * 12;
  const him = {x: 690, y: 1630, size: 1.3};
  const her = {x: 195, y: 1690, size: 1.33};
  const knot: [number, number] = [him.x - 30 * him.size, him.y - 372 * him.size + tug];
  const hand = toRig(knot, her.x, her.y, her.size, 9);
  const rachel = {look: 'rachel' as const, t: g, size: her.size, position: {x: her.x, y: her.y}, expression: 'concerned' as const, gaze: {x: 5, y: 4}, lean: 9,
    arms: {right: {elbow: [200, -420] as [number, number], wrist: hand}}};
  return <g transform={`translate(540 900) scale(${1 + .06 * k}) translate(-540 -900)`}>
    <NightRoom z={1.6} px={560} py={620} sy={840} dark={.45} floor={1330}/>
    <Injured x={him.x} y={him.y} size={him.size} t={g} expression="sad" gaze={{x: -5, y: 3}} lids={{drop: .3, slant: -.3}}/>
    <CuteRig {...rachel}/>
    <CuteRig {...rachel} part="arms"/>
  </g>;
};

export const BillsScene: React.FC = () => {
  const {g} = useClock();
  const end = SCENE.bills.end;
  return <Canvas>
    {g < PHONE ? <Earner g={g}/> : g < BILL1 ? <PhoneShot g={g}/> : g < FEED ? <Table g={g} z={1.05} from={BILL1} to={FEED}/>
      : g < BILL2 ? <Feed g={g}/> : g < SLING ? <Table g={g} z={1.08} from={BILL2} to={SLING}/>
      : g < BILL3 ? <SlingShot g={g}/> : <Table g={g} z={1.09} from={BILL3} to={end}/>}
    <Tag y={246}/>
  </Canvas>;
};
