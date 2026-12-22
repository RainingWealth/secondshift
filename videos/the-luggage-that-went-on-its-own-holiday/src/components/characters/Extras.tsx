import React from 'react';
import {hexMix} from '../../lib/anim';

/** Background adults in the same drawing language as the rig, only simpler. Origin = floor between the feet, about 1040 units tall. */
export type Look = {skin: string; hair: string; style: 'short' | 'bun' | 'long' | 'bald' | 'curly' | 'cap'; top: string; pants: string; shoe?: string; glasses?: boolean; beard?: boolean};
export const LOOKS: Record<string, Look> = {
  a: {skin: '#9C6A48', hair: '#1D1612', style: 'curly', top: '#6B7F5A', pants: '#2F3A4F'},
  b: {skin: '#F2C9A8', hair: '#B9852F', style: 'bun', top: '#7A4B63', pants: '#4B5362'},
  c: {skin: '#D9A074', hair: '#2A2320', style: 'short', top: '#4D6A8F', pants: '#3A3F48', beard: true},
  d: {skin: '#EFC3A2', hair: '#8C939E', style: 'bald', top: '#5A5F6B', pants: '#6E6356', glasses: true},
  e: {skin: '#B9805A', hair: '#231A18', style: 'long', top: '#2F7268', pants: '#2C3442'},
};

export const Traveller: React.FC<{
  look: Look; x?: number; y?: number; scale?: number; walk?: number; turn?: number; handL?: [number, number]; handR?: [number, number];
  itemL?: React.ReactNode; itemR?: React.ReactNode; dim?: number; dimTo?: string; smile?: number; breathe?: number; open?: number;
}> = ({look, x = 0, y = 0, scale = 1, walk, turn = 0, handL = [-112, -430], handR = [112, -430], itemL, itemR, dim = 0.1, dimTo = '#1C2E49', smile = 0.2, breathe = 0, open = 1}) => {
  const d = (c: string) => (dim ? hexMix(c, dimTo, dim) : c);
  const skin = d(look.skin), hair = d(look.hair), top = d(look.top), topLo = hexMix(look.top, '#0A1020', 0.25 + dim * 0.5), pants = d(look.pants);
  const arm = (s: number, h: [number, number]) => {
    const sh: [number, number] = [s * 80, -720 - breathe];
    const mx = (sh[0] + h[0]) / 2 + s * Math.max(12, 110 - Math.hypot(h[0] - sh[0], h[1] - sh[1]) * 0.3), my = (sh[1] + h[1]) / 2 + 12;
    return (
      <g>
        <path d={`M ${sh[0]} ${sh[1]} Q ${mx} ${my} ${h[0]} ${h[1]}`} stroke={topLo} strokeWidth={56} fill="none" strokeLinecap="round" />
        <circle cx={h[0]} cy={h[1] + 8} r={25} fill={skin} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {[-1, 1].map((s) => {
        const ph = walk === undefined ? 0 : walk + (s > 0 ? Math.PI : 0);
        const fx = walk === undefined ? s * 44 : Math.sin(ph) * 96, fy = walk === undefined ? -24 : -24 - Math.max(0, Math.cos(ph)) * 40;
        return (
          <g key={s}>
            <path d={`M ${s * 34} -470 L ${fx} ${fy - 12}`} stroke={s > 0 ? hexMix(look.pants, '#000000', 0.2 + dim * 0.3) : pants} strokeWidth={66} />
            <path d={`M ${fx - 36} ${fy + 24} q 0 -46 36 -46 q 44 6 44 46 Z`} fill={d(look.shoe ?? '#2B2F38')} />
          </g>
        );
      })}
      <path d={`M -96 ${-712 - breathe} Q -92 -766 -34 -782 L 34 -782 Q 92 -766 96 ${-712 - breathe} L 86 -430 Q 0 -408 -86 -430 Z`} fill={top} />
      <path d="M 52 -776 Q 92 -760 96 -712 L 86 -430 L 46 -424 Z" fill={topLo} />
      <rect x={-24} y={-826} width={48} height={66} rx={20} fill={skin} />
      <g transform={`translate(0 ${-898 - breathe})`}>
        {look.style === 'long' ? <path d="M -84 -20 C -90 -130 90 -130 84 -20 L 92 110 Q 60 128 40 100 L -40 100 Q -60 128 -92 110 Z" fill={hair} /> : null}
        {look.style === 'bun' ? <circle cx={0} cy={-104} r={34} fill={hair} /> : null}
        {look.style === 'curly' ? [-70, -40, -5, 30, 65].map((cx, i) => <circle key={cx} cx={cx} cy={-52 - (i % 2) * 22 - (i === 2 ? 18 : 0)} r={36} fill={hair} />) : null}
        <ellipse rx={70} ry={88} fill={skin} />
        {look.beard ? <path d="M -68 8 Q -60 96 0 96 Q 60 96 68 8 Q 40 56 0 40 Q -40 56 -68 8 Z" fill={hair} /> : null}
        {look.style === 'bald' ? <path d="M -70 -10 q -8 -40 12 -52 M 70 -10 q 8 -40 -12 -52" stroke={hair} strokeWidth={18} fill="none" strokeLinecap="round" /> : null}
        {look.style === 'short' || look.style === 'bun' || look.style === 'long' ? <path d="M -74 -14 C -84 -112 84 -112 74 -14 C 60 -54 30 -62 0 -60 C -34 -58 -60 -42 -74 -14 Z" fill={hair} /> : null}
        {look.style === 'cap' ? <g><path d="M -76 -34 C -74 -114 74 -114 76 -34 Z" fill={top} /><rect x={turn >= 0 ? 0 : -110} y={-44} width={110} height={18} rx={9} fill={topLo} /></g> : null}
        <g transform={`translate(${turn * 22} 0)`}>
          {[-26, 26].map((ex) => <g key={ex}><ellipse cx={ex} cy={-6} rx={7.5} ry={9 * Math.max(0.15, open)} fill="#2A1C1A" /><path d={`M ${ex - 13} -27 q 13 -7 26 0`} stroke={hair} strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}
          {look.glasses ? <g stroke="#2A2F3A" strokeWidth={5} fill="none"><circle cx={-26} cy={-6} r={19} /><circle cx={26} cy={-6} r={19} /><path d="M -7 -8 h 14" /></g> : null}
          <path d={`M -18 40 q 18 ${smile * 22} 36 0`} stroke={d('#8A3F3B')} strokeWidth={5.5} fill="none" strokeLinecap="round" />
        </g>
      </g>
      {arm(-1, handL)}{arm(1, handR)}
      {itemL ? <g transform={`translate(${handL[0]} ${handL[1]})`}>{itemL}</g> : null}
      {itemR ? <g transform={`translate(${handR[0]} ${handR[1]})`}>{itemR}</g> : null}
    </g>
  );
};
