import React from 'react';
import {Canvas} from '../components/Artwork';
import {CuteRig} from '../components/characters/CuteRig';
import {Burst, Helmet, Tag} from '../components/Sets';
import {COPY} from '../config/copy';
import {C, FONT} from '../config/theme';
import {at, shake} from '../lib/act';
import {clamp01, easeInOut, easeOut, lin, mix, prog, rand} from '../lib/anim';
import {useClock} from '../lib/scene';
import {SCENE} from '../lib/timeline';

const start = () => SCENE.accident.start;
const RIDE = 236, CLOSE = 278;

/** Morning at the flat door: uninjured, in work clothes and helmet, waving goodbye. */
const Wave: React.FC<{g: number}> = ({g}) => {
  const k = prog(g, start(), RIDE - start(), lin);
  const z = mix(1.02, 1.12, k);
  return <g transform={`translate(540 800) scale(${z}) translate(-540 -800)`}>
    <rect x="-100" y="-100" width="1300" height="2100" fill="#F1D9B0"/>
    <rect x="-100" y="1420" width="1300" height="700" fill="#B9A78C"/>
    {[1420, 1530, 1690].map((y) => <path key={y} d={`M-100 ${y}H1200`} stroke="#97876F" strokeWidth="6"/>)}
    <path d="M-100 190H1200" stroke="#D9BC8E" strokeWidth="60"/>
    {/* open front door and the warm flat behind */}
    <rect x="230" y="360" width="620" height="1062" fill="#7C5B45"/>
    <rect x="270" y="400" width="540" height="1022" fill="#FFE6B8"/>
    <path d="M270 400L160 470V1520L270 1422Z" fill="#4E7E86" stroke="#335A61" strokeWidth="8"/>
    <circle cx="196" cy="990" r="16" fill="#E8D9B8"/>
    <g transform="translate(950 700)"><rect x="-70" y="-90" width="190" height="180" rx="10" fill="#FFF3D6" stroke="#B9966A" strokeWidth="10"/><path d="M20 -90V90 M-70 0H120" stroke="#B9966A" strokeWidth="8"/></g>
    <g transform="translate(950 1340)"><path d="M-50 80L-64 -20H64L50 80Z" fill="#A4643F"/><path d="M0 -20Q-90 -90 -70 -170Q-10 -130 0 -20Q10 -190 80 -200Q90 -100 0 -20" fill="#5E8B70"/></g>
    <rect x="330" y="1430" width="420" height="80" rx="30" fill="#8F6B4E"/>
    <CuteRig look="daniel" t={g} size={1.22} position={{x: 540, y: 1500}} expression="warmSmile" gesture="wave" gaze={{x: 1}}
      headExtra={<Helmet/>} overArms={<g>
        <path d="M-92 -478L84 -262" stroke="#6D4C35" strokeWidth="24" strokeLinecap="round"/>
        <g transform="translate(108 -215)"><rect x="-56" y="-48" width="120" height="106" rx="20" fill="#8A6140" stroke="#58402E" strokeWidth="6"/><path d="M-56 -8H64" stroke="#58402E" strokeWidth="6"/><rect x="-6" y="-20" width="20" height="24" rx="5" fill={C.amber}/></g>
      </g>}/>
  </g>;
};

const Block: React.FC<{x: number; h: number}> = ({x, h}) => <g transform={`translate(${x} 0)`}>
  <rect x="0" y={900 - h} width="300" height={h} fill="#E9DFCB"/>
  <rect x="0" y={900 - h} width="300" height="22" fill="#B98A72"/>
  {Array.from({length: Math.floor(h / 70) - 1}, (_, r) => <g key={r}><rect x="0" y={900 - h + 74 + r * 70} width="300" height="10" fill="#CDBFA4"/>
    {[0, 1, 2, 3, 4].map((c) => <rect key={c} x={22 + c * 56} y={900 - h + 36 + r * 70} width="34" height="36" rx="3" fill="#7F99AE"/>)}</g>)}
</g>;

