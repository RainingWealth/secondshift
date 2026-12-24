import React from 'react';

/** Mugs and a small plate near the table's far edge, between people's hands and well above the captions. */
export const TableThings: React.FC = () => <g>
  {[[300, 868, '#4C6C8E'], [752, 866, '#497C7A']].map(([x, y, f]) => <g key={x} transform={`translate(${x} ${y}) scale(.66)`}>
    <ellipse cx="8" cy="56" rx="54" ry="16" fill="#120C0A" opacity=".4"/>
    <path d="M36 -20q42 0 30 34q-10 20 -34 18" fill="none" stroke={f as string} strokeWidth="13"/>
    <path d="M-40 -42V36Q-40 56 0 56Q40 56 40 36V-42Z" fill={f as string}/>
    <ellipse cy="-42" rx="40" ry="12" fill="#D9D5CB"/><ellipse cy="-41" rx="32" ry="8" fill="#5A3A28"/>
  </g>)}
  <g transform="translate(512 888) scale(.46)"><ellipse cx="8" cy="10" rx="140" ry="50" fill="#120C0A" opacity=".35"/><ellipse rx="136" ry="48" fill="#E4DFD4"/><ellipse rx="96" ry="32" fill="none" stroke="#C3BDB0" strokeWidth="4"/>
    {[[-38, -4, '#D98A4E'], [20, -12, '#C9694A'], [34, 12, '#D9A24E']].map(([x, y, f]) => <circle key={x} cx={x as number} cy={y as number} r="27" fill={f as string}/>)}</g>
</g>;
