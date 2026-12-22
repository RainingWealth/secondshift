import React from 'react';
import {C} from '../../config/theme';
import {clamp01, easeInOut, easeOut, mix} from '../../lib/anim';

/** Folded winter clothes seen from above. Origin = centre of each piece. Shared by S2, S5 and S6 so the garments never change. */
const Shadow: React.FC<{w: number; h: number; r?: number; lift?: number}> = ({w, h, r = 24, lift = 0}) => (
  <rect x={-w / 2 + 6 + lift * 14} y={-h / 2 + 10 + lift * 24} width={w} height={h} rx={r} fill="#1A0E06" opacity={0.3 - lift * 0.08} />
);

/** fold 0 = spread out with sleeves open, 1 = neatly folded (230 x 176) */
export const FoldedJacket: React.FC<{who: 'jason' | 'chloe'; fold?: number}> = ({who, fold = 1}) => {
  const [c, lo, hi] = who === 'jason' ? [C.coatJ, C.coatJLo, C.coatJHi] : [C.coatC, C.coatCLo, C.coatCHi];
  const a = easeInOut(clamp01(fold / 0.6)), b = easeInOut(clamp01((fold - 0.4) / 0.6));
  const w = mix(196, 230, b), h = mix(262, 176, b);
  return (
    <g>
      <Shadow w={w} h={h} r={30} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={30} fill={c} />
      {[-0.18, 0.1, 0.36].map((k) => <path key={k} d={`M ${-w / 2 + 8} ${h * k} Q 0 ${h * k + 12} ${w / 2 - 8} ${h * k}`} stroke={lo} strokeWidth={5} fill="none" />)}
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * (w / 2 - 22)} ${-h / 2 + 34}) rotate(${mix(-s * 62, s * 58, a)})`}>
          <rect x={-27} y={-14} width={54} height={mix(168, 138, a)} rx={27} fill={c} stroke={lo} strokeWidth={5} />
          <rect x={-27} y={mix(130, 100, a)} width={54} height={24} rx={10} fill={lo} />
          <path d={`M -10 14 L -10 ${mix(116, 88, a)}`} stroke={hi} strokeWidth={7} strokeLinecap="round" opacity={0.7} />
        </g>
      ))}
      <path d={`M -56 ${-h / 2 + 4} Q 0 ${-h / 2 - 26} 56 ${-h / 2 + 4} L 40 ${-h / 2 + 30} Q 0 ${-h / 2 + 14} -40 ${-h / 2 + 30} Z`} fill={lo} />
      <path d={`M 0 ${-h / 2 + 22} L 0 ${h / 2 - 6}`} stroke="#EAF2F9" strokeWidth={5} opacity={0.75} />
      <rect x={-6} y={-h / 2 + 26} width={12} height={22} rx={5} fill="#D6DEE8" />
      <path d={`M ${-w / 2 + 20} ${-h / 2 + 14} Q ${-w / 4} ${-h / 2 + 4} -52 ${-h / 2 + 12}`} stroke={hi} strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.8} />
    </g>
  );
};

/** one knitted glove, fingers up; (wiggle) flexes the fingers */
export const Glove: React.FC<{color?: string; lo?: string; cuff?: string; wiggle?: number; flip?: boolean}> = ({color = '#3D4F7C', lo = '#2B3A60', cuff = C.knit, wiggle = 0, flip}) => (
  <g transform={flip ? 'scale(-1 1)' : undefined}>
    {[-27, -9, 9, 27].map((x, i) => <g key={x} transform={`translate(${x} -16) rotate(${x * 0.18 + Math.sin(wiggle + i * 1.3) * (wiggle ? 9 : 0)})`}><rect x={-9.5} y={-46 + Math.abs(i - 1.3) * 6} width={19} height={56 - Math.abs(i - 1.3) * 6} rx={9.5} fill={color} stroke={lo} strokeWidth={3} /></g>)}
    <g transform={`translate(-36 14) rotate(${-48 + (wiggle ? Math.sin(wiggle * 1.2) * 8 : 0)})`}><rect x={-11} y={-40} width={22} height={52} rx={11} fill={color} stroke={lo} strokeWidth={3} /></g>
    <path d="M -38 -18 Q 0 -30 38 -18 L 34 40 Q 0 50 -34 40 Z" fill={color} />
    <path d="M -24 2 L -12 14 L 0 2 L 12 14 L 24 2" stroke={cuff} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <rect x={-37} y={36} width={74} height={30} rx={9} fill={cuff} />
    {[-24, -12, 0, 12, 24].map((x) => <path key={x} d={`M ${x} 41 v 20`} stroke={C.knitLo} strokeWidth={4} strokeLinecap="round" />)}
  </g>
);
export const GlovePair: React.FC = () => (
  <g>
    <g transform="translate(-56 2) rotate(-12)"><g transform="translate(6 8)" opacity={0.25}><Glove color="#1A0E06" lo="#1A0E06" cuff="#1A0E06" /></g><Glove /></g>
    <g transform="translate(56 2) rotate(12)"><g transform="translate(6 8)" opacity={0.25}><Glove color="#1A0E06" lo="#1A0E06" cuff="#1A0E06" flip /></g><Glove flip /></g>
  </g>
);

/** folded knitted scarf */
export const Scarf: React.FC = () => (
  <g>
    <Shadow w={232} h={68} r={20} />
    <rect x={-116} y={-34} width={232} height={68} rx={20} fill={C.amberDeep} />
    {[-78, -52, 34, 60].map((x) => <rect key={x} x={x} y={-34} width={12} height={68} fill={C.knit} opacity={0.85} />)}
    <path d="M -108 -10 H 108 M -108 12 H 108" stroke="#8F5F14" strokeWidth={4} strokeDasharray="10 9" opacity={0.6} />
    {[-24, -12, 0, 12, 24].map((y) => <path key={y} d={`M 114 ${y} h 20`} stroke={C.amberDeep} strokeWidth={6} strokeLinecap="round" />)}
  </g>
);

/** folded thermal top (230 x 80) */
export const ThermalTop: React.FC<{color?: string; lo?: string}> = ({color = '#7E8CA6', lo = '#616E88'}) => (
  <g>
    <Shadow w={228} h={86} r={20} />
    <rect x={-114} y={-43} width={228} height={86} rx={20} fill={color} />
    {Array.from({length: 17}, (_, i) => <path key={i} d={`M ${-96 + i * 12} -34 V 36`} stroke={lo} strokeWidth={3} opacity={0.55} />)}
    <path d="M -36 -43 Q 0 -6 36 -43" fill={lo} /><path d="M -26 -43 Q 0 -18 26 -43" fill="#D8C9B4" />
    <path d="M -104 22 H 104" stroke={lo} strokeWidth={6} />
  </g>
);
export const Thermals: React.FC = () => (
  <g><g transform="translate(0 -44)"><ThermalTop /></g><g transform="translate(0 46)"><ThermalTop color="#B98791" lo="#976A76" /></g></g>
);

type Item = 'jackets' | 'gloves' | 'thermals';
export type Packing = {jacketA?: number; jacketB?: number; gloves?: number; scarf?: number; thermals?: number; hi?: Partial<Record<Item, number>>};

/** Wraps a piece: p 0 = not there, 1 = in place (drops from above). hi lifts it with an amber glow. */
const Place: React.FC<{x: number; y: number; p: number; hi?: number; w: number; h: number; children: React.ReactNode}> = ({x, y, p, hi = 0, w, h, children}) => {
  if (p <= 0.001) return null;
  const k = easeOut(clamp01(p));
  return (
    <g transform={`translate(${x} ${y})`} opacity={clamp01(p * 3)}>
      {hi > 0.01 ? <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill="#1A0E06" opacity={0.4 * hi} /> : null}
      <g transform={`translate(${-hi * 12} ${mix(-70, 0, k) - hi * 26}) scale(${mix(1.4, 1, k) + hi * 0.12})`}>
        {hi > 0.01 ? <g opacity={hi}><rect x={-w / 2 - 20} y={-h / 2 - 20} width={w + 40} height={h + 40} rx={44} fill={C.amberSoft} opacity={0.4} /><rect x={-w / 2 - 9} y={-h / 2 - 9} width={w + 18} height={h + 18} rx={36} fill={C.amberSoft} stroke={C.amber} strokeWidth={10} /></g> : null}
        {children}
      </g>
    </g>
  );
};
/** contents of the right-hand tray of <SuitcaseOpen> (pass as children) */
export const PackedTray: React.FC<Packing> = ({jacketA = 1, jacketB = 1, hi = {}}) => (
  <g>
    <Place x={0} y={-94} p={jacketA > 0 ? Math.min(1, jacketA * 3) : 0} hi={hi.jackets} w={230} h={176}><FoldedJacket who="jason" fold={jacketA} /></Place>
    <Place x={0} y={94} p={jacketB > 0 ? Math.min(1, jacketB * 3) : 0} hi={hi.jackets} w={230} h={176}><FoldedJacket who="chloe" fold={jacketB} /></Place>
  </g>
);
/** contents of the lid (pass as lidChildren) */
export const PackedLid: React.FC<Packing> = ({gloves = 1, scarf = 1, thermals = 1, hi = {}}) => (
  <g transform="translate(-150 0)">
    <Place x={0} y={-97} p={thermals} hi={hi.thermals} w={228} h={176}><Thermals /></Place>
    <Place x={0} y={48} p={gloves} hi={hi.gloves} w={224} h={116}><GlovePair /></Place>
    <Place x={-6} y={150} p={scarf} w={232} h={68}><Scarf /></Place>
  </g>
);

/** puffer coat on a hanger, origin = hanger hook; about 300 wide, 420 long */
export const HungCoat: React.FC<{c?: string; lo?: string; hi?: string}> = ({c = C.coatC, lo = C.coatCLo, hi = C.coatCHi}) => (
  <g>
    <path d="M 0 28 C 0 8 24 14 20 -4 C 16 -20 -12 -16 -12 0" stroke="#9AA6B6" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M -100 76 L 0 26 L 100 76" stroke="#8C5F3C" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 102} 92) rotate(${-s * 9})`}><rect x={-30} y={-10} width={60} height={270} rx={30} fill={lo} /><rect x={-30} y={226} width={60} height={34} rx={12} fill={c} /></g>)}
    <path d="M -94 74 Q -40 44 0 46 Q 40 44 94 74 L 112 408 Q 0 430 -112 408 Z" fill={c} />
    {[150, 222, 294, 362].map((y) => <path key={y} d={`M -101 ${y} Q 0 ${y + 18} 101 ${y}`} stroke={lo} strokeWidth={7} fill="none" />)}
    <path d="M 0 66 V 416" stroke="#EAF2F9" strokeWidth={6} opacity={0.75} />
    <path d="M -52 52 Q 0 104 52 52 Q 32 30 0 36 Q -32 30 -52 52 Z" fill={lo} />
    <path d="M -76 96 Q -86 180 -90 260" stroke={hi} strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

/** long-sleeved thermal top held up by the shoulders, origin = collar centre */
export const HeldThermal: React.FC<{c?: string; lo?: string; sway?: number}> = ({c = '#7E8CA6', lo = '#616E88', sway = 0}) => (
  <g transform={`rotate(${sway})`}>
    {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 104} 26) rotate(${-s * 6 + sway})`}><rect x={-23} y={-8} width={46} height={250} rx={22} fill={lo} /><rect x={-23} y={214} width={46} height={30} rx={10} fill={c} /></g>)}
    <path d="M -112 6 Q -60 -16 -38 -12 Q 0 30 38 -12 Q 60 -16 112 6 L 92 290 Q 0 304 -92 290 Z" fill={c} />
    {Array.from({length: 13}, (_, i) => <path key={i} d={`M ${-72 + i * 12} 40 V 270`} stroke={lo} strokeWidth={3} opacity={0.5} />)}
    <path d="M -38 -12 Q 0 30 38 -12" stroke="#D8C9B4" strokeWidth={10} fill="none" /><path d="M -92 270 Q 0 284 92 270" stroke={lo} strokeWidth={9} fill="none" />
  </g>
);
