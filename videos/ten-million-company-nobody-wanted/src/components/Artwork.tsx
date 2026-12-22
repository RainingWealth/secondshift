import React from 'react';
import {C, FONT} from '../config/theme';
import {COPY} from '../config/copy';
import {clamp01, easeInOut, easeOut, mix, prog} from '../lib/anim';
import {CuteRig, CuteExpression, CuteGesture, CuteLook, CutePosture} from './characters/CuteRig';

export const PAPER = '#F1EDE4';
export const INK = '#273344';
export const P = (f: number, at: number, duration = 12) => prog(f, at, duration, easeInOut);
export const O = (f: number, at: number, duration = 12) => prog(f, at, duration, easeOut);

export const Label: React.FC<{x: number; y: number; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; spacing?: number; children: React.ReactNode}> = ({x, y, size = 36, fill = C.white, anchor = 'start', weight = 800, spacing, children}) =>
  <text x={x} y={y} textAnchor={anchor} fill={fill} fontFamily={FONT.display} fontSize={size} fontWeight={weight} letterSpacing={spacing ?? (size > 60 ? -2 : 0)}>{children}</text>;

export const Canvas: React.FC<{children: React.ReactNode}> = ({children}) => <svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg" style={{position: 'absolute', inset: 0}}>{children}</svg>;

/** Slow push or drift around a focus point. */
export const Cam: React.FC<{z?: number; x?: number; y?: number; dx?: number; dy?: number; children: React.ReactNode}> = ({z = 1, x = 540, y = 760, dx = 0, dy = 0, children}) =>
  <g transform={`translate(${x + dx} ${y + dy}) scale(${z}) translate(${-x} ${-y})`}>{children}</g>;

/** Singapore skyline through an office window, on its own parallax plane. */
export const World: React.FC<{drift?: number; dark?: number}> = ({drift = 0, dark = 0}) => <>
  <defs>
    <linearGradient id="world" x2="0.8" y2="1"><stop stopColor={C.charcoal}/><stop offset="1" stopColor={C.navy}/></linearGradient>
    <linearGradient id="table" x2="0" y2="1"><stop stopColor="#394351"/><stop offset="1" stopColor="#202A37"/></linearGradient>
  </defs>
  <rect width="1080" height="1920" fill="url(#world)"/>
  <rect x="50" y="190" width="980" height="930" rx="22" fill="#162231" stroke="#344354" strokeWidth="5"/>
  <g transform={`translate(${-drift} 0)`} fill="#253445">
    {[70, 180, 300, 430].map((x, i) => <rect key={x} x={x} y={640 + (i % 3) * 70} width={80 + (i % 2) * 20} height="460"/>)}
    {/* Three towers joined by one long roof */}
    <path d="M590 1100L606 700H664L672 1100Z M710 1100L722 700H782L790 1100Z M828 1100L840 700H898L912 1100Z"/>
    <path d="M572 668H956Q944 704 900 706H600Q580 700 572 668Z"/>
    {[95, 205, 325].map((x) => [0, 1, 2, 3].map((k) => <path key={`${x}${k}`} d={`M${x} ${760 + k * 80}h40`} stroke="#8494A6" strokeWidth="6" opacity=".16"/>))}
  </g>
  <path d="M376 195V1115 M704 195V1115" stroke="#35465A" strokeWidth="8"/>
  <path d="M0 1120H1080V1920H0Z" fill={C.navy}/>
  <rect width="1080" height="1920" fill={C.navy} opacity={dark}/>
</>;

export const Table: React.FC<{y?: number}> = ({y = 880}) => <>
  <path d={`M100 ${y}H980L1160 ${y + 430}L-80 ${y + 430}Z`} fill="url(#table)" stroke="#536071" strokeWidth="5"/>
  <path d={`M-50 ${y + 430}H1130V${y + 1200}H-50Z`} fill="#141E2C"/>
  <path d={`M100 ${y + 24}H980`} stroke="#A2ACB4" strokeWidth="2" opacity=".1"/>
</>;

