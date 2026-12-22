import React from 'react';
import {C, H, W} from '../../config/theme';
import {Layer} from '../Camera';
import {rand} from '../../lib/anim';

const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', overflow: 'visible'}}>{children}</svg>;

/** Top-down bedroom floor: planks, a woven rug under the case, a few belongings, warm window light. Draw inside an <svg>. */
export const BedroomTop: React.FC<{g: number}> = ({g}) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2500} fill="#A9744B" />
    {Array.from({length: 14}, (_, i) => <g key={i}><rect x={-300 + i * 124} y={-300} width={120} height={2500} fill={i % 3 === 0 ? '#B47F54' : i % 3 === 1 ? '#A87148' : '#AE784E'} /><path d={`M ${-300 + i * 124} ${200 + rand(i) * 900} h 120 M ${-300 + i * 124} ${1300 + rand(i + 5) * 500} h 120`} stroke="#8C5A37" strokeWidth={4} /></g>)}
    <g transform="rotate(-2 540 820)">
      <rect x={72} y={486} width={968} height={730} rx={34} fill="#4A2A18" opacity={0.25} />
      <rect x={52} y={466} width={968} height={730} rx={34} fill="#EAD9BD" />
      <rect x={84} y={498} width={904} height={666} rx={22} fill="none" stroke="#C9683F" strokeWidth={14} />
      <rect x={112} y={526} width={848} height={610} rx={14} fill="none" stroke="#5F8A8A" strokeWidth={6} strokeDasharray="22 14" />
      {Array.from({length: 30}, (_, i) => <path key={i} d={`M 130 ${540 + i * 20} H 942`} stroke="#D9C4A2" strokeWidth={3} opacity={0.55} />)}
      {Array.from({length: 30}, (_, i) => <path key={i} d={`M ${70 + i * 32} 1196 v 26 M ${70 + i * 32} 466 v -26`} stroke="#EAD9BD" strokeWidth={8} strokeLinecap="round" />)}
    </g>
    {/* passports */}
    <g transform="translate(832 1205) rotate(14)"><rect x={-58} y={-76} width={124} height={164} rx={12} fill="#2A140C" opacity={0.25} /><rect x={-70} y={-88} width={124} height={164} rx={12} fill="#7A2F3C" /><circle cx={-8} cy={-18} r={28} fill="none" stroke="#D9B45C" strokeWidth={5} /><rect x={-36} y={30} width={56} height={8} rx={4} fill="#D9B45C" />
      <g transform="translate(26 22) rotate(11)"><rect x={-62} y={-82} width={124} height={164} rx={12} fill="#8E3B49" /><circle cx={0} cy={-12} r={28} fill="none" stroke="#E5C36C" strokeWidth={5} /><rect x={-28} y={36} width={56} height={8} rx={4} fill="#E5C36C" /></g></g>
    {/* beanie */}
    <g transform="translate(196 1204) rotate(-18)"><ellipse cx={10} cy={18} rx={106} ry={62} fill="#2A140C" opacity={0.22} /><path d="M -96 34 C -96 -80 96 -80 96 34 Z" fill={C.coatJLo} /><rect x={-104} y={20} width={208} height={46} rx={20} fill={C.knit} />{[-78, -52, -26, 0, 26, 52, 78].map((x) => <path key={x} d={`M ${x} 30 v 26`} stroke={C.knitLo} strokeWidth={5} strokeLinecap="round" />)}<circle cx={0} cy={-62} r={28} fill={C.knit} /></g>
    {/* mug */}
    <g transform="translate(930 470)"><circle cx={14} cy={20} r={74} fill="#2A140C" opacity={0.22} /><path d="M 52 -8 a 34 34 0 1 1 0 52" stroke="#F4EFE6" strokeWidth={18} fill="none" /><circle r={70} fill="#F4EFE6" /><circle r={55} fill="#5B3320" /><path d="M -34 -12 q 20 -30 52 -20" stroke="#B98558" strokeWidth={8} fill="none" strokeLinecap="round" />
      {[0, 1].map((i) => <path key={i} d={`M ${-14 + i * 30} -26 q ${16 * Math.sin(g * 0.08 + i)} -34 0 -62 q ${-16 * Math.sin(g * 0.08 + i)} -28 0 -52`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.35} />)}</g>
    {/* plant from above */}
    <g transform="translate(70 420)"><circle cx={24} cy={30} r={104} fill="#2A140C" opacity={0.2} /><circle r={88} fill={C.terracotta} /><circle r={70} fill="#4A3022" />{Array.from({length: 11}, (_, i) => <g key={i} transform={`rotate(${i * 33 + Math.sin(g * 0.04 + i) * 2})`}><path d="M 0 0 Q 62 -46 156 0 Q 62 46 0 0 Z" fill={i % 2 ? C.palm : C.palmDark} /><path d="M 6 0 H 130" stroke="#8FB56A" strokeWidth={4} /></g>)}</g>
    {/* socks */}
    <g transform="translate(560 1290) rotate(72)">{[0, 56].map((x) => <g key={x} transform={`translate(${x} 0)`}><path d="M -20 -80 L 20 -80 L 20 30 Q 22 66 62 66 L 62 100 L 14 100 Q -22 92 -20 40 Z" fill="#8FB0CE" /><rect x={-20} y={-80} width={40} height={22} fill={C.knit} /></g>)}</g>
  </g>
);
/** window light falling across the floor, draw above the case */
export const WindowLight: React.FC<{g: number}> = ({g}) => (
  <g style={{mixBlendMode: 'soft-light'}} opacity={0.85 + 0.05 * Math.sin(g * 0.05)}>
    <g transform="translate(540 760) rotate(28) translate(-540 -760)">
      {[0, 1].map((c) => [0, 1, 2].map((r) => <rect key={`${c}${r}`} x={200 + c * 330} y={-40 + r * 520} width={300} height={490} fill="#FFF3C0" />))}
    </g>
  </g>
);

