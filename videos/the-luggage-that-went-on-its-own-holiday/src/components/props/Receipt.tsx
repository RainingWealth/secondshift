import React from 'react';

/** The long receipt: grey bars only, no numbers. Origin = top centre; 420 wide. Shared by S6 and S7. */
export const RECEIPT_W = 420;
export const Receipt: React.FC<{len: number}> = ({len}) => {
  const rows = Math.floor((len - 90) / 38);
  const teeth = Array.from({length: 21}, (_, i) => `L ${210 - i * 21} ${len + (i % 2 ? 16 : 0)}`).join(' ');
  return (
    <g>
      <path d={`M -210 0 H 210 V ${len} ${teeth} Z`} transform="translate(14 14)" fill="#050A14" opacity={0.3} />
      <path d={`M -210 0 H 210 V ${len} ${teeth} Z`} fill="#FBF8F0" />
      <path d={`M 150 0 H 210 V ${len} H 150 Z`} fill="#E9E3D6" opacity={0.6} />
      {/* printed lines are measured from the leading edge, so they feed downwards with the paper */}
      {Array.from({length: Math.max(0, rows)}, (_, i) => {
        const y = len - 58 - i * 38, k = i % 6;
        if (y < 24) return null;
        return k === 5 ? <path key={i} d={`M -176 ${y + 6} H 176`} stroke="#B7C1D1" strokeWidth={4} strokeDasharray="12 10" />
          : k === 0 ? <rect key={i} x={-90} y={y} width={180} height={18} rx={6} fill="#5B6779" />
            : <g key={i} fill="#A6B0C0"><rect x={-176} y={y} width={120 + ((i * 47) % 110)} height={13} rx={6} /><rect x={116} y={y} width={58} height={13} rx={6} /></g>;
      })}
    </g>
  );
};
