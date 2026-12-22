import React from 'react';
import {C, H, W} from '../../config/theme';
import {Layer} from '../Camera';
import {HungCoat} from '../props/Clothes';
import {Snow} from './Weather';

const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', overflow: 'visible'}}>{children}</svg>;
const COATS = [['#4E7A5E', '#355642', '#6B9A7C'], ['#3E6EA8', '#2B4F7C', '#5C8CC4'], [C.coatC, C.coatCLo, C.coatCHi], ['#57606E', '#3B434F', '#77828F'], [C.coatJ, C.coatJLo, C.coatJHi], ['#7E3346', '#5A2231', '#9C4A5E']];

export const Rack: React.FC<{x: number; y: number; n?: number; s?: number; from?: number; g?: number}> = ({x, y, n = 4, s = 0.8, from = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -130 26 H ${(n - 1) * 130 + 130} M -120 26 V 640 M ${(n - 1) * 130 + 120} 26 V 640`} stroke="#3A2A22" strokeWidth={16} fill="none" strokeLinecap="round" />
    {Array.from({length: n}, (_, i) => { const [c, lo, hi] = COATS[(i + from) % COATS.length]; return <g key={i} transform={`translate(${i * 130} 20) scale(0.86 1)`}><HungCoat c={c} lo={lo} hi={hi} /></g>; })}
  </g>
);

const Shelves: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={330} height={520} rx={12} fill="#6E4A32" />
    {[0, 1, 2].map((r) => (
      <g key={r}>
        <rect x={14} y={14 + r * 166} width={302} height={154} fill="#50341F" />
        {[0, 1].map((c) => [0, 1, 2].map((k) => <g key={`${c}${k}`}><rect x={30 + c * 146} y={126 + r * 166 - k * 34} width={126} height={32} rx={14} fill={['#F2E6D2', '#8FB3C9', '#B98791', '#7E8CA6', '#4E7A5E', '#C2506A'][(r * 2 + c + k) % 6]} /><path d={`M ${42 + c * 146} ${142 + r * 166 - k * 34} h 100`} stroke="#000" strokeOpacity={0.14} strokeWidth={4} strokeDasharray="6 6" /></g>))}
        <rect x={0} y={162 + r * 166} width={330} height={14} fill="#8C5F3C" />
      </g>
    ))}
  </g>
);

/** Winter shop: wood, warm lamps, racks, knitwear, window onto grey snow. Must sit inside <Camera>. Floor meets wall at y 1180. */
export const WinterShop: React.FC<{g: number; racks?: boolean}> = ({g, racks = true}) => (
  <>
    <Layer depth={0.2}><S>
      <rect x={-200} y={150} width={1500} height={1100} fill="#9DA9B8" />
      <path d="M -200 800 L 150 640 L 420 790 L 640 600 L 900 800 L 1300 660 V 1250 H -200 Z" fill="#7C8A9C" />
      <rect x={-200} y={860} width={1500} height={400} fill="#D5DCE5" />
      <Snow g={g} n={50} size={4.5} speed={3.5} wind={0.8} seed={41} opacity={0.95} h={1100} />
    </S></Layer>
    <Layer depth={0.6}><S>
      <path fillRule="evenodd" d="M -500 -500 H 1600 V 1190 H -500 Z M 350 330 H 730 V 860 H 350 Z" fill="#A87148" />
      {Array.from({length: 17}, (_, i) => <path key={i} d={`M ${-500 + i * 128} -500 V 300 M ${-500 + i * 128} 890 V 1190`} stroke="#8C5A37" strokeWidth={5} />)}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-500 + i * 128} 300 V 890`} stroke="#8C5A37" strokeWidth={5} />)}
      <rect x={350} y={330} width={380} height={530} fill="none" stroke="#5A3A24" strokeWidth={24} /><path d="M 540 330 V 860 M 350 590 H 730" stroke="#5A3A24" strokeWidth={12} /><rect x={326} y={860} width={428} height={30} rx={8} fill="#5A3A24" />
      <rect x={-500} y={260} width={2100} height={30} fill="#6E4A32" />
      <Shelves x={-40} y={380} /><Shelves x={800} y={380} />
      <rect x={-500} y={1180} width={2100} height={1300} fill="#7A5238" /><rect x={-500} y={1180} width={2100} height={20} fill="#56371F" />
      {Array.from({length: 8}, (_, r) => <path key={r} d={`M -500 ${1230 + r * r * 14 + r * 44} H 1600`} stroke="#67432C" strokeWidth={4} />)}
      {Array.from({length: 13}, (_, i) => <path key={i} d={`M ${540 + (i - 6) * 170} 1200 L ${540 + (i - 6) * 380} 2300`} stroke="#67432C" strokeWidth={4} />)}
      <ellipse cx={540} cy={1620} rx={460} ry={130} fill="#C9683F" opacity={0.7} /><ellipse cx={540} cy={1620} rx={380} ry={100} fill="none" stroke="#EAD9BD" strokeWidth={10} strokeDasharray="30 18" />
    </S></Layer>
    {racks ? <Layer depth={0.75}><S><Rack x={-30} y={780} n={3} s={0.74} from={0} /><Rack x={900} y={780} n={3} s={0.74} from={3} /></S></Layer> : null}
    <Layer depth={0.8}><S>
      {[190, 540, 890].map((x, i) => <g key={x}><path d={`M ${x} -200 V 190`} stroke="#3A2A22" strokeWidth={6} /><path d={`M ${x - 70} 250 Q ${x - 62} 188 ${x} 188 Q ${x + 62} 188 ${x + 70} 250 Z`} fill="#2F5A5E" /><ellipse cx={x} cy={252} rx={62} ry={12} fill="#FFF3C8" /><circle cx={x} cy={290} r={200 + 6 * Math.sin(g * 0.08 + i)} fill="#FFD58A" opacity={0.13} /><path d={`M ${x - 60} 255 L ${x + 60} 255 L ${x + 230} 1250 L ${x - 230} 1250 Z`} fill="#FFDFA0" opacity={0.06} /></g>)}
    </S></Layer>
  </>
);
