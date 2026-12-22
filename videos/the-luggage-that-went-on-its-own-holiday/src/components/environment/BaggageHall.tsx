import React from 'react';
import {C, H, W} from '../../config/theme';
import {Layer} from '../Camera';
import {Alps, Pine} from './Swiss';
import {Snow} from './Weather';

const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', overflow: 'visible'}}>{children}</svg>;

/** bag pictogram hanging sign, no words */
export const BagSign: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -80 -340 V -60 M 80 -340 V -60" stroke="#5C6E86" strokeWidth={8} />
    <rect x={-128} y={-72} width={256} height={150} rx={20} fill="#1D2A40" /><rect x={-128} y={64} width={256} height={14} rx={7} fill={C.amber} />
    <g stroke={C.white} strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round"><rect x={-44} y={-22} width={88} height={66} rx={12} /><path d="M -20 -22 V -38 Q -20 -46 -10 -46 H 10 Q 20 -46 20 -38 V -22 M -18 -2 V 24 M 18 -2 V 24" /></g>
  </g>
);

/** Swiss arrivals baggage hall, cool blue. Must sit inside <Camera>. Floor meets wall at y 1020; belt surface goes at about 1130. */
export const BaggageHall: React.FC<{g: number; sign?: boolean}> = ({g, sign = true}) => (
  <>
    <Layer depth={0.15}><S>
      <defs><linearGradient id="bhSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#6789AE" /><stop offset="1" stopColor="#C9DCEB" /></linearGradient></defs>
      <rect x={-400} y={-200} width={1900} height={1500} fill="url(#bhSky)" />
      <Alps base={880} bright />
      {[[70, 900, 0.7], [190, 912, 0.9], [620, 896, 0.6], [900, 910, 0.85], [1010, 900, 0.65]].map(([x, y, s], i) => <Pine key={i} x={x} y={y} s={s} />)}
      <rect x={-400} y={896} width={1900} height={140} fill="#E6EFF7" />
      <Snow g={g} n={60} size={4} speed={3} wind={1} seed={21} opacity={0.85} h={1000} />
    </S></Layer>
    <Layer depth={0.6}><S>
      <path fillRule="evenodd" d="M -500 -500 H 1600 V 1040 H -500 Z M -250 440 H 240 V 930 H -250 Z M 290 440 H 790 V 930 H 290 Z M 840 440 H 1330 V 930 H 840 Z" fill="#4A6282" />
      {[[-250, 490], [290, 500], [840, 490]].map(([x, w], i) => <g key={i}><rect x={x} y={440} width={w} height={490} fill="none" stroke="#8FA8C4" strokeWidth={14} /><path d={`M ${x + w / 2} 440 V 930 M ${x} 600 H ${x + w}`} stroke="#8FA8C4" strokeWidth={8} /><path d={`M ${x + 30} 930 L ${x + 200} 440 h 60 L ${x + 90} 930 Z`} fill="#fff" opacity={0.08} /></g>)}
      <rect x={-500} y={930} width={2100} height={26} fill="#6D86A6" />
      <rect x={-500} y={-500} width={2100} height={760} fill="#32465F" />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M ${540 + (i - 4) * 150} 262 L ${540 + (i - 4) * 330} -200`} stroke="#283A51" strokeWidth={18} />)}
      <rect x={-500} y={256} width={2100} height={20} fill="#5C769A" />
      {[120, 420, 660, 960].map((x) => <g key={x}><rect x={x - 90} y={150} width={180} height={18} rx={9} fill="#EAF4FF" /><path d={`M ${x - 90} 168 L ${x + 90} 168 L ${x + 230} 940 L ${x - 230} 940 Z`} fill="#CFE4FA" opacity={0.055} /></g>)}
    </S></Layer>
    {sign ? <Layer depth={0.7}><S><BagSign x={540} y={340} s={0.9} /></S></Layer> : null}
    <Layer depth={0.85}><S>
      <rect x={-500} y={1020} width={2100} height={1400} fill="#8399B5" /><rect x={-500} y={1020} width={2100} height={22} fill="#5E7594" />
      {Array.from({length: 8}, (_, r) => <path key={r} d={`M -500 ${1300 + r * r * 16 + r * 52} H 1600`} stroke="#758BA8" strokeWidth={4} />)}
      {Array.from({length: 15}, (_, i) => <path key={i} d={`M ${540 + (i - 7) * 150} 1250 L ${540 + (i - 7) * 360} 2300`} stroke="#758BA8" strokeWidth={4} />)}
      {[170, 540, 910].map((x) => <ellipse key={x} cx={x} cy={1600} rx={130} ry={260} fill="#DCEBFA" opacity={0.1} />)}
    </S></Layer>
  </>
);