const Shopfront: React.FC<{x: number; i: number}> = ({x, i}) => <g transform={`translate(${x} 0)`}>
  <rect x="0" y="900" width="420" height="270" fill="#5C6E78"/>
  <rect x="26" y="1000" width="368" height="170" fill="#36434F"/>
  <path d="M0 900H420L440 990H-20Z" fill={['#C9694A', '#3E7F77', '#D9A24E'][i % 3]}/>
  {[0, 1, 2, 3, 4].map((c) => <path key={c} d={`M${c * 92 - 20} 990q46 48 92 0Z`} fill={c % 2 ? '#F4EBD8' : ['#C9694A', '#3E7F77', '#D9A24E'][i % 3]}/>)}
  {/* coffee-shop table, stools and a cup */}
  <g transform="translate(150 1110)"><ellipse rx="70" ry="16" fill="#D8D3C7"/><path d="M0 8V60" stroke="#D8D3C7" strokeWidth="12"/><rect x="-20" y="-34" width="30" height="30" rx="6" fill="#F4F1EA"/>
    {[-110, 110].map((s) => <g key={s} transform={`translate(${s} 20)`}><rect x="-30" y="0" width="60" height="16" rx="8" fill="#C9694A"/><path d="M-18 16V46M18 16V46" stroke="#C9694A" strokeWidth="9"/></g>)}</g>
</g>;

const ScooterWheel: React.FC<{x: number; spin: number}> = ({x, spin}) => <g transform={`translate(${x} -100)`}>
  <circle r="96" fill="#141A26"/><circle r="54" fill="#AEB9C8"/>
  <g transform={`rotate(${spin})`} stroke="#4B586E" strokeWidth="12">{[0, 60, 120].map((a) => <path key={a} d="M0 -50V50" transform={`rotate(${a})`}/>)}</g>
  <circle r="18" fill="#2A3242"/>
</g>;

/** The same man on a scooter, three-quarter view. */
const Rider: React.FC<{g: number; x: number; y: number; size: number}> = ({g, x, y, size}) => {
  const bob = Math.sin(g * .9) * 3;
  return <CuteRig look="daniel" posture="seated" view="threeQuarter" t={g} size={size} position={{x, y: y + bob}} expression="confident" gaze={{x: 5}} lean={9}
    headExtra={<g transform="translate(16 0)"><Helmet/></g>}
    arms={{left: {elbow: [10, -268], wrist: [156, -282]}, right: {elbow: [168, -300], wrist: [224, -296]}}}
    backNode={<g><ellipse cx="10" cy="4" rx="330" ry="22" fill="#000" opacity=".3"/><ScooterWheel x={-205} spin={g * 40}/></g>}
    legsNode={<g>
      <path d="M-300 -170Q-270 -250 -130 -240L40 -224L90 -90H-120Q-160 -200 -300 -170Z" fill="#2E8C96" stroke="#1B5F66" strokeWidth="7"/>
      <rect x="-200" y="-252" width="230" height="44" rx="22" fill="#232B3B"/>
      <path d="M-20 -180L110 -170L126 -72" fill="none" stroke="#303B4B" strokeWidth="70" strokeLinecap="round" strokeLinejoin="round"/>
      <ellipse cx="142" cy="-58" rx="56" ry="26" fill="#151B27"/>
      <path d="M40 -80H190L246 -300L306 -292L322 -130Q300 -70 250 -74Z" fill="#2E8C96" stroke="#1B5F66" strokeWidth="7"/>
      <path d="M262 -296L230 -340" stroke="#232B3B" strokeWidth="26" strokeLinecap="round"/>
      <circle cx="300" cy="-258" r="30" fill="#FFF3C4" stroke="#1B5F66" strokeWidth="7"/>
      <ScooterWheel x={240} spin={g * 40}/>
      <path d="M150 -150Q240 -250 330 -150" fill="none" stroke="#2E8C96" strokeWidth="34" strokeLinecap="round"/>
    </g>}/>;
};

