import React from 'react';
import {C} from '../config/theme';
import {COPY} from '../config/copy';
import {INK, Label, PAPER} from './Artwork';
import {clamp01, easeInOut, easeOut, mix} from '../lib/anim';

const icons = [
  <><path d="M-34 4L0 -28L34 4"/><path d="M-24 0V30H24V0"/><path d="M-6 30V12H8V30"/></>,
  <><circle cx="0" cy="-14" r="15"/><path d="M-22 32Q-22 6 0 6Q22 6 22 32"/><circle cx="34" cy="20" r="11"/></>,
  <><path d="M-34 -6H34L26 32H-26Z"/><path d="M-16 -6Q-14 -32 0 -32Q14 -32 16 -6 M-10 6V20 M10 6V20"/></>,
];
export const BILL_W = 262, BILL_H = 196;

/** One bill, origin at its top-left corner. stamp 0..1 puts the DUE marker on; pulse breathes it. */
export const Bill: React.FC<{i: number; stamp: number; pulse?: number}> = ({i, stamp, pulse = 0}) => <g>
  <rect width={BILL_W} height={BILL_H} rx="10" fill="#FBF8F0" stroke="#CFC8B8" strokeWidth="3"/>
  <rect width={BILL_W} height="12" rx="6" fill={C.amberDeep}/>
  <g transform="translate(58 68)" fill="none" stroke={C.amberDeep} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">{icons[i]}</g>
  <Label x={BILL_W / 2} y={160} size={45} anchor="middle" fill={INK} weight={800}>{COPY.bills[i]}</Label>
  {stamp > 0 ? <g opacity={clamp01(stamp * 2)} transform={`translate(182 66) scale(${mix(1.5, 1, stamp) + pulse * .09})`}>
    <rect x="-60" y="-31" width="120" height="62" rx="31" fill={C.amber}/>
    <Label x={0} y={14} size={40} anchor="middle" fill={C.navy} weight={900}>{COPY.due}</Label>
  </g> : null}
</g>;

export type BillState = {land: number; stamp: number};
export const SHEET = {x: 104, y: 866, w: 850, h: 352};
export const INCOME_START = [SHEET.x + 214, SHEET.y + 74] as const;

/** The household budget: income line above, bills below. income 0..1 draws it; broken 0..1 turns it into a stalled red dash. */
export const Budget: React.FC<{g: number; income: number; broken?: number; bills: BillState[]; pulse?: number; dim?: number}> = ({g, income, broken = 0, bills, pulse = 0, dim = 0}) => {
  const {x, y, w, h} = SHEET;
  const x0 = x + 214, x1 = x + w - 36, ly = y + 74;
  const flow = (g * 6) % 120;
  return <g>
    <rect x={x + 12} y={y + 14} width={w} height={h} rx="14" fill="#120C0A" opacity=".38"/>
    <rect x={x} y={y} width={w} height={h} rx="14" fill={PAPER} stroke="#C9C4B8" strokeWidth="3"/>
    <Label x={x + 30} y={ly + 16} size={48} fill={INK} weight={800}>{COPY.income}</Label>
    <path d={`M${x0} ${ly}H${x1}`} stroke="#D8D2C5" strokeWidth="18" strokeLinecap="round"/>
    {income > 0 ? <g opacity={(1 - broken) * (1 - dim * .4)}>
      <path d={`M${x0} ${ly}H${mix(x0, x1, income)}`} stroke={C.cyanDeep} strokeWidth="20" strokeLinecap="round"/>
      {income >= 1 ? Array.from({length: 5}, (_, i) => <circle key={i} cx={x0 + ((i * 120 + flow) % (x1 - x0))} cy={ly} r="6" fill="#BFF3F7"/>) : null}
    </g> : null}
    {broken > 0 ? <path d={`M${x0} ${ly}H${x1}`} stroke={C.redDeep} strokeWidth="14" strokeDasharray="44 50" opacity={broken * .85}/> : null}
    {bills.map((b, i) => {
      const bx = x + 20 + i * (BILL_W + 12), by = y + 136;
      const p = easeOut(clamp01(b.land));
      return <g key={i}>
        <rect x={bx} y={by} width={BILL_W} height={BILL_H} rx="10" fill="none" stroke="#C9C4B8" strokeWidth="4" strokeDasharray="14 12"/>
        {b.land > 0 ? <>
          <rect x={bx + mix(40, 5, p)} y={by + mix(60, 8, p)} width={BILL_W} height={BILL_H} rx="10" fill="#120C0A" opacity={.28 * p}/>
          <g transform={`translate(${bx} ${by + mix(-190, 0, p)}) rotate(${mix([-9, 6, -7][i], [-1.2, .8, -.6][i], p)} ${BILL_W / 2} ${BILL_H / 2})`} opacity={clamp01(b.land * 4)}><Bill i={i} stamp={b.stamp} pulse={pulse * (Math.sin(g / 9 - i * .9) * .5 + .5)}/></g>
        </> : null}
      </g>;
    })}
  </g>;
};
export const ALL_BILLS: BillState[] = [0, 1, 2].map(() => ({land: 1, stamp: 1}));

/** A soft outline of certainty that comes apart. */
export const Shield: React.FC<{x: number; y: number; show: number; gone: number}> = ({x, y, show, gone}) => {
  const pts = Array.from({length: 44}, (_, i) => {
    const k = i / 44 * 2 - 1, a = Math.abs(k), side = k < 0 ? -1 : 1;
    // outline: from the bottom tip up the side to the top centre
    return a < .62 ? [side * 92 * Math.sin(Math.min(1, a / .5) * Math.PI / 2), 118 - 170 * (a / .62)] : [side * 92 * (1 - (a - .62) / .38), -52 - 44 * ((a - .62) / .38)];
  });
  return <g transform={`translate(${x} ${y})`} opacity={show}>
    <path d="M0 -100Q46 -62 94 -58Q100 60 0 122Q-100 60 -94 -58Q-46 -62 0 -100Z" fill={C.cyanSoft} fillOpacity={.1 * (1 - gone)} stroke={C.cyanSoft} strokeWidth="6" opacity={(1 - easeInOut(clamp01(gone * 1.8))) * .92}/>
    {gone > 0 ? pts.map(([px, py], i) => {
      const q = clamp01(gone * 1.5 - (i % 7) * .07);
      return <circle key={i} cx={px * (1 + q * .7) + Math.sin(i * 9) * 26 * q} cy={py - q * (60 + (i % 5) * 26)} r={6 * (1 - q * .6)} fill={C.cyanSoft} opacity={(1 - q) * .8 * clamp01(gone * 6)}/>;
    }) : null}
  </g>;
};
