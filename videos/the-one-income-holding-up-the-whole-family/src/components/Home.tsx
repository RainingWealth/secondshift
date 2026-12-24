import React from 'react';
import {C} from '../config/theme';
import {COPY} from '../config/copy';
import {Label} from './Artwork';
import {hexMix, mix, rand} from '../lib/anim';

/** World units: the table's back edge is TABLE_Y, its front edge FRONT_Y. Everything else hangs off those two lines. */
export const TABLE_Y = 850;
export const FRONT_Y = 1240;

export type View = {z: number; sy: number; px?: number};
/** Puts world point (px, TABLE_Y) at screen (540, sy) with zoom z. */
export const Shot: React.FC<View & {children: React.ReactNode}> = ({z, sy, px = 540, children}) =>
  <g transform={`translate(540 ${sy}) scale(${z}) translate(${-px} ${-TABLE_Y})`}>{children}</g>;

const Lamp: React.FC<{time: number}> = ({time}) => <g>
  <path d="M880 -2200V212" stroke="#0E1623" strokeWidth="6"/>
  <path d="M814 296Q822 214 880 206Q938 214 946 296Z" fill={hexMix('#3C4C63', '#D9A65A', time * .75)} stroke="#0E1623" strokeWidth="4"/>
  <ellipse cx="880" cy="297" rx="66" ry="11" fill={hexMix('#5A6B83', '#FFE9BE', time)}/>
</g>;

const Calendar: React.FC<{turn: number}> = ({turn}) => {
  const page = <><rect x="0" y="22" width="150" height="122" rx="4" fill="#ECE7DC"/>
    {Array.from({length: 15}, (_, i) => <rect key={i} x={14 + (i % 5) * 26} y={44 + Math.floor(i / 5) * 30} width="18" height="18" rx="4" fill="#C3C6C8"/>)}</>;
  return <g transform="translate(66 262)">
    <rect x="7" y="9" width="150" height="144" rx="8" fill="#050D18" opacity=".3"/>
    {page}
    <rect x="66" y="74" width="18" height="18" rx="4" fill={C.amber} opacity={turn > .5 ? 1 : 0}/>
    <g transform={`translate(0 22) scale(1 ${Math.cos(turn * Math.PI / 2)}) translate(0 -22)`}>{page}<rect x="40" y="74" width="18" height="18" rx="4" fill={C.amber}/></g>
    <rect width="150" height="26" rx="6" fill="#41587A"/>
    <circle cx="38" cy="4" r="6" fill="#A2ACB4"/><circle cx="112" cy="4" r="6" fill="#A2ACB4"/>
  </g>;
};

