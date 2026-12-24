import React from 'react';
import {C} from '../config/theme';

export const SHIELD = 'M0 -100Q46 -62 94 -58Q100 60 0 122Q-100 60 -94 -58Q-46 -62 0 -100Z';

/** What they did insure: a bike and a phone, each behind a cyan shield. */
export const Insured: React.FC<{kind: 'scooter' | 'phone'; x: number; y: number; s?: number}> = ({kind, x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d={SHIELD} fill="#123848" stroke={C.cyan} strokeWidth="11"/>
  {kind === 'scooter' ? <g strokeLinecap="round" strokeLinejoin="round">
    {/* motor scooter from the side: rear body and seat, floorboard, leg shield, handlebar, small wheels */}
    <path d="M-68 24Q-66 -10 -32 -10H-4Q10 4 10 20H22Q24 -10 34 -38L48 -34Q40 -8 43 4Q64 8 68 30L56 30Q44 14 30 32H-22Q-26 14 -44 14Q-60 14 -68 24Z" fill="#fff" stroke="#fff" strokeWidth="4"/>
    <path d="M-50 -22H-8" stroke="#fff" strokeWidth="12"/>
    <path d="M41 -37L36 -52H18" fill="none" stroke="#fff" strokeWidth="9"/>
    {[-44, 46].map((cx) => <circle key={cx} cx={cx} cy="38" r="15" fill="#123848" stroke="#fff" strokeWidth="9"/>)}
  </g> : <g fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round">
    <rect x="-32" y="-52" width="64" height="112" rx="13"/><path d="M-8 42H8"/>
  </g>}
</g>;

/** What nobody insured: the pay cheque, behind an empty dashed red shield. */
export const PayShield: React.FC<{x: number; y: number; s?: number; g: number}> = ({x, y, s = 1, g}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d={SHIELD} fill="#0E1626" fillOpacity=".75" stroke={C.red} strokeWidth="12" strokeDasharray="30 22" strokeDashoffset={-g * 1.5}/>
  <g transform="rotate(-6)">
    <rect x="-68" y="-38" width="136" height="80" rx="8" fill="#FBF8F0"/>
    <rect x="-68" y="-38" width="136" height="16" rx="6" fill={C.amber}/>
    <path d="M-52 -6H18 M-52 12H-4 M10 28Q22 14 30 28Q40 40 54 22" fill="none" stroke="#56627A" strokeWidth="7" strokeLinecap="round"/>
    <circle cx="44" cy="0" r="12" fill={C.amberSoft}/>
  </g>
</g>;
