import React from 'react';
import {C, H, W} from '../../config/theme';
import {Layer} from '../Camera';
import {rand} from '../../lib/anim';

const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', overflow: 'visible'}}>{children}</svg>;
export const Palm: React.FC<{x: number; y: number; s?: number; g?: number; seed?: number; h?: number}> = ({x, y, s = 1, g = 0, seed = 0, h = 420}) => {
  const sway = Math.sin(g * 0.045 + seed) * 2.4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M -14 0 Q ${8} ${-h * 0.5} ${20} ${-h} L ${40} ${-h} Q ${32} ${-h * 0.5} 18 0 Z`} fill="#A06A40" />
      {Array.from({length: 8}, (_, i) => <path key={i} d={`M ${-8 + i * 3} ${-i * (h / 8.4) - 30} l 34 -8`} stroke="#7C4E2C" strokeWidth={5} />)}
      <g transform={`translate(30 ${-h}) rotate(${sway})`}>
        {[-172, -145, -110, -70, -36, -8, 18, 162, 198].map((a, i) => <g key={i} transform={`rotate(${a + Math.sin(g * 0.05 + i) * 1.6})`}><path d="M 0 0 Q 90 -46 196 26 Q 100 2 0 13 Z" fill={i % 2 ? C.palm : C.palmDark} /><path d="M 10 2 Q 90 -28 184 22" stroke="#89AE62" strokeWidth={3} fill="none" opacity={0.7} /></g>)}
        <circle cx={-8} cy={12} r={11} fill="#8E5A2E" /><circle cx={12} cy={15} r={11} fill="#7A4A24" />
      </g>
    </g>
  );
};
/** Sunny arrivals hall: arcade windows, palms, sun shafts, terracotta floor. Must sit inside <Camera>. Put the belt surface at y ~ 1190. */
export const SpainHall: React.FC<{g: number}> = ({g}) => {
  const arches = [-250, 130, 510, 890, 1270];
  return (
    <>
      <Layer depth={0.12}><S><defs><linearGradient id="esSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#57B4D8" /><stop offset="0.5" stopColor="#BFE3E2" /><stop offset="0.78" stopColor="#FFE9B0" /></linearGradient><radialGradient id="esSun"><stop offset="0" stopColor="#FFFBE6" /><stop offset="0.3" stopColor="#FFEFA8" /><stop offset="1" stopColor="#FFE08A" stopOpacity="0" /></radialGradient></defs>
        <rect x={-400} y={-400} width={1900} height={2400} fill="url(#esSky)" /><circle cx={640} cy={520} r={330} fill="url(#esSun)" /><circle cx={640} cy={520} r={84} fill="#FFF8D8" />
        <path d="M -400 960 Q 100 870 420 930 T 1100 900 T 1700 940 L 1700 1300 L -400 1300 Z" fill="#E9B873" /><path d="M -400 1010 Q 240 950 640 1000 T 1700 985 L 1700 1300 L -400 1300 Z" fill="#D99A5B" />
        {[60, 170, 700, 850, 960].map((x, i) => <g key={i}><rect x={x} y={915 + (i % 3) * 12} width={74} height={70} fill="#FFF6E4" /><path d={`M ${x - 8} ${917 + (i % 3) * 12} l 45 -30 l 45 30 Z`} fill={C.terracotta} /><rect x={x + 28} y={940 + (i % 3) * 12} width={16} height={22} fill="#7FA9BF" /></g>)}
      </S></Layer>
      <Layer depth={0.45}><S><Palm x={330} y={1130} g={g} s={1.05} /><Palm x={720} y={1130} g={g} seed={2} s={0.86} /><Palm x={1050} y={1140} g={g} seed={4} s={1.1} /><Palm x={-40} y={1140} g={g} seed={6} s={0.95} /></S></Layer>
      <Layer depth={0.8}><S>
        <path fillRule="evenodd" d={`M -700 -500 H 1900 V 1120 H -700 Z ${arches.map((x) => `M ${x - 150} 1120 V 560 A 150 150 0 0 1 ${x + 150} 560 V 1120 Z`).join(' ')}`} fill="#FBDDA6" />
        {arches.map((x) => <g key={x}><path d={`M ${x - 150} 1120 V 560 A 150 150 0 0 1 ${x + 150} 560 V 1120`} fill="none" stroke="#fff" strokeWidth={16} /><path d={`M ${x - 164} 1120 V 560 A 164 164 0 0 1 ${x + 164} 560 V 1120`} fill="none" stroke={C.terracotta} strokeWidth={9} strokeDasharray="26 7" /><path d={`M ${x} 410 V 1120 M ${x - 150} 700 H ${x + 150}`} stroke="#fff" strokeWidth={7} opacity={0.8} /></g>)}
        <rect x={-700} y={318} width={2600} height={14} fill="#EDB873" /><rect x={-700} y={-500} width={2600} height={700} fill="#F3C67F" />
        {Array.from({length: 26}, (_, i) => <path key={i} d={`M ${-700 + i * 100} 226 l 34 -34 l 34 34 l -34 34 Z`} fill={i % 2 ? '#3F8FA8' : C.terracotta} />)}
        <rect x={-700} y={1120} width={2600} height={1400} fill="#E2A066" /><rect x={-700} y={1120} width={2600} height={26} fill="#B96C3F" />
        {Array.from({length: 9}, (_, r) => <path key={r} d={`M -700 ${1146 + r * r * 14 + r * 40} H 1900`} stroke="#C9834C" strokeWidth={4} />)}
        {Array.from({length: 19}, (_, i) => <path key={i} d={`M ${540 + (i - 9) * 110} 1146 L ${540 + (i - 9) * 300} 2300`} stroke="#C9834C" strokeWidth={4} />)}
      </S></Layer>
      <Layer depth={0.9}><S>{arches.map((x, i) => <path key={i} d={`M ${x - 140} 560 L ${x + 140} 560 L ${x - 120} 1900 L ${x - 520} 1900 Z`} fill="#FFF3C0" opacity={0.17 + 0.03 * Math.sin(g * 0.04 + i)} />)}
        {Array.from({length: 22}, (_, i) => <circle key={i} cx={rand(i) * W + Math.sin(g * 0.02 + i) * 26} cy={500 + ((rand(i + 40) * 900 - g * 0.5) % 900 + 900) % 900} r={2 + rand(i + 9) * 3} fill="#FFFBE0" opacity={0.65} />)}</S></Layer>
    </>
  );
};