/** Riding to work along an HDB road; then the light changes. */
const Road: React.FC<{g: number}> = ({g}) => {
  const then = at('a2', '^Then'), hit = at('a2', 'accident');
  const close = g >= CLOSE && g < then;
  const glare = prog(g, then, hit - then, (v) => v * v * v);
  const dark = prog(g, then - 2, 14, lin);
  const z = close ? 1.42 + .06 * prog(g, CLOSE, then - CLOSE, lin) : 1 + .1 * glare;
  const d = g - RIDE;
  const [sx, sy] = shake(g, hit - 6, 16, 6);
  return <g transform={`translate(${sx} ${sy})`}>
    <g transform={`translate(540 ${close ? 830 : 960}) scale(${z}) translate(-540 ${close ? -800 : -960})`}>
      <rect x="-200" y="-200" width="1500" height="2300" fill="#BFE0EC"/>
      <circle cx="840" cy="430" r="90" fill="#FFF0BE"/>
      {[0, 1, 2, 3, 4].map((i) => <Block key={i} x={((i * 390 - d * 4) % 1950 + 1950) % 1950 - 400} h={[520, 400, 580, 460, 540][i]}/>)}
      {[0, 1, 2, 3].map((i) => <Shopfront key={i} i={i} x={((i * 500 - d * 13) % 2000 + 2000) % 2000 - 500}/>)}
      <rect x="-200" y="1170" width="1500" height="60" fill="#B9B4A8"/>
      <rect x="-200" y="1230" width="1500" height="900" fill="#596272"/>
      {Array.from({length: 8}, (_, i) => <rect key={i} x={((i * 260 - d * 34) % 2080 + 2080) % 2080 - 340} y="1500" width="150" height="20" rx="8" fill="#F4F1E4"/>)}
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={((i * 330 - d * 46) % 1650 + 1650) % 1650 - 260} y={960 + rand(i) * 420} width="180" height="8" rx="4" fill="#fff" opacity=".55"/>)}
      <Rider g={g} x={mix(440, 520, prog(g, RIDE, 40, easeOut))} y={1322} size={1.14}/>
    </g>
    <rect width="1080" height="1920" fill="#0A0F1E" opacity={.62 * dark}/>
    {glare > 0 ? <g>
      <defs><radialGradient id="glare"><stop stopColor="#FFFFFF"/><stop offset=".25" stopColor="#FFF3C4" stopOpacity=".95"/><stop offset="1" stopColor="#FFF3C4" stopOpacity="0"/></radialGradient></defs>
      {[0, 1].map((i) => <ellipse key={i} cx={mix(1180, 830, glare) + i * mix(40, 260, glare)} cy={900} rx={60 + 520 * glare} ry={50 + 430 * glare} fill="url(#glare)"/>)}
      <path d={`M1100 900L-100 ${900 - 420 * glare}V${900 + 420 * glare}Z`} fill="#FFF3C4" opacity={.35 * glare}/>
    </g> : null}
  </g>;
};

const Phone: React.FC<{g: number}> = ({g}) => {
  const buzz = (g % 20) < 13 ? 1 : 0;
  return <g transform={`translate(${Math.sin(g * 2.9) * 7 * buzz} 0) rotate(${8 + Math.sin(g * 3.7) * 1.2 * buzz})`}>
    <rect x="-150" y="-270" width="300" height="540" rx="44" fill="#10141D" stroke="#66738A" strokeWidth="8"/>
    <rect x="-130" y="-244" width="260" height="488" rx="28" fill="#203254"/>
    <circle cy="-112" r="58" fill="#7D91AB"/><path d="M-34 -96L0 -128L34 -96M-24 -104V-78H24V-104" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/>
    <text textAnchor="middle" y="30" fontFamily={FONT.display} fontWeight="900" fontSize="84" fill="#FFFFFF">{COPY.caller}</text>
    <circle cx="-66" cy="158" r="44" fill="#C95B5B"/><circle cx="66" cy="158" r="44" fill="#4C9C78"/>
    <path d="M-90 -244L-20 -130L-60 -60L30 40L-10 120L50 244M-20 -130L90 -170M30 40L130 70M-60 -60L-130 -20" fill="none" stroke="#DCEBFF" strokeWidth="5" opacity=".75"/>
    {buzz ? <g stroke={C.amberSoft} strokeWidth="10" strokeLinecap="round" fill="none"><path d="M-186 -150Q-214 -100 -186 -50"/><path d="M186 -150Q214 -100 186 -50"/><path d="M-224 -176Q-266 -100 -224 -24"/><path d="M224 -176Q266 -100 224 -24"/></g> : null}
  </g>;
};

