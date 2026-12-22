import React from 'react';
import {C, H, W} from '../../config/theme';
import {Layer} from '../Camera';
import {Snow} from './Weather';

const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', overflow: 'visible'}}>{children}</svg>;
export const Pine: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#35556B'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-8} y={-22} width={16} height={24} fill="#4B3A33" />
    {[0, 1, 2, 3].map((i) => <g key={i}><path d={`M ${-74 + i * 14} ${-18 - i * 52} L 0 ${-112 - i * 48} L ${74 - i * 14} ${-18 - i * 52} Z`} fill={c} /><path d={`M ${-36 + i * 8} ${-66 - i * 50} L 0 ${-112 - i * 48} L ${36 - i * 8} ${-66 - i * 50} Q ${18 - i * 4} ${-78 - i * 50} 8 ${-64 - i * 50} Q -8 ${-82 - i * 50} ${-36 + i * 8} ${-66 - i * 50} Z`} fill="#EAF2F9" /></g>)}
  </g>
);
export const Alps: React.FC<{base?: number; bright?: boolean}> = ({base = 1010, bright}) => {
  const far = bright ? '#A9C6DF' : '#7D9AB8', near = bright ? '#6F93B5' : C.ridge, sh = bright ? '#567A9D' : C.ridgeDark;
  const peak = (x: number, h: number, w: number, c: string, s: string, k: number) => (
    <g key={k} transform={`translate(${x} ${base})`}>
      <path d={`M ${-w} 0 L ${-w * 0.45} ${-h * 0.52} L ${-w * 0.3} ${-h * 0.48} L 0 ${-h} L ${w * 0.34} ${-h * 0.5} L ${w * 0.5} ${-h * 0.56} L ${w} 0 Z`} fill={c} />
      <path d={`M 0 ${-h} L ${w * 0.34} ${-h * 0.5} L ${w * 0.5} ${-h * 0.56} L ${w} 0 L ${w * 0.1} 0 L ${-w * 0.06} ${-h * 0.45} Z`} fill={s} opacity={0.6} />
      <path d={`M 0 ${-h} L ${-w * 0.2} ${-h * 0.65} L ${-w * 0.1} ${-h * 0.7} L ${-w * 0.03} ${-h * 0.58} L ${w * 0.06} ${-h * 0.72} L ${w * 0.15} ${-h * 0.6} L ${w * 0.235} ${-h * 0.655} Z`} fill="#F7FBFE" />
    </g>
  );
  return <g>{peak(140, 470, 330, far, near, 1)}{peak(640, 600, 420, far, near, 2)}{peak(1010, 430, 330, far, near, 3)}{peak(-20, 330, 360, near, sh, 4)}{peak(390, 380, 330, near, sh, 5)}{peak(860, 350, 360, near, sh, 6)}<rect x={-300} y={base - 2} width={1700} height={300} fill={bright ? '#DCEAF5' : '#A9C0D5'} /></g>;
};
/** Snowy kerb outside the arrivals hall. Must sit inside <Camera>. Floor line for people: y ~ 1440 (any y >= 1180 is snow). */
export const SwissOutside: React.FC<{g: number; terminal?: 'left' | 'right' | 'none'; snowAmount?: number}> = ({g, terminal = 'left', snowAmount = 1}) => (
  <>
    <Layer depth={0.1}><S><defs><linearGradient id="swSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#4C6A8C" /><stop offset="0.5" stopColor="#8FAECB" /><stop offset="1" stopColor="#C9DCEB" /></linearGradient></defs><rect x={-400} y={-400} width={1900} height={2800} fill="url(#swSky)" />
      {[[120, 330, 1.2], [820, 250, 1.5], [520, 470, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + g * 0.25} ${y}) scale(${s})`} fill="#DCE8F2" opacity={0.4}><ellipse rx={190} ry={36} /><ellipse cx={-60} cy={-22} rx={90} ry={34} /><ellipse cx={60} cy={-30} rx={110} ry={42} /></g>)}</S></Layer>
    <Layer depth={0.3}><S><Alps /></S></Layer>
    <Layer depth={0.4}><S><Snow g={g} n={Math.round(46 * snowAmount)} size={3.4} speed={3.4} wind={1.2} seed={3} opacity={0.75} /></S></Layer>
    <Layer depth={0.6}><S>{[[60, 1130, 1], [250, 1110, 0.8], [760, 1118, 0.9], [980, 1135, 1.2], [560, 1105, 0.6]].map(([x, y, s], i) => <Pine key={i} x={x} y={y} s={s} />)}</S></Layer>
    <Layer depth={0.8}><S>
      <path d="M -500 1130 Q 200 1085 620 1118 T 1600 1108 L 1600 2400 L -500 2400 Z" fill="#E6EFF7" />
      <path d="M -500 1250 Q 300 1215 760 1248 T 1600 1236 L 1600 2400 L -500 2400 Z" fill="#D3E1ED" />
      <path d="M -500 1500 Q 200 1470 700 1500 T 1600 1490 L 1600 2400 L -500 2400 Z" fill="#BACDDF" />
      {terminal !== 'none' ? <g transform={terminal === 'left' ? 'translate(-190 0)' : 'translate(1270 0) scale(-1 1)'}>
        <rect x={-300} y={300} width={600} height={900} fill="#42597A" /><rect x={-300} y={300} width={600} height={900} fill="#1F3049" opacity={0.25} />
        {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <g key={`${r}${c}`}><rect x={-20 + c * 104} y={420 + r * 186} width={92} height={172} fill={r === 3 ? '#FFDFA0' : '#8DB0CF'} opacity={r === 3 ? 0.9 : 0.75} /><path d={`M ${-20 + c * 104} ${540 + r * 186} L ${50 + c * 104} ${420 + r * 186} h 22 L ${-20 + c * 104} ${580 + r * 186} Z`} fill="#fff" opacity={0.16} /></g>))}
        <path d="M -300 300 L 400 300 L 372 372 L -300 372 Z" fill="#2B3E5A" /><path d="M -300 262 Q 60 236 410 282 L 402 306 L -300 306 Z" fill="#F4F9FD" />
        <rect x={360} y={330} width={16} height={870} fill="#2B3E5A" />
      </g> : null}
    </S></Layer>
  </>
);
export const SnowFront: React.FC<{g: number; amount?: number; opacity?: number}> = ({g, amount = 1, opacity = 0.9}) => <S><Snow g={g} n={Math.round(44 * amount)} size={7} speed={7.5} wind={3} seed={5} opacity={opacity} /><Snow g={g} n={Math.round(9 * amount)} size={16} speed={12} wind={5} seed={8} opacity={opacity * 0.42} /></S>;