/** One HDB dining corner for the whole film. time: 0 morning, 1 evening. drift moves the view outside for parallax. */
export const Room: React.FC<{time: number; drift?: number; turn?: number; floorless?: boolean}> = ({time, drift = 0, turn = 0, floorless = false}) => {
  const m = (a: string, b: string) => hexMix(a, b, time);
  return <g>
    <defs>
      <linearGradient id="wall" x2="0" y2="1"><stop stopColor={m('#33465F', '#1B2739')}/><stop offset="1" stopColor={m('#263850', '#152033')}/></linearGradient>
      <linearGradient id="sky" x2="0" y2="1"><stop stopColor={m('#8DB4CC', '#1C2A4C')}/><stop offset="1" stopColor={m('#EBD9B8', '#5C5470')}/></linearGradient>
      <radialGradient id="pool"><stop stopColor="#FFD08A" stopOpacity=".42"/><stop offset="1" stopColor="#FFD08A" stopOpacity="0"/></radialGradient>
      <linearGradient id="beam" x2=".7" y2="1"><stop stopColor="#FFE7BC" stopOpacity=".3"/><stop offset="1" stopColor="#FFE7BC" stopOpacity="0"/></linearGradient>
      <clipPath id="pane"><rect x="318" y="110" width="420" height="440"/></clipPath>
    </defs>
    <rect x="-900" y="-2200" width="2900" height="3400" fill="url(#wall)"/>
    {floorless ? <rect x="-900" y="1100" width="2900" height="1700" fill={m('#263850', '#152033')}/> : <>
      <rect x="-900" y="1100" width="2900" height="1700" fill={m('#1F2C41', '#131C2D')}/>
      <path d="M-900 1104H2000" stroke="#0E1623" strokeWidth="10" opacity=".6"/>
      {[1210, 1360, 1560, 1820, 2150].map((v) => <path key={v} d={`M-900 ${v}H2000`} stroke="#0E1623" strokeWidth="4" opacity=".35"/>)}
    </>}
    {/* window, HDB block opposite */}
    <g clipPath="url(#pane)">
      <rect x="318" y="110" width="420" height="440" fill="url(#sky)"/>
      <g transform={`translate(${-drift} 0)`}>
        <rect x="300" y="300" width="130" height="300" fill={m('#A9B4BE', '#2A3350')}/>
        <rect x="452" y="180" width="230" height="420" fill={m('#D8D3C6', '#363E5C')}/>
        <rect x="446" y="168" width="242" height="14" fill={m('#8C98A6', '#232B45')}/>
        <rect x="530" y="140" width="60" height="30" fill={m('#8C98A6', '#232B45')}/>
        {Array.from({length: 7}, (_, r) => <g key={r}><rect x="452" y={206 + r * 52} width="230" height="7" fill={m('#B5AF9F', '#4B5272')}/>
          {Array.from({length: 5}, (_, c) => <rect key={c} x={464 + c * 44} y={220 + r * 52} width="28" height="26" rx="2" fill={hexMix('#7F95A8', rand(r * 7 + c) > .45 ? '#FFD890' : '#20283F', time)}/>)}</g>)}
        {[330, 420, 700, 760].map((x, i) => <circle key={x} cx={x} cy={560} r={48 + i % 2 * 16} fill={m('#5E7F72', '#1D2B36')}/>)}
      </g>
    </g>
    <rect x="318" y="110" width="420" height="440" fill="none" stroke={m('#D3D6D6', '#7E8798')} strokeWidth="16"/>
    <path d="M528 110V550" stroke={m('#D3D6D6', '#7E8798')} strokeWidth="10"/>
    <rect x="298" y="548" width="460" height="22" rx="5" fill={m('#C2C5C4', '#6A7386')}/>
    <g transform="translate(700 548)"><path d="M-22 0L-28 -40H28L22 0Z" fill="#A4643F"/><path d="M0 -38Q-50 -70 -42 -110Q-8 -92 0 -38Q8 -110 46 -118Q50 -70 0 -38" fill={m('#5E8B70', '#33564C')}/></g>
    <path d="M318 570L738 570L1040 1100H480Z" fill="url(#beam)" opacity={1 - time}/>
    <Calendar turn={turn}/>
    {/* shelf and counter, left */}
    <g>
      <rect x="-420" y="310" width="380" height="20" rx="5" fill="#5F4B3F"/>
      {[[-390, 86, '#6E8596'], [-318, 66, '#B98C4A'], [-250, 92, '#8D9DAA'], [-160, 58, '#54707A'], [-100, 74, '#A98363']].map(([x, h, f], i) => <g key={i}><rect x={x as number} y={310 - (h as number)} width="52" height={h as number} rx="9" fill={f as string}/><rect x={(x as number) + 4} y={302 - (h as number)} width="44" height="14" rx="5" fill="#CBC6BA"/></g>)}
      <rect x="-900" y="620" width="860" height="22" fill="#7D8894"/><rect x="-900" y="642" width="850" height="500" fill={m('#2F425B', '#1A2638')}/>
      <path d="M-250 660V1000 M-470 660V1000" stroke="#0E1623" strokeWidth="5" opacity=".5"/>
      <rect x="-250" y="540" width="120" height="80" rx="14" fill="#A8B2BC"/><path d="M-130 560q40 0 30 44" fill="none" stroke="#A8B2BC" strokeWidth="10"/>
    </g>
    {/* fridge with a child's drawing */}
    <g>
      <rect x="1052" y="190" width="300" height="900" rx="22" fill="#050D18" opacity=".3"/>
      <rect x="1040" y="180" width="300" height="900" rx="22" fill={m('#8896A6', '#475468')} stroke={m('#A9B5C1', '#5B6A80')} strokeWidth="4"/>
      <path d="M1040 440H1340" stroke="#0E1623" strokeWidth="5" opacity=".5"/><path d="M1064 330V410 M1064 470V580" stroke="#D5DADD" strokeWidth="10" strokeLinecap="round"/>
      <g transform="translate(1190 560) rotate(4)"><rect x="-70" y="-56" width="150" height="116" fill="#EFE9DC"/><path d="M-46 36V-4L-14 -30L18 -4V36Z" fill="none" stroke="#4C7C95" strokeWidth="6"/><circle cx="46" cy="6" r="9" fill="#C98A5A"/><path d="M46 16V42" stroke="#C98A5A" strokeWidth="8"/><circle cx="5" cy="-54" r="8" fill={C.amberDeep}/></g>
    </g>
    <Lamp time={time}/>
    <ellipse cx="760" cy="640" rx="820" ry="620" fill="url(#pool)" opacity={time}/>
  </g>;
};

