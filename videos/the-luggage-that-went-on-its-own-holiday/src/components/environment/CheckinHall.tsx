import React from 'react';
import {C, H, W} from '../../config/theme';
import {Layer} from '../Camera';
import {rand} from '../../lib/anim';

const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', overflow: 'visible'}}>{children}</svg>;
const Leaves: React.FC<{x: number; y: number; r: number; seed: number; g: number}> = ({x, y, r, seed, g}) => (
  <g transform={`translate(${x} ${y})`}>{Array.from({length: 16}, (_, i) => { const a = rand(seed + i) * 6.28, d = rand(seed * 3 + i) * r; return <ellipse key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d * 0.8} rx={r * 0.42} ry={r * 0.22} transform={`rotate(${a * 57 + Math.sin(g * 0.05 + i) * 4} ${Math.cos(a) * d} ${Math.sin(a) * d * 0.8})`} fill={['#4E7F4B', '#6A9C57', '#3C6942', '#86B466'][i % 4]} />; })}</g>
);

/** Bright Singapore departure hall: high curved roof, glass wall, gardens, counters. Must sit inside <Camera>. */
export const CheckinHall: React.FC<{g: number}> = ({g}) => (
  <>
    <Layer depth={0.15}><S>
      <defs><linearGradient id="chSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#7FBFD9" /><stop offset="1" stopColor="#E8F4EE" /></linearGradient></defs>
      <rect x={-300} y={-200} width={1700} height={1700} fill="url(#chSky)" />
      {Array.from({length: 9}, (_, i) => <rect key={i} x={-100 + i * 150} y={720 - rand(i) * 190} width={96} height={600} fill="#A9CBD2" />)}
      {Array.from({length: 12}, (_, i) => <circle key={i} cx={-60 + i * 108} cy={880 + rand(i + 2) * 40} r={70 + rand(i + 7) * 30} fill="#8DB59A" />)}
    </S></Layer>
    <Layer depth={0.45}><S>
      {/* glass wall and roof */}
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M ${-120 + i * 165} 250 V 1100`} stroke="#F6F3EC" strokeWidth={12} />)}
      <path d="M -300 520 H 1400 M -300 760 H 1400" stroke="#F6F3EC" strokeWidth={8} />
      <path d="M -300 -300 H 1400 V 250 Q 540 390 -300 250 Z" fill="#EEE8DC" />
      {Array.from({length: 11}, (_, i) => <path key={i} d={`M ${540 + (i - 5) * 70} 318 L ${540 + (i - 5) * 230} -200`} stroke="#D5CBB8" strokeWidth={14} />)}
      <path d="M -300 250 Q 540 390 1400 250" stroke="#B98558" strokeWidth={26} fill="none" />
      {[150, 400, 680, 930].map((x, i) => <g key={x}><ellipse cx={x} cy={150 + (i % 2) * 40} rx={76} ry={20} fill="#FFF9E6" /><ellipse cx={x} cy={150 + (i % 2) * 40} rx={130} ry={46} fill="#FFF3C8" opacity={0.3} /></g>)}
      {/* vertical gardens */}
      {[60, 1020].map((x, k) => <g key={x}><rect x={x - 80} y={300} width={160} height={800} rx={20} fill="#3C6942" />{Array.from({length: 7}, (_, i) => <Leaves key={i} x={x} y={350 + i * 115} r={78} seed={k * 20 + i + 1} g={g} />)}</g>)}
      {/* hanging planters */}
      {[290, 800].map((x, i) => <g key={x}><path d={`M ${x} 300 V ${410 + i * 30}`} stroke="#8C7F6A" strokeWidth={4} /><Leaves x={x} y={440 + i * 30} r={58} seed={60 + i} g={g} />{[-30, 6, 34].map((d, j) => <path key={d} d={`M ${x + d} ${466 + i * 30} q ${10 * Math.sin(g * 0.05 + j)} 46 0 ${92 + j * 18}`} stroke="#5E9150" strokeWidth={8} fill="none" strokeLinecap="round" />)}</g>)}
    </S></Layer>
    <Layer depth={0.75}><S>
      <rect x={-500} y={1090} width={2100} height={1300} fill="#D9CFBF" />
      {Array.from({length: 7}, (_, r) => <path key={r} d={`M -500 ${1360 + r * r * 16 + r * 50} H 1600`} stroke="#C7BBA8" strokeWidth={4} />)}
      {Array.from({length: 15}, (_, i) => <path key={i} d={`M ${540 + (i - 7) * 140} 1300 L ${540 + (i - 7) * 340} 2300`} stroke="#C7BBA8" strokeWidth={4} />)}
      {/* counters */}
      {[-40, 800].map((x) => <g key={x}><rect x={x} y={860} width={300} height={250} rx={18} fill="#F6F1E8" /><rect x={x - 14} y={846} width={328} height={30} rx={12} fill="#B98558" /><rect x={x + 92} y={776} width={104} height={68} rx={9} fill="#3A4556" /><rect x={x + 108} y={794} width={54} height={8} rx={4} fill="#8FB0CE" /><rect x={x + 108} y={812} width={70} height={8} rx={4} fill="#8FB0CE" opacity={0.6} /><rect x={x + 24} y={920} width={252} height={14} rx={7} fill={C.cyanDeep} /></g>)}
    </S></Layer>
  </>
);
