import React from 'react';
import {C, FONT} from '../config/theme';
import {COPY} from '../config/copy';
import {Label} from './Artwork';
import {Room, Tag} from './Home';

export {Tag};

/** The same HDB dining corner as before, at night: (px, py) of the room lands on screen (sx, sy). */
export const NightRoom: React.FC<{z?: number; px?: number; py?: number; sx?: number; sy?: number; dark?: number; glow?: number; time?: number; floor?: number}> =
  ({z = 1.15, px = 540, py = 850, sx = 540, sy = 1090, dark = .34, glow = 1, time = 1, floor}) => <g>
    <g transform={`translate(${sx} ${sy}) scale(${z}) translate(${-px} ${-py})`}><Room time={time} turn={1} floorless={floor !== undefined}/></g>
    <rect x="-300" y="-300" width="1700" height="2500" fill="#060B16" opacity={dark}/>
    <defs><radialGradient id="lampPool"><stop stopColor="#FFC877" stopOpacity=".3"/><stop offset="1" stopColor="#FFC877" stopOpacity="0"/></radialGradient></defs>
    <ellipse cx="540" cy="780" rx="760" ry="640" fill="url(#lampPool)" opacity={glow}/>
    {floor !== undefined ? <Floor y={floor}/> : null}
  </g>;

/** A quiet navy floor: boards, a soft pool of lamplight, low contrast so captions stay clean. y is the wall's base. */
export const Floor: React.FC<{y: number}> = ({y}) => <g>
  <defs>
    <linearGradient id="boards" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#1D2942"/><stop offset="1" stopColor="#141D31"/></linearGradient>
    <radialGradient id="floorLamp"><stop stopColor="#FFC877" stopOpacity=".17"/><stop offset="1" stopColor="#FFC877" stopOpacity="0"/></radialGradient>
  </defs>
  <rect x="-500" y={y} width="2100" height={2300 - y} fill="url(#boards)"/>
  {[36, 92, 166, 262, 384, 536, 722].map((d, i) => <g key={d} stroke="#0B1222" strokeWidth="4" opacity=".6">
    <path d={`M-500 ${y + d}H1600`}/>
    {[0, 1, 2, 3].map((j) => {
      const x = -100 + j * 390 + (i % 3) * 130, next = [36, 92, 166, 262, 384, 536, 722, 950][i + 1];
      return <path key={j} d={`M${x} ${y + d}L${540 + (x - 540) * (1 + (next - d) / 900)} ${y + next}`}/>;
    })}
  </g>)}
  <ellipse cx="600" cy={y + 200} rx="640" ry="260" fill="url(#floorLamp)"/>
  <rect x="-500" y={y - 14} width="2100" height="16" fill="#2B3854"/>
  <path d={`M-500 ${y + 4}H1600`} stroke="#090F1D" strokeWidth="9" opacity=".8"/>
</g>;

/** Soft contact shadow under feet or wheels. */
export const Shadow: React.FC<{x: number; y: number; rx: number}> = ({x, y, rx}) => <g fill="#03060D">
  <ellipse cx={x} cy={y} rx={rx} ry={rx * .12} opacity=".3"/><ellipse cx={x} cy={y - 2} rx={rx * .78} ry={rx * .06} opacity=".45"/>
</g>;

export const Wash: React.FC<{h?: number; opacity?: number}> = ({h = 620, opacity = 1}) => <g opacity={opacity}>
  <defs><linearGradient id="topWash" x2="0" y2="1"><stop stopColor={C.navy} stopOpacity=".97"/><stop offset=".68" stopColor={C.navy} stopOpacity=".86"/><stop offset="1" stopColor={C.navy} stopOpacity="0"/></linearGradient></defs>
  <rect width="1080" height={h} fill="url(#topWash)"/>
</g>;

export const Heading: React.FC = () => <g>
  {COPY.heading.map((line, i) => <text key={line} x="540" y={366 + i * 108} textAnchor="middle" fontFamily={FONT.display} fontSize="100" fontWeight="900" letterSpacing="-2"
    fill={i ? C.amber : C.white} stroke={C.navy} strokeWidth="14" paintOrder="stroke">{line}</text>)}
</g>;