export const DiningTable: React.FC<{time: number}> = ({time}) => <g>
  <defs>
    <linearGradient id="top" x2="0" y2="1"><stop stopColor={hexMix('#6E5747', '#4B3D37', time)}/><stop offset="1" stopColor={hexMix('#8A6C54', '#67503F', time)}/></linearGradient>
    <radialGradient id="tablePool"><stop stopColor="#FFD08A" stopOpacity=".3"/><stop offset="1" stopColor="#FFD08A" stopOpacity="0"/></radialGradient>
  </defs>
  <ellipse cx="540" cy={FRONT_Y + 500} rx="820" ry="230" fill={hexMix('#34506A', '#223650', time)}/>
  <ellipse cx="540" cy={FRONT_Y + 500} rx="740" ry="196" fill="none" stroke={hexMix('#56748C', '#3A5470', time)} strokeWidth="10"/>
  <ellipse cx="540" cy={FRONT_Y + 330} rx="720" ry="96" fill="#05090F" opacity=".35"/>
  <path d={`M-40 ${TABLE_Y}H1120L1240 ${FRONT_Y}H-160Z`} fill="url(#top)"/>
  <path d={`M-30 ${TABLE_Y + 3}H1110`} stroke="#C9A98A" strokeWidth="4" opacity=".35"/>
  {[.2, .45, .72].map((k) => <path key={k} d={`M${-40 - 120 * k} ${TABLE_Y + 390 * k}H${1120 + 120 * k}`} stroke="#3B2D27" strokeWidth="3" opacity=".25"/>)}
  <ellipse cx="620" cy="1000" rx="620" ry="190" fill="url(#tablePool)" opacity={time}/>
  <path d={`M-160 ${FRONT_Y}H1240L1236 ${FRONT_Y + 44}H-156Z`} fill={hexMix('#54423A', '#372D2C', time)}/>
  <path d={`M-150 ${FRONT_Y + 44}H1230L1200 ${FRONT_Y + 170}H-120Z`} fill="#141E2C"/>
  <path d={`M-90 ${FRONT_Y + 60}H20L0 2000H-70Z M1060 ${FRONT_Y + 60}H1170L1150 2000H1080Z`} fill={hexMix('#4A3B35', '#392E2D', time)}/>
  {[250, 830].map((x) => <g key={x} transform={`translate(${x} ${FRONT_Y + 112})`}>
    <ellipse cx="0" cy="420" rx="190" ry="34" fill="#05090F" opacity=".4"/>
    <path d="M-130 150V420 M130 150V420" stroke="#2E2524" strokeWidth="30" strokeLinecap="round"/>
    <path d="M-150 190V-20Q-150 -60 -110 -60H110Q150 -60 150 -20V190Z" fill={hexMix('#5A473D', '#473833', time)} stroke="#2C2423" strokeWidth="7"/>
    <path d="M-108 8H108V128H-108Z" fill="#1E2A3C" opacity=".55"/>
    {[-54, 0, 54].map((v) => <path key={v} d={`M${v} 8V128`} stroke={hexMix('#5A473D', '#473833', time)} strokeWidth="20"/>)}
    <rect x="-168" y="170" width="336" height="44" rx="18" fill={hexMix('#665044', '#503E37', time)} stroke="#2C2423" strokeWidth="6"/>
  </g>)}
</g>;

/** Dining chair back, seen behind the sitter. */
export const Chair: React.FC<{x: number; s?: number}> = ({x, s = 1}) => <g transform={`translate(${x} ${TABLE_Y}) scale(${s})`}>
  <path d="M-118 60V-190Q-118 -220 -88 -220H88Q118 -220 118 -190V60" fill="#4A3B35" stroke="#2C2423" strokeWidth="5"/>
  <path d="M-84 60V-176H84V60Z" fill="#1E2A3C" opacity=".75"/>
  {[-42, 0, 42].map((v) => <path key={v} d={`M${v} -176V60`} stroke="#4A3B35" strokeWidth="16"/>)}
</g>;

export const Armchair: React.FC<{x: number}> = ({x}) => <g transform={`translate(${x} ${TABLE_Y})`}>
  <path d="M-200 90V-300Q-196 -420 -96 -426H96Q196 -420 200 -300V90Z" fill="#6E5D72" stroke="#3F3346" strokeWidth="7"/>
  <path d="M-164 -290Q-156 -388 -84 -390H84Q156 -388 164 -290V70H-164Z" fill="#826F86"/>
  <path d="M-150 -262Q0 -290 150 -262" stroke="#6E5D72" strokeWidth="8" fill="none" strokeLinecap="round"/>
  <path d="M-262 90V-104Q-254 -164 -198 -162Q-146 -156 -142 -100V90Z M262 90V-104Q254 -164 198 -162Q146 -156 142 -100V90Z" fill="#7C6980" stroke="#3F3346" strokeWidth="7"/>
</g>;

/** Fictional-composite tag on its own pill, so it stays legible over any part of the room. */
export const Tag: React.FC<{y?: number; opacity?: number}> = ({y = 230, opacity = 1}) => <g opacity={opacity}>
  <rect x="270" y={y - 24} width="540" height="48" rx="24" fill={C.navy} opacity=".8"/>
  <Label x={540} y={y + 9} size={26} anchor="middle" fill={C.mute2} weight={700} spacing={1}>{COPY.label}</Label></g>;
export const lerpView = (a: Required<View>, b: Required<View>, t: number): Required<View> => ({z: mix(a.z, b.z, t), sy: mix(a.sy, b.sy, t), px: mix(a.px, b.px, t)});
