import React from 'react';

/** Other people's luggage: never yellow or orange. Origin = bottom centre. */
export type BagKind = 'hard' | 'duffel' | 'backpack';
export const BAG_COLORS = {grey: ['#77828F', '#545E6B'], blue: ['#3E6EA8', '#2B4F7C'], green: ['#4E7A5E', '#355642'], black: ['#333A45', '#1F242C'], burgundy: ['#7E3346', '#5A2231']} as const;
export const Bag: React.FC<{kind: BagKind; color: keyof typeof BAG_COLORS; x?: number; y?: number; scale?: number; rotate?: number; shadow?: boolean}> = ({kind, color, x = 0, y = 0, scale = 1, rotate = 0, shadow = true}) => {
  const [c, lo] = BAG_COLORS[color];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${rotate})`}>
      {shadow ? <ellipse cx={4} cy={2} rx={116} ry={13} fill="#0B1220" opacity={0.28} /> : null}
      {kind === 'hard' ? (
        <g>
          <path d="M -30 -268 C -30 -298 30 -298 30 -268" stroke="#232A33" strokeWidth={13} fill="none" />
          <rect x={-86} y={-270} width={172} height={258} rx={28} fill={c} />
          <path d="M 40 -270 h 18 q 28 0 28 28 v 202 q 0 28 -28 28 h -18 Z" fill={lo} />
          {[-48, -16, 16].map((bx) => <rect key={bx} x={bx - 6} y={-244} width={12} height={206} rx={6} fill={lo} opacity={0.8} />)}
          <path d="M -70 -234 q 0 -22 26 -24" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.45} />
          <circle cx={-56} cy={-10} r={12} fill="#232A33" /><circle cx={56} cy={-10} r={12} fill="#232A33" />
        </g>
      ) : kind === 'duffel' ? (
        <g>
          <path d="M -46 -118 C -40 -180 40 -180 46 -118" stroke={lo} strokeWidth={15} fill="none" strokeLinecap="round" />
          <rect x={-134} y={-126} width={268} height={124} rx={56} fill={c} />
          <path d="M 84 -122 q 50 6 50 58 q 0 56 -50 62 q 22 -60 0 -120 Z" fill={lo} />
          <path d="M -100 -96 H 96" stroke={lo} strokeWidth={8} strokeLinecap="round" /><path d="M -58 -124 V -2 M 58 -124 V -2" stroke={lo} strokeWidth={16} opacity={0.75} />
          <path d="M -108 -108 q 30 -16 70 -14" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.35} />
        </g>
      ) : (
        <g>
          <path d="M -26 -208 C -22 -240 22 -240 26 -208" stroke={lo} strokeWidth={13} fill="none" />
          <path d="M -84 -4 L -78 -130 C -74 -200 -46 -216 0 -216 C 46 -216 74 -200 78 -130 L 84 -4 Q 0 8 -84 -4 Z" fill={c} />
          <rect x={-56} y={-100} width={112} height={82} rx={26} fill={lo} />
          <path d="M -40 -80 H 40 M -54 -156 Q 0 -176 54 -156" stroke="#C9D2DD" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
        </g>
      )}
    </g>
  );
};