/** The wet road afterwards: a cracked helmet and a phone nobody answers. No collision, nobody shown. */
const Aftershock: React.FC<{g: number; from: number}> = ({g, from}) => {
  const near = g >= from + 30;
  const k = prog(g, from, SCENE.accident.end - from, lin);
  const view = near ? `translate(540 780) scale(${1.55 + .08 * k}) translate(-700 -900)` : `translate(540 900) scale(${1 + .06 * k}) translate(-540 -900)`;
  return <g>
    <rect width="1080" height="1920" fill="#0C1424"/>
    <g transform={view}>
      <rect x="-300" y="420" width="1700" height="1600" fill="#141E31"/>
      <path d="M-300 420H1400" stroke="#33445F" strokeWidth="10"/>
      {Array.from({length: 26}, (_, i) => <rect key={i} x={rand(i) * 1200 - 60} y={480 + rand(i + 30) * 900} width={60 + rand(i + 60) * 190} height="6" rx="3" fill={i % 4 ? '#3C547A' : '#9C7F55'} opacity=".55"/>)}
      {[0, 1].map((i) => <rect key={i} x={-120 + i * 700} y="1270" width="380" height="34" fill="#5E6B84" opacity=".7"/>)}
      {[180, 520, 880].map((x, i) => <path key={x} d={`M${x} 430q-20 180 14 380`} stroke={i === 1 ? '#E9B35F' : '#6F93C4'} strokeWidth="26" strokeLinecap="round" opacity=".16"/>)}
      {Array.from({length: 14}, (_, i) => <rect key={i} x={rand(i + 90) * 1100 - 40} y={1350 + rand(i + 120) * 520} width={90 + rand(i + 150) * 220} height="7" rx="3.5" fill={i % 4 ? '#2C4266' : '#6E5C45'} opacity=".5"/>)}
      <ellipse cx="350" cy="1085" rx="230" ry="44" fill="#000" opacity=".45"/>
      <g transform="translate(340 1060) rotate(-24) scale(1.35)"><path d="M-168 -30Q0 30 168 -30Q120 40 0 44Q-120 40 -168 -30Z" fill="#2A3242"/><Helmet strap={false} crack/></g>
      <path d="M255 1100q-40 40 -90 24M262 1108q10 46 60 52" fill="none" stroke="#2A3242" strokeWidth="14" strokeLinecap="round"/>
      {[[500, 1130], [545, 1090], [220, 1185], [470, 1200]].map(([x, y]) => <path key={x} d={`M${x} ${y}l22 -12l4 24z`} fill="#D8E2F0" opacity=".85"/>)}
      {[0, 1, 2].map((i) => {const r = ((g + i * 17) % 50) / 50; return <ellipse key={i} cx={[150, 820, 520][i]} cy={[900, 1180, 720][i]} rx={20 + r * 90} ry={(20 + r * 90) * .26} fill="none" stroke="#7FA0CC" strokeWidth="4" opacity={(1 - r) * .6}/>;})}
      <ellipse cx="760" cy="960" rx="300" ry="190" fill="#6E8FD0" opacity=".12"/>
      <g transform="translate(755 900) scale(.82)"><Phone g={g}/></g>
    </g>
  </g>;
};

export const AccidentScene: React.FC = () => {
  const {g} = useClock();
  const hit = at('a2', 'accident');
  const black = hit + 3, road = black + 6;
  const flash = g >= hit && g < black ? 1 : 0;
  return <Canvas>
    {g < RIDE ? <Wave g={g}/> : g < black ? <Road g={g}/> : g < road ? <rect width="1080" height="1920" fill="#000"/> : <Aftershock g={g} from={road}/>}
    {flash ? <rect width="1080" height="1920" fill="#fff"/> : null}
    {g >= black && g < road ? null : <Tag y={246}/>}
  </Canvas>;
};