/** A bill with the OVERDUE stamp; origin at its centre. */
export const OverdueBill: React.FC<{x: number; y: number; s?: number; r?: number; flat?: number}> = ({x, y, s = 1, r = 0, flat = 1}) => <g transform={`translate(${x} ${y}) scale(${s} ${s * flat}) rotate(${r})`}>
  <rect x="-132" y="-160" width="280" height="340" rx="10" fill="#05080F" opacity=".35"/>
  <rect x="-140" y="-172" width="280" height="340" rx="10" fill="#FBF8F0" stroke="#CFC8B8" strokeWidth="4"/>
  <rect x="-140" y="-172" width="280" height="44" rx="8" fill={C.amber}/>
  {[0, 1, 2].map((i) => <rect key={i} x="-108" y={-100 + i * 30} width={i === 2 ? 130 : 216} height="14" rx="7" fill="#C7C2B6"/>)}
  {[0, 1].map((i) => <rect key={i} x="-108" y={112 + i * 26} width={i ? 100 : 180} height="12" rx="6" fill="#C7C2B6"/>)}
  <g transform="translate(0 46) rotate(-12)">
    <rect x="-132" y="-46" width="264" height="92" rx="12" fill="#FBF8F0" stroke={C.red} strokeWidth="11"/>
    <text textAnchor="middle" y="19" fontFamily={FONT.display} fontWeight="900" fontSize="52" letterSpacing="1" fill={C.redDeep}>{COPY.overdue}</text>
  </g>
</g>;

export const Mug: React.FC<{x: number; y: number; s?: number; r?: number; fill?: string}> = ({x, y, s = 1, r = 0, fill = '#4C6C8E'}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
  <path d="M34 -62q46 0 34 38q-10 22 -36 20" fill="none" stroke={fill} strokeWidth="14"/>
  <path d="M-42 -84V-14Q-42 2 0 2Q42 2 42 -14V-84Z" fill={fill}/>
  <ellipse cy="-84" rx="42" ry="13" fill="#D9D5CB"/><ellipse cy="-83" rx="34" ry="9" fill="#5A3A28"/>
</g>;

/** Impact strokes around a point, visible for a few frames after a hit. */
export const Burst: React.FC<{x: number; y: number; k: number; r?: number; color?: string}> = ({x, y, k, r = 150, color = C.amberSoft}) => {
  if (k < 0 || k > 7) return null;
  return <g transform={`translate(${x} ${y})`} stroke={color} strokeWidth={14 * (1 - k / 9)} strokeLinecap="round" opacity={1 - k / 9}>
    {[-168, -138, -108, -72, -42, -12].map((a) => <path key={a} d={`M${r + k * 9} 0H${r + 55 + k * 14}`} transform={`rotate(${a})`}/>)}
  </g>;
};

/** A white scooter helmet in head coordinates (head centre at 0,0), so the same one is found on the road. */
export const Helmet: React.FC<{strap?: boolean; crack?: boolean}> = ({strap = true, crack = false}) => <g>
  {strap ? <path d="M-150 -30Q-140 90 -46 134 M150 -30Q140 90 46 134" fill="none" stroke="#2A3242" strokeWidth="12" strokeLinecap="round"/> : null}
  <path d="M-176 -34C-184 -156 -108 -214 0 -214C108 -214 184 -156 176 -34Q166 -18 140 -40Q70 -76 0 -76Q-70 -76 -140 -40Q-166 -18 -176 -34Z" fill="#E7ECF3" stroke="#6C7A90" strokeWidth="8"/>
  <path d="M-30 -212H30L42 -84H-42Z" fill="#33445F"/>
  <path d="M-140 -108Q-112 -168 -50 -188" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round"/>
  <path d="M-160 -44Q0 -102 160 -44" fill="none" stroke="#6C7A90" strokeWidth="10"/>
  {crack ? <path d="M62 -206L80 -160L52 -132L96 -108L84 -70M80 -160L130 -150M96 -108L150 -82M52 -132L24 -118" fill="none" stroke="#1A2130" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round"/> : null}
</g>;

export const Small: React.FC<{x: number; y: number; size?: number; children: React.ReactNode; anchor?: 'start' | 'middle'; fill?: string}> = ({x, y, size = 34, children, anchor = 'middle', fill = C.white}) =>
  <Label x={x} y={y} size={size} anchor={anchor} fill={fill} weight={800}>{children}</Label>;