/** Palm, thumb and four fingers; the cuff joins a tapered sleeve. Fingertips at local x≈180. */
export const StrongHand: React.FC<{x: number; y: number; mirror?: boolean; angle?: number; scale?: number}> = ({x, y, mirror = false, angle = 0, scale = 1}) => <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${mirror ? -scale : scale} ${scale})`}>
  <path d="M-900 -116Q-250 -112 -30 -47L13 -35L10 44L-40 55Q-250 87 -900 130Z" fill="#263B56" stroke="#14243B" strokeWidth="5"/>
  <path d="M-520 -70Q-200 -56 -39 -16" stroke="#405773" strokeWidth="9" fill="none"/>
  <path d="M-26 -51L12 -40L8 48L-34 59Z" fill="#62748A" stroke="#202D3C" strokeWidth="4"/>
  <path d="M5 -32Q42 -52 85 -34Q115 -16 111 15Q106 50 66 55L6 39Z" fill={C.skin} stroke={C.skinShade} strokeWidth="4"/>
  {[[-23, 170, -6], [-5, 187, -1], [15, 176, 3], [35, 148, 7]].map(([y0, end, rot], i) => <g key={i} transform={`rotate(${rot} 75 ${y0})`}>
    <path d={`M73 ${y0 - 10}H${end - 14}Q${end + 5} ${y0 - 9} ${end} ${y0 + 4}Q${end - 2} ${y0 + 12} ${end - 15} ${y0 + 12}H73Z`} fill={C.skin} stroke={C.skinShade} strokeWidth="3"/>
  </g>)}
  <path d="M32 31Q53 27 76 49L104 70Q114 86 101 94Q91 100 77 86L48 70Q27 68 20 53" fill={C.skin} stroke={C.skinShade} strokeWidth="4"/>
</g>;

/** Screen headline: rises in, one line per entry. */
export const Headline: React.FC<{lines: readonly string[]; f: number; at: number; y?: number; size?: number; fill?: string; accent?: number; accentFill?: string}> = ({lines, f, at, y = 330, size = 84, fill = C.white, accent, accentFill = C.amber}) => <>
  {lines.map((line, i) => {
    const p = O(f, at + i * 5, 14);
    return <g key={line} opacity={p} transform={`translate(0 ${(1 - p) * 30})`}>
      <text x="540" y={y + i * size * 1.14} textAnchor="middle" fontFamily={FONT.display} fontSize={size} fontWeight={900} letterSpacing={-1.5}
        fill={accent === i ? accentFill : fill} stroke={C.navy} strokeWidth="12" paintOrder="stroke">{line}</text>
    </g>;
  })}
</>;

export const CaseLabel: React.FC<{x?: number; y?: number; anchor?: 'start' | 'middle'}> = ({x = 62, y = 232, anchor = 'start'}) =>
  <Label x={x} y={y} size={28} anchor={anchor} fill={C.mute2} weight={700} spacing={2}>{COPY.label}</Label>;

/** Waist-up or full character; y is the feet anchor. */
export const Cast: React.FC<{look: CuteLook; x: number; y: number; size?: number; t: number; expression?: CuteExpression; gesture?: CuteGesture; posture?: CutePosture; gaze?: {x?: number; y?: number}; facing?: 'left' | 'right'; chair?: boolean; dim?: number}> = ({x, y, ...rest}) =>
  <CuteRig {...rest} position={{x, y}}/>;

/** Round head portrait built from the same rig, so faces never drift. */
export const Avatar: React.FC<{look: CuteLook; x: number; y: number; r: number; t: number; ring?: string; expression?: CuteExpression; id: string}> = ({look, x, y, r, t, ring = C.amber, expression, id}) => {
  const size = r / 165;
  return <g>
    <defs><clipPath id={id}><circle cx={x} cy={y} r={r}/></clipPath></defs>
    <circle cx={x} cy={y} r={r} fill="#2F4058"/>
    <g clipPath={`url(#${id})`}><CuteRig look={look} expression={expression} t={t} size={size} position={{x, y: y + 612 * size}}/></g>
    <circle cx={x} cy={y} r={r} fill="none" stroke={ring} strokeWidth={Math.max(5, r * .07)}/>
  </g>;
};

