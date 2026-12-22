import React from 'react';
import {C} from '../../config/theme';
/** Phone seen from behind/side, origin = palm. */
export const Phone: React.FC<{rot?: number; glow?: string}> = ({rot = 0, glow = C.cyanSoft}) => (
  <g transform={`rotate(${rot})`}><rect x={-34} y={-92} width={68} height={128} rx={13} fill="#1A2230" /><rect x={-28} y={-86} width={56} height={116} rx={8} fill={glow} opacity={0.18} /><rect x={-22} y={-80} width={20} height={26} rx={7} fill="#0C121C" /><circle cx={-12} cy={-73} r={5} fill="#46566E" /><path d="M -36 6 q 14 -8 26 0 M -36 20 q 14 -8 26 0" stroke={C.skinC} strokeWidth={12} strokeLinecap="round" fill="none" /></g>
);
