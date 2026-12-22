import React from 'react';
/** Side-on baggage belt. top = y of the surface the bags' wheels rest on; shift = belt travel in px (bags move by the same amount). */
export const Conveyor: React.FC<{top: number; x?: number; w?: number; shift?: number; depth?: number; tone?: 'spain' | 'swiss' | 'singapore'; h?: number}> = ({top, x = -100, w = 1280, shift = 0, depth = 46, tone = 'swiss', h = 150}) => {
  const c = {spain: ['#7A5A47', '#5C4133', '#F0C58B', '#C9925A', '#E8B06B'], swiss: ['#4A5768', '#323D4C', '#A9BBCD', '#6F849B', '#C6D5E3'], singapore: ['#59626E', '#3D4550', '#D9D2C6', '#A99F90', '#EFE9DD']}[tone];
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const step = 92, off = ((shift % step) + step) % step;
  return (
    <g>
      <clipPath id={id}><rect x={x} y={top - depth} width={w} height={depth * 2} /></clipPath>
      <rect x={x} y={top - depth} width={w} height={depth * 2} fill={c[0]} />
      <g clipPath={`url(#${id})`} stroke={c[1]} strokeWidth={5}>{Array.from({length: Math.ceil(w / step) + 3}, (_, i) => { const px = x - step + i * step + off; return <path key={i} d={`M ${px + 26} ${top - depth} L ${px - 26} ${top + depth}`} />; })}</g>
      <rect x={x} y={top - depth - 10} width={w} height={12} fill={c[3]} />
      <rect x={x} y={top + depth} width={w} height={20} fill={c[4]} />
      <rect x={x} y={top + depth + 20} width={w} height={h} fill={c[2]} />
      <rect x={x} y={top + depth + 20} width={w} height={16} fill={c[3]} opacity={0.55} />
      {Array.from({length: Math.ceil(w / 260) + 1}, (_, i) => <rect key={i} x={x + i * 260} y={top + depth + 20} width={5} height={h} fill={c[3]} opacity={0.7} />)}
      <rect x={x} y={top + depth + 20 + h} width={w} height={26} fill="#1B1410" opacity={0.28} />
    </g>
  );
};