export type IconName = 'phone' | 'team' | 'gear' | 'truck' | 'doc' | 'company' | 'lock' | 'check' | 'calendar';
/** Original line icons on a 100×100 grid centred at 0,0. */
export const Icon: React.FC<{name: IconName; x: number; y: number; size?: number; color?: string; width?: number}> = ({name, x, y, size = 80, color = C.white, width = 7}) => {
  const paths: Record<IconName, React.ReactNode> = {
    phone: <path d="M-30 -36Q-20 -46 -12 -36L-2 -18Q0 -10 -12 -4Q-2 18 18 26Q22 14 32 18L44 28Q50 36 40 44Q22 56 -6 36Q-34 14 -40 -14Q-42 -28 -30 -36Z"/>,
    team: <><circle cx="0" cy="-20" r="16"/><path d="M-26 36Q-24 2 0 2Q24 2 26 36"/><circle cx="-34" cy="-6" r="10"/><circle cx="34" cy="-6" r="10"/><path d="M-48 34Q-46 12 -30 12 M48 34Q46 12 30 12"/></>,
    gear: <><circle r="14"/><circle r="30"/>{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d="M0 -32V-46" transform={`rotate(${a})`}/>)}</>,
    truck: <><path d="M-44 -24H10V20H-44Z M10 -8H30L44 8V20H10"/><circle cx="-24" cy="26" r="9"/><circle cx="24" cy="26" r="9"/></>,
    doc: <><path d="M-28 -42H14L30 -26V42H-28Z M14 -42V-26H30"/><path d="M-14 -10H16 M-14 8H16 M-14 26H4"/></>,
    company: <><path d="M-40 42V-20L-4 -40V42 M-4 -10H40V42 M-48 42H48"/><path d="M-28 -6h12 M-28 14h12 M10 10h16 M10 28h16"/></>,
    lock: <><rect x="-30" y="-6" width="60" height="48" rx="8"/><path d="M-18 -6V-22Q-18 -42 0 -42Q18 -42 18 -22V-6"/></>,
    check: <path d="M-34 2L-10 26L36 -24"/>,
    calendar: <><rect x="-40" y="-32" width="80" height="72" rx="10"/><path d="M-40 -10H40 M-20 -44V-22 M20 -44V-22"/></>,
  };
  return <g transform={`translate(${x} ${y}) scale(${size / 100})`} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round">{paths[name]}</g>;
};

export const Node: React.FC<{x: number; y: number; r?: number; icon: IconName; color?: string; fill?: string; opacity?: number}> = ({x, y, r = 72, icon, color = C.white, fill = '#22324A', opacity = 1}) =>
  <g opacity={opacity}>
    <circle cx={x} cy={y + 8} r={r} fill="#050D18" opacity=".35"/>
    <circle cx={x} cy={y} r={r} fill={fill} stroke={color} strokeWidth="6"/>
    <Icon name={icon} x={x} y={y} size={r * 1.15} color={color}/>
  </g>;

/** A connection that draws itself from a to b. */
export const Wire: React.FC<{a: readonly [number, number]; b: readonly [number, number]; p: number; color?: string; width?: number; bend?: number; dash?: string; opacity?: number}> = ({a, b, p, color = C.amber, width = 8, bend = 0, dash, opacity = 1}) => {
  if (p <= 0) return null;
  const mx = (a[0] + b[0]) / 2 + bend, my = (a[1] + b[1]) / 2 - Math.abs(bend) * .4;
  return <path d={`M${a[0]} ${a[1]}Q${mx} ${my} ${b[0]} ${b[1]}`} pathLength={1} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" opacity={opacity}
    strokeDasharray={dash ? undefined : '1 1'} strokeDashoffset={dash ? undefined : 1 - clamp01(p)}/>;
};

export const lerp2 = (a: readonly [number, number], b: readonly [number, number], t: number): [number, number] => [mix(a[0], b[0], t), mix(a[1], b[1], t)];

export const Card: React.FC<{x: number; y: number; w: number; h: number; r?: number; fill?: string; stroke?: string; strokeWidth?: number; children?: React.ReactNode}> = ({x, y, w, h, r = 22, fill = '#1D2A40', stroke = '#3E5070', strokeWidth = 4, children}) => <g>
  <rect x={x + 8} y={y + 12} width={w} height={h} rx={r} fill="#050D18" opacity=".35"/>
  <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth={strokeWidth}/>
  {children}
</g>;
