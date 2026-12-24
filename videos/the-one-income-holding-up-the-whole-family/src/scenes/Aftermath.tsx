import React from 'react';
import {Canvas} from '../components/Artwork';
import {Budget} from '../components/Budget';
import {CuteRig} from '../components/characters/CuteRig';
import {Injured} from '../components/Injured';
import {Burst, Helmet, NightRoom, Tag} from '../components/Sets';
import {at, shake} from '../lib/act';
import {easeInOut, easeOut, lin, mix, prog} from '../lib/anim';
import {useClock} from '../lib/scene';
import {SCENE} from '../lib/timeline';

const HOOK = 449, SHEET_AT = 494;

const Rack: React.FC = () => <g>
  <rect x="60" y="1120" width="420" height="30" rx="10" fill="#8A6E58"/><rect x="60" y="1240" width="420" height="30" rx="10" fill="#8A6E58"/>
  <path d="M80 1120V1330 M460 1120V1330" stroke="#6B5444" strokeWidth="22"/>
  {[150, 340].map((x) => <g key={x} transform={`translate(${x} 1100)`}><path d="M-70 18Q-74 -36 -30 -38Q-10 -12 40 -12Q76 -6 70 18Z" fill="#5A4034" stroke="#B9906A" strokeWidth="6"/><path d="M-70 18H70" stroke="#2C1F1A" strokeWidth="9"/></g>)}
</g>;
const WorkBag: React.FC<{x: number; y: number; s?: number; swing?: number}> = ({x, y, s = 1, swing = 0}) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${swing})`}>
  <circle r="20" fill="#AEB9C8"/>
  <path d="M-90 190Q-60 -10 0 0Q60 -10 90 190" fill="none" stroke="#6D4C35" strokeWidth="24" strokeLinecap="round"/>
  <rect x="-140" y="170" width="280" height="250" rx="40" fill="#8A6140" stroke="#58402E" strokeWidth="10"/>
  <path d="M-140 260H140" stroke="#58402E" strokeWidth="9"/><rect x="-24" y="240" width="48" height="56" rx="10" fill="#FFBE55"/>
  <g transform="translate(70 300) rotate(8)"><path d="M0 0V44" stroke="#21C6D7" strokeWidth="8"/><rect x="-34" y="40" width="68" height="86" rx="8" fill="#F4F1EA"/><circle cy="72" r="16" fill="#8A94A6"/><path d="M-20 102h40" stroke="#8A94A6" strokeWidth="8"/></g>
</g>;

/** She wheels him in through the front door. */
const Home: React.FC<{g: number}> = ({g}) => {
  const from = SCENE.aftermath.start;
  const roll = prog(g, from, HOOK - from, easeOut);
  const size = mix(.7, .94, roll), y = mix(1110, 1268, roll), x = 540;
  return <g>
    <rect x="-100" y="-100" width="1300" height="2100" fill="#1A2539"/>
    <rect x="-100" y="1080" width="1300" height="900" fill="#141D2E"/>
    <path d="M-100 1080H1200" stroke="#0B111E" strokeWidth="14"/>
    <rect x="270" y="300" width="540" height="800" fill="#5E4638"/>
    <rect x="304" y="334" width="472" height="746" fill="#8E9DB8"/>
    <path d="M304 334H776" stroke="#F4E3BE" strokeWidth="22"/>
    <path d="M304 1080L180 1800H900L776 1080Z" fill="#9CB2D8" opacity=".13"/>
    <path d="M776 334L930 280V1150L776 1080Z" fill="#3D656A" stroke="#274449" strokeWidth="8"/>
    <WorkBag x={130} y={560} s={.62}/>
    <g transform="translate(-20 -60) scale(.82)"><Rack/></g>
    <CuteRig look="rachel" t={g} size={size} position={{x, y: y - 278 * size}} expression="sad" gaze={{x: 0, y: 4}}
      arms={{left: {elbow: [-200, -300], wrist: [-224, -214]}, right: {elbow: [200, -300], wrist: [224, -214]}}}/>
    <Injured x={x} y={y + Math.sin(g * .8) * 2 * (1 - roll)} size={size} t={g} expression="sad" gaze={{x: -2, y: 4}} spin={g * 6 * (1 - roll)} slump={.5} lids={{drop: .34, slant: -.3}}/>
  </g>;
};

/** Close on the bag he cannot take to work. */
const Hook: React.FC<{g: number}> = ({g}) => {
  const k = prog(g, HOOK, SHEET_AT - HOOK, lin);
  return <g>
    <NightRoom z={1.7} px={260} py={600} sy={800} dark={.55} glow={.5}/>
    <g transform={`translate(300 720) scale(${1 + .12 * k}) translate(-300 -720)`}>
      <path d="M90 330H520" stroke="#8A6E58" strokeWidth="34" strokeLinecap="round"/>
      <WorkBag x={300} y={362} s={1.45} swing={Math.sin((g - HOOK) / 9) * 2.4 * (1 - k)}/>
      <g transform="translate(20 80)"><Rack/></g>
    </g>
    <Injured x={735} y={1262} size={.82} t={g} expression="sad" gaze={{x: -5, y: -3}} lids={{drop: .3, slant: -.35}}/>
  </g>;
};

/** The household budget: the income line runs, then stops at "paid leave". */
const Sheet: React.FC<{g: number}> = ({g}) => {
  const snap = at('m2', '^leave');
  const k = prog(g, SHEET_AT, SCENE.aftermath.end - SHEET_AT, lin);
  const [sx, sy] = shake(g, snap, 18);
  const z = 1.03 + .05 * k + (g >= snap ? .05 * prog(g, snap, 4) : 0);
  return <g>
    <NightRoom z={1.25} px={560} sy={1000} dark={.46}/>
    <g transform={`translate(${sx} ${sy}) translate(540 900) scale(${z}) translate(-540 -900)`}>
      <Injured x={490} y={866} size={.8} t={g} expression={g >= snap ? 'hurt' : 'reflective'} gaze={{x: 0, y: 5}}/>
      <rect x="-60" y="836" width="1200" height="520" rx="30" fill="#5B473D"/>
      <Budget g={g} income={1} broken={g >= snap ? 1 : 0} bills={[0, 1, 2].map(() => ({land: 0, stamp: 0}))}/>
      <Burst x={720} y={934} k={g - snap} r={70} color="#F06262"/>
    </g>
  </g>;
};

export const AftermathScene: React.FC = () => {
  const {g} = useClock();
  return <Canvas>
    {g < HOOK ? <Home g={g}/> : g < SHEET_AT ? <Hook g={g}/> : <Sheet g={g}/>}
    <Tag y={246}/>
  </Canvas>;
};