/** HDB living room at dusk. Must sit inside <Camera>. Floor meets wall at y 1300. */
export const LivingRoom: React.FC<{g: number}> = ({g}) => (
  <>
    <Layer depth={0.2}><S>
      <defs><linearGradient id="hmSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#3F4B86" /><stop offset="0.5" stopColor="#C77B8E" /><stop offset="0.85" stopColor="#F6B57A" /></linearGradient></defs>
      <rect x={-300} y={0} width={1700} height={1500} fill="url(#hmSky)" />
      {[[40, 560, 250], [330, 470, 200], [560, 640, 240], [830, 520, 260]].map(([x, top, w], i) => (
        <g key={i}>
          <rect x={x} y={top} width={w} height={900} fill={i % 2 ? '#5A4A6E' : '#6B5878'} /><rect x={x - 8} y={top - 22} width={w + 16} height={24} fill="#46385A" /><rect x={x + w * 0.4} y={top - 56} width={w * 0.22} height={36} fill="#46385A" />
          {Array.from({length: 13}, (_, r) => <g key={r}><rect x={x} y={top + 26 + r * 58} width={w} height={6} fill="#8D7894" />{Array.from({length: Math.floor((w - 20) / 44)}, (_, c) => <rect key={c} x={x + 14 + c * 44} y={top + 40 + r * 58} width={28} height={30} rx={3} fill={rand(i * 100 + r * 9 + c) > 0.55 ? '#FFD890' : '#43355A'} />)}</g>)}
        </g>
      ))}
      {Array.from({length: 14}, (_, i) => <circle key={i} cx={-60 + i * 96} cy={1150 + rand(i) * 30} r={60 + rand(i + 3) * 40} fill="#3B4A52" />)}
    </S></Layer>
    <Layer depth={0.55}><S>
      <path fillRule="evenodd" d="M -400 -300 H 1500 V 1310 H -400 Z M 96 250 H 984 V 1010 H 96 Z" fill="#C7A183" />
      <rect x={96} y={250} width={888} height={760} fill="none" stroke="#F1E4D2" strokeWidth={22} />
      <path d="M 392 250 V 1010 M 688 250 V 1010 M 96 800 H 984" stroke="#F1E4D2" strokeWidth={12} />
      <path d="M 96 870 H 984 M 96 940 H 984" stroke="#F1E4D2" strokeWidth={6} opacity={0.8} />
      <rect x={70} y={1008} width={940} height={30} rx={8} fill="#8C6248" />
      {/* curtains */}
      {[0, 1].map((s) => <g key={s} transform={s ? 'translate(1080 0) scale(-1 1)' : undefined}><path d="M -60 190 H 150 Q 112 620 140 1300 H -60 Z" fill="#B4604A" />{[-10, 40, 90].map((x) => <path key={x} d={`M ${x} 200 Q ${x - 24} 700 ${x + 6} 1290`} stroke="#94482F" strokeWidth={10} fill="none" opacity={0.6} />)}</g>)}
      <rect x={-80} y={182} width={1240} height={16} rx={8} fill="#6E4A36" />
      <rect x={-400} y={1300} width={1900} height={900} fill="#9C6B47" />{Array.from({length: 8}, (_, i) => <path key={i} d={`M -400 ${1330 + i * i * 9 + i * 34} H 1500`} stroke="#86573A" strokeWidth={4} />)}
    </S></Layer>
    <Layer depth={0.75}><S>
      {/* sofa */}
      <rect x={-30} y={1010} width={1140} height={330} rx={70} fill="#4D6E74" />
      <rect x={20} y={1040} width={500} height={220} rx={50} fill="#5B8188" /><rect x={556} y={1040} width={500} height={220} rx={50} fill="#5B8188" />
      <rect x={-60} y={1200} width={1200} height={230} rx={56} fill="#446268" />
      <g transform="translate(120 1130) rotate(-12)"><rect x={-90} y={-80} width={180} height={160} rx={46} fill="#E4CBAE" /><path d="M -60 -30 H 60 M -60 20 H 60" stroke="#C9683F" strokeWidth={12} strokeLinecap="round" /></g>
      {/* floor lamp */}
      <circle cx={1000} cy={620} r={260} fill="#FFD38A" opacity={0.2 + 0.015 * Math.sin(g * 0.11)} /><path d="M 1006 640 V 1330" stroke="#3A2A22" strokeWidth={12} /><path d="M 942 650 L 964 540 H 1048 L 1070 650 Z" fill="#FFE2A8" />
    </S></Layer>
  </>
);
