import React from 'react';
import {C, H, W} from '../../config/theme';
import {Layer} from '../Camera';
import {Pine} from './Swiss';
import {Snow} from './Weather';

const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', overflow: 'visible'}}>{children}</svg>;

/** Glass sliding doors with a warm interior. Origin = floor centre of the doorway, 400 x 720. open 0..1 */
export const SlidingDoors: React.FC<{open: number; x?: number; y?: number; scale?: number}> = ({open, x = 0, y = 0, scale = 1}) => {
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={20} rx={300 + open * 60} ry={60 + open * 16} fill="#FFD58A" opacity={0.18 + 0.3 * open} />
      <rect x={-232} y={-766} width={464} height={766} rx={8} fill="#22344F" />
      <clipPath id={id}><rect x={-200} y={-720} width={400} height={720} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-200} y={-720} width={400} height={720} fill="#FFD896" />
        <rect x={-200} y={-720} width={400} height={300} fill="#FFE9BE" />
        {[-120, 0, 120].map((lx) => <g key={lx}><path d={`M ${lx} -720 V -560`} stroke="#8C5F3C" strokeWidth={4} /><circle cx={lx} cy={-540} r={24} fill="#FFFBE8" /><circle cx={lx} cy={-540} r={56} fill="#FFF3C8" opacity={0.45} /></g>)}
        <rect x={-200} y={-190} width={400} height={190} fill="#D79B5E" /><rect x={-170} y={-330} width={130} height={140} rx={10} fill="#B97B45" opacity={0.7} />
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(${s * open * 172} 0)`}>
            <rect x={s < 0 ? -200 : 0} y={-720} width={200} height={720} fill="#A9D3F0" opacity={0.42} stroke="#DCE8F2" strokeWidth={10} />
            <path d={`M ${s < 0 ? -176 : 26} -120 L ${s < 0 ? -40 : 162} -660 h 34 L ${s < 0 ? -142 : 60} -120 Z`} fill="#fff" opacity={0.25} />
            <rect x={s < 0 ? -30 : 16} y={-420} width={14} height={120} rx={7} fill="#DCE8F2" />
          </g>
        ))}
      </g>
      <rect x={-232} y={-766} width={464} height={46} rx={8} fill="#2B3E5A" /><circle cx={0} cy={-743} r={10} fill={open > 0.3 ? C.cyan : '#5C6E86'} />
    </g>
  );
};

/** Terminal wall around a doorway, spanning left..right; floor at y. */
export const Facade: React.FC<{left: number; right: number; doorX: number; open: number; y?: number; scale?: number}> = ({left, right, doorX, open, y = 1200, scale = 1}) => (
  <g>
    <rect x={left} y={y - 1010} width={right - left} height={1010} fill="#42597A" />
    {Array.from({length: Math.ceil((right - left) / 130)}, (_, i) => <g key={i}><rect x={left + 12 + i * 130} y={y - 990} width={106} height={170} fill="#8DB0CF" opacity={0.7} /><path d={`M ${left + 12 + i * 130} ${y - 860} l 84 -130 h 22 l -106 164 Z`} fill="#fff" opacity={0.16} /></g>)}
    <path d={`M ${left} ${y - 812} H ${right + 34} L ${right + 4} ${y - 744} H ${left} Z`} fill="#2B3E5A" />
    <path d={`M ${left} ${y - 850} Q ${(left + right) / 2} ${y - 878} ${right + 46} ${y - 828} L ${right + 36} ${y - 808} H ${left} Z`} fill="#F4F9FD" />
    {Array.from({length: Math.ceil((right - left) / 90)}, (_, i) => <path key={i} d={`M ${left + 34 + i * 90} ${y - 744} l 7 ${22 + (i * 13) % 34} l 7 ${-22 - (i * 13) % 34} Z`} fill="#CFE4FA" opacity={0.9} />)}
    <SlidingDoors open={open} x={doorX} y={y} scale={scale} />
    <rect x={left} y={y - 6} width={right - left} height={20} fill="#E6EFF7" />
  </g>
);

/** Inside the terminal: warm light, tall window onto the snow. Must sit inside <Camera>. */
export const TerminalInside: React.FC<{g: number}> = ({g}) => (
  <>
    <Layer depth={0.3}><S>
      <defs><linearGradient id="tiSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#6789AE" /><stop offset="1" stopColor="#CBDDEC" /></linearGradient></defs>
      <rect x={-300} y={-200} width={1700} height={1600} fill="url(#tiSky)" />
      <path d="M -300 1000 L 40 640 L 250 860 L 520 560 L 860 900 L 1060 700 L 1400 980 V 1200 H -300 Z" fill="#7D9AB8" />
      <path d="M 520 560 L 448 642 L 500 622 L 540 656 L 594 634 Z M 40 640 L -20 704 L 30 690 L 66 712 L 98 700 Z" fill="#F7FBFE" />
      {[[90, 1050, 0.8], [320, 1070, 0.6], [860, 1060, 0.9], [1020, 1040, 0.7]].map(([x, y, s], i) => <Pine key={i} x={x} y={y} s={s} />)}
      <rect x={-300} y={1052} width={1700} height={200} fill="#E6EFF7" />
      <Snow g={g} n={70} size={4.5} speed={4.5} wind={1.8} seed={31} opacity={0.9} h={1150} />
    </S></Layer>
    <Layer depth={0.7}><S>
      <path fillRule="evenodd" d="M -500 -500 H 1600 V 1210 H -500 Z M 60 330 H 1020 V 1100 H 60 Z" fill="#C99A6E" />
      <rect x={60} y={330} width={960} height={770} fill="none" stroke="#6E4A36" strokeWidth={22} />
      <path d="M 380 330 V 1100 M 700 330 V 1100 M 60 620 H 1020" stroke="#6E4A36" strokeWidth={12} />
      <rect x={-500} y={-500} width={2100} height={750} fill="#8C5F3C" /><rect x={-500} y={250} width={2100} height={20} fill="#6E4A36" />
      {[200, 540, 880].map((x) => <g key={x}><path d={`M ${x} 250 V 300`} stroke="#3A2A22" strokeWidth={5} /><path d={`M ${x - 56} 350 Q ${x - 50} 296 ${x} 296 Q ${x + 50} 296 ${x + 56} 350 Z`} fill="#3A2A22" /><ellipse cx={x} cy={350} rx={50} ry={10} fill="#FFF3C8" /><circle cx={x} cy={370} r={130} fill="#FFD58A" opacity={0.16} /></g>)}
      <rect x={-500} y={1210} width={2100} height={1200} fill="#A8764E" />{Array.from({length: 7}, (_, r) => <path key={r} d={`M -500 ${1300 + r * r * 16 + r * 50} H 1600`} stroke="#93653F" strokeWidth={4} />)}
    </S></Layer>
  </>
);
