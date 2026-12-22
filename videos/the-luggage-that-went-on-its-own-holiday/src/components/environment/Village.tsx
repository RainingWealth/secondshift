import React from 'react';
import {C, H, W} from '../../config/theme';
import {Layer} from '../Camera';
import {Alps, Pine} from './Swiss';
import {Snow} from './Weather';

const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', overflow: 'visible'}}>{children}</svg>;
const Win: React.FC<{x: number; y: number; w?: number; h?: number; g: number; k: number}> = ({x, y, w = 38, h = 46, g, k}) => (
  <g><rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} fill="#F4E8D4" /><rect x={x} y={y} width={w} height={h} fill="#FFCE73" opacity={0.93 + 0.05 * Math.sin(g * 0.06 + k)} /><path d={`M ${x + w / 2} ${y} v ${h} M ${x} ${y + h / 2} h ${w}`} stroke="#8A5A35" strokeWidth={4} />
    <rect x={x - 18} y={y - 5} width={12} height={h + 10} fill={k % 2 ? '#A5443B' : '#3F6D5B'} /><rect x={x + w + 6} y={y - 5} width={12} height={h + 10} fill={k % 2 ? '#A5443B' : '#3F6D5B'} /><path d={`M ${x - 10} ${y + h + 7} h ${w + 20}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>
);
/** Timber chalet, origin = ground centre, about 330 wide and 330 tall. */
const Chalet: React.FC<{x: number; y: number; s?: number; g: number; k?: number}> = ({x, y, s = 1, g, k = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={190} ry={18} fill="#8FA9C4" opacity={0.55} />
    <rect x={-140} y={-96} width={280} height={98} fill="#EADFCF" /><rect x={60} y={-96} width={80} height={98} fill="#CDBFAC" />
    <path d="M -140 -96 V -196 L 0 -292 L 140 -196 V -96 Z" fill={k % 2 ? '#8C5C3A' : '#9C6A44'} /><path d="M 60 -96 V -250 L 140 -196 V -96 Z" fill="#5E3B24" opacity={0.35} />
    {[-116, -142, -168].map((yy) => <path key={yy} d={`M -140 ${yy} H 140`} stroke="#6E4529" strokeWidth={3} opacity={0.6} />)}
    <rect x={74} y={-330} width={34} height={92} fill="#8B7B70" /><rect x={68} y={-340} width={46} height={16} rx={8} fill="#fff" />
    {[0, 1, 2].map((i) => { const p = ((g + i * 40 + k * 17) % 120) / 120; return <circle key={i} cx={91 + p * 34} cy={-346 - p * 130} r={10 + p * 22} fill="#fff" opacity={0.4 * (1 - p)} />; })}
    <path d="M -184 -166 L 0 -306 L 184 -166 L 168 -148 L 0 -272 L -168 -148 Z" fill="#6B452C" />
    <path d="M -194 -168 Q -190 -190 -170 -200 L -14 -322 Q 0 -334 14 -322 L 170 -200 Q 190 -190 194 -168 Q 176 -158 164 -172 L 0 -298 L -164 -172 Q -176 -158 -194 -168 Z" fill="#FBFDFF" />
    <Win x={-92} y={-176} g={g} k={k} /><Win x={48} y={-176} g={g} k={k + 2} /><rect x={-150} y={-112} width={300} height={16} fill="#7A4E31" /><path d="M -150 -114 h 300" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
    <Win x={-104} y={-74} g={g} k={k + 1} /><rect x={-20} y={-78} width={46} height={80} rx={4} fill="#6B3F2A" /><circle cx={16} cy={-36} r={4} fill="#FFCE73" /><Win x={62} y={-74} g={g} k={k + 3} />
  </g>
);
const Church: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-30} y={-110} width={190} height={112} fill="#F0E7DA" /><path d="M -34 -108 L 30 -176 L 176 -176 L 176 -108 Z" fill="#F9FCFF" />
    <rect x={-60} y={-260} width={76} height={262} fill="#FAF3E8" /><rect x={-10} y={-260} width={26} height={262} fill="#D9CCBA" /><path d="M -72 -256 L -22 -430 L 28 -256 Z" fill="#7A3B36" /><path d="M -58 -304 L -22 -430 L 4 -340 L -14 -326 L -28 -346 Z" fill="#fff" opacity={0.92} />
    <circle cx={-22} cy={-214} r={18} fill="#fff" stroke="#C9A45A" strokeWidth={5} /><path d="M -22 -214 v -11 M -22 -214 h 8" stroke="#33415A" strokeWidth={4} /><path d="M -34 -150 a 12 14 0 0 1 24 0 v 26 h -24 Z" fill="#5B6B84" />
  </g>
);
/** Bright, welcoming mountain village. Must sit inside <Camera>. People stand at y >= 1450. */
export const Village: React.FC<{g: number}> = ({g}) => (
  <>
    <Layer depth={0.1}><S><defs><linearGradient id="viSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#5AA3D6" /><stop offset="0.42" stopColor="#A9D5EE" /><stop offset="0.62" stopColor="#FCEBD2" /></linearGradient></defs><rect x={-400} y={-400} width={1900} height={2800} fill="url(#viSky)" />
      {[[190, 300, 1.1], [840, 400, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + g * 0.12} ${y}) scale(${s})`} fill="#fff" opacity={0.75}><ellipse rx={170} ry={30} /><ellipse cx={-50} cy={-22} rx={80} ry={32} /><ellipse cx={50} cy={-28} rx={96} ry={40} /></g>)}</S></Layer>
    <Layer depth={0.3}><S><g transform="translate(0 -40)"><Alps bright /></g></S></Layer>
    <Layer depth={0.45}><S><path d="M -500 1010 Q 160 930 560 985 T 1600 940 L 1600 1500 L -500 1500 Z" fill="#EAF3FA" />
      <Chalet x={150} y={1010} s={0.55} g={g} k={1} /><Church x={560} y={1010} s={0.92} /><Chalet x={870} y={985} s={0.6} g={g} k={2} /><Chalet x={360} y={1030} s={0.6} g={g} k={3} />
      {[[30, 1012, 0.6], [690, 1000, 0.62], [1010, 990, 0.7], [250, 990, 0.45]].map(([x, y, s], i) => <Pine key={i} x={x} y={y} s={s} c="#3F7068" />)}</S></Layer>
    <Layer depth={0.75}><S><path d="M -500 1140 Q 240 1080 700 1140 T 1600 1110 L 1600 2500 L -500 2500 Z" fill="#F4F9FD" />
      <Chalet x={60} y={1200} s={1.05} g={g} k={4} /><Chalet x={1010} y={1190} s={1.1} g={g} k={5} />
      <path d="M 470 1130 Q 600 1240 430 1400 Q 260 1580 330 2300 L 900 2300 Q 760 1600 700 1420 Q 650 1240 560 1130 Z" fill="#DCE8F3" />
      <path d="M -500 1420 Q 60 1360 330 1500 T 330 2500 L -500 2500 Z" fill="#E5EFF8" /><path d="M 1600 1400 Q 980 1370 780 1500 T 900 2500 L 1600 2500 Z" fill="#E5EFF8" /></S></Layer>
    <Layer depth={0.6}><S><Snow g={g} n={34} size={4} speed={2.6} wind={0.7} seed={11} opacity={0.9} /></S></Layer>
  </>
);
