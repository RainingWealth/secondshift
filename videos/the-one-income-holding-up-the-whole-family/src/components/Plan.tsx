import React from 'react';
import {C} from '../config/theme';
import {COPY} from '../config/copy';
import {INK, Label, PAPER} from './Artwork';
import {clamp01, mix} from '../lib/anim';

export const BOARD = {x: 78, y: 262, w: 924, h: 690};

/** Each picture shows the risk, never a payout. p draws the picture, q its key stroke. */
const Risk: React.FC<{i: number; p: number; q: number; g: number; pulse?: number; mark?: number}> = ({i, p, q, g, pulse = 0, mark = 0}) => {
  if (i === 0) return <g>
    <path d="M0 40H190" opacity={p > .02 ? 1 : 0} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} stroke={C.cyanDeep} strokeWidth="20" strokeLinecap="round"/>
    <path d="M232 40H640" stroke={C.red} strokeWidth={46 * pulse} opacity={.3 * pulse}/>
    <path d="M232 40H640" stroke={C.redDeep} strokeWidth={10 + 12 * pulse} strokeDasharray="24 26" opacity={(.75 + .25 * pulse) * p}/>
    <path d="M680 40H770" stroke={C.cyanDeep} strokeWidth="20" strokeLinecap="round" opacity={p}/>
    {q > 0 ? <><path d={`M250 40H${mix(250, 442, q)}`} stroke={C.cyan} strokeWidth="30" strokeLinecap="round"/>
      <circle cx={250 + ((g * 3) % 192) * q} cy="40" r="6" fill="#EFFFFF"/>
      <path d={`M250 70V84H${mix(250, 442, q)}V70`} stroke={C.cyanDeep} strokeWidth="6" fill="none" strokeLinejoin="round"/></> : null}
    {mark > 0 ? <path d={`M462 62V92H${mix(462, 660, mark)}${mark > .98 ? 'V62' : ''}`} stroke={C.redDeep} strokeWidth="11" fill="none" strokeLinejoin="round" strokeLinecap="round"/> : null}
  </g>;
  const person = (x: number, s: number, fill: string) => <g key={x} transform={`translate(${x} 100) scale(${s})`} fill={fill}><circle cy="-92" r="25"/><path d="M-38 0V-24Q-38 -58 0 -58Q38 -58 38 -24V0Z"/></g>;
  if (i === 1) return <g opacity={p}>
    <g transform={`translate(${mix(20, 0, p)} 0)`} fill="none" stroke="#7A8290" strokeWidth="9" strokeLinecap="round"><path d="M150 -4V100 M150 48H226V100 M150 8H164"/><path d="M150 -4Q160 -14 172 -4V48"/></g>
    {[person(400, 1, '#497C7A'), person(500, .76, '#BE9A5C'), person(588, .8, '#607D85')]}
    {q > 0 ? <path d={`M340 122H${mix(340, 640, q)}`} stroke={C.cyan} strokeWidth="12" strokeLinecap="round"/> : null}
  </g>;
  return <g>
    {[[0, 700], [36, 760], [72, 600], [108, 680]].map(([y, w], k) => p * 1.6 - k * .15 <= 0 ? null : <path key={y} d={`M20 ${y}H${mix(20, w, clamp01(p * 1.6 - k * .15))}`} stroke={k === 1 ? '#7B8595' : '#C5C4BE'} strokeWidth="14" strokeLinecap="round"/>)}
    {q > 0 ? <path d={`M20 54H${mix(20, 760, q)}`} stroke={C.amber} strokeWidth="9" strokeLinecap="round"/> : null}
  </g>;
};

export type CardState = {land: number; active: number; p?: number; q?: number; pulse?: number; mark?: number};
/** The budget sheet turned into a planning view: three separate kinds of cover, one explained at a time. */
export const PlanBoard: React.FC<{g: number; open: number; cards: CardState[]; dimIdle?: number; /** How far below its place a card starts. */ rise?: number}> = ({g, open, cards, dimIdle = 0, rise = 120}) => {
  const {x, y, w, h} = BOARD;
  let cy = y + 100;
  const total = cards.reduce((s, c) => s + c.active, 0);
  return <g>
    <rect x={x + 10} y={y + 14} width={w} height={h * open} rx="30" fill="#050D18" opacity=".45"/>
    <rect x={x} y={y} width={w} height={h * open} rx="30" fill="#17243A" stroke={C.cyan} strokeWidth="6"/>
    <Label x={x + 40} y={y + 68} size={46} fill={C.cyanSoft} weight={800}>{open > .6 ? COPY.planning : ''}</Label>
    {cards.map((c, i) => {
      const idle = mix(176, 112, total), ch = mix(idle, 316, c.active);
      const top = cy; cy += ch + 16;
      if (c.land <= 0) return null;
      const mid = top + mix(ch / 2, 58, clamp01(c.active * 2.2));
      return <g key={i} opacity={clamp01(c.land * 2) * mix(1 - .42 * dimIdle, 1, c.active)} transform={`translate(0 ${(1 - c.land) * rise})`}>
        <rect x={x + 34} y={top + 7} width={w - 68} height={ch} rx="20" fill="#050D18" opacity=".35"/>
        <rect x={x + 28} y={top} width={w - 56} height={ch} rx="20" fill={PAPER} stroke={C.cyan} strokeWidth={6 * c.active}/>
        <rect x={x + 28} y={top} width="16" height={ch} rx="8" fill={C.cyanDeep}/>
        <Label x={x + 74} y={mid + 21} size={mix(60, 64, c.active)} fill={INK} weight={900}>{COPY.covers[i]}</Label>
        {c.active > .6 ? <g opacity={clamp01((c.active - .6) / .35)}>
          <Label x={x + 74} y={top + 136} size={46} fill="#4A586C" weight={700}>{COPY.risks[i]}</Label>
          <g transform={`translate(${x + 78} ${top + 178}) scale(1)`} fill="none"><Risk i={i} p={c.p ?? 0} q={c.q ?? 0} g={g} pulse={c.pulse} mark={c.mark}/></g>
        </g> : null}
      </g>;
    })}
  </g>;
};

/** The same plan as a sheet lying on the table: three separate columns, shallow enough to stay above the captions. */
export const PlanSheet: React.FC = () => <g>
  <rect x="112" y="880" width="880" height="136" rx="14" fill="#120C0A" opacity=".38"/>
  <rect x="100" y="866" width="880" height="136" rx="14" fill="#17243A" stroke={C.cyan} strokeWidth="5"/>
  {COPY.covers.map((c, i) => {
    const [a, ...rest] = c.split(' ');
    const x = 112 + i * 289;
    return <g key={c}><rect x={x} y="878" width="278" height="112" rx="10" fill={PAPER}/>
      <rect x={x} y="878" width="278" height="10" rx="5" fill={C.cyanDeep}/>
      <Label x={x + 139} y={930} size={50} anchor="middle" fill={INK} spacing={-1}>{a}</Label>
      <Label x={x + 139} y={977} size={50} anchor="middle" fill={INK} spacing={-1}>{rest.join(' ')}</Label></g>;
  })}
</g>;
