import React from 'react';
import {C} from '../config/theme';

/** A folded napkin and a child's lunch box at the near edge of the table, below the caption band and partly cropped. */
export const Napkin: React.FC = () => <g transform="translate(150 1700) rotate(-11)">
  <rect x="-176" y="-134" width="360" height="300" rx="14" fill="#1E1410" opacity=".3"/>
  <rect x="-190" y="-150" width="360" height="300" rx="14" fill="#8FA3A8"/>
  <path d="M-190 -150H170V10L-190 40Z" fill="#A3B5B8"/>
  <path d="M-190 40L170 10" stroke="#6F858B" strokeWidth="6"/>
  <path d="M-166 -126H146 M-166 -102H146" stroke="#DCE3E2" strokeWidth="7" opacity=".7"/>
</g>;

export const LunchBox: React.FC = () => <g transform="translate(850 1735) rotate(9)">
  <rect x="-214" y="-160" width="470" height="350" rx="62" fill="#1E1410" opacity=".35"/>
  <rect x="-235" y="-180" width="470" height="350" rx="62" fill="#4F7F84"/>
  <rect x="-206" y="-152" width="412" height="294" rx="44" fill="#D8D3C7"/>
  <rect x="-188" y="-134" width="190" height="258" rx="30" fill="#C4BEB0"/>
  <rect x="18" y="-134" width="170" height="122" rx="26" fill="#C4BEB0"/>
  <rect x="18" y="2" width="170" height="122" rx="26" fill="#C4BEB0"/>
  {/* a sandwich cut in two, fruit and biscuits */}
  <path d="M-170 -116H-22L-170 40Z" fill="#B98A57"/><path d="M-158 -104H-50L-158 10Z" fill="#E0C290"/>
  <path d="M-16 -92V106H-166Z" fill="#B98A57"/><path d="M-28 -62V94H-146Z" fill="#E0C290"/>
  {[[60, -96], [108, -56], [150, -96], [62, -46], [140, -44]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="24" fill="#8C6F86"/>)}
  {[[66, 62], [134, 62]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="36" fill="#C99A62"/><circle cx={x} cy={y} r="22" fill="none" stroke="#A97E4C" strokeWidth="5"/></g>)}
  <rect x="-70" y="-198" width="140" height="30" rx="13" fill="#3D656A"/>
</g>;

const finger = (d: string, w: number) => <g key={d} fill="none" strokeLinecap="round">
  <path d={d} stroke={C.skinShade} strokeWidth={w + 8}/><path d={d} stroke={C.skin} strokeWidth={w}/>
</g>;

/** The four fingers, curling from the palm round the phone's right edge. Drawn before the phone, which hides their tips. */
export const HandBehind: React.FC = () => <g transform="translate(0 34)">
  <ellipse cx="850" cy="1262" rx="120" ry="126" fill="#170F0C" opacity=".3"/>
  {finger('M886 1204Q806 1152 726 1186', 50)}
  {finger('M896 1256Q814 1210 728 1244', 52)}
  {finger('M904 1308Q822 1270 734 1298', 50)}
  {finger('M912 1354Q842 1326 750 1350', 44)}
</g>;

/** Heel of the hand beside the phone, sleeve, and the thumb laid on the screen's edge, below the message. */
export const HandInFront: React.FC = () => <g transform="translate(0 34)">
  {/* sleeve and cuff, running off the right of the frame */}
  <path d="M972 1166Q1170 1180 1720 1260V1640Q1240 1470 942 1332Z" fill="#263B56" stroke="#14243B" strokeWidth="6"/>
  <path d="M970 1160L1016 1178L976 1350L932 1328Z" fill="#62748A" stroke="#202D3C" strokeWidth="4"/>
  {/* palm */}
  <path d="M978 1172Q930 1132 892 1150Q868 1178 886 1214Q900 1256 894 1298Q896 1350 946 1338Z" fill={C.skin} stroke={C.skinShade} strokeWidth="5" strokeLinejoin="round"/>
  {/* thumb: base on the palm, pad resting on the glass */}
  <path d="M902 1180Q832 1122 748 1126" fill="none" stroke="#170F0C" strokeWidth="60" strokeLinecap="round" opacity=".18" transform="translate(-6 14)"/>
  <path d="M914 1188Q836 1116 748 1122" fill="none" stroke={C.skinShade} strokeWidth="66" strokeLinecap="round"/>
  <path d="M914 1188Q836 1116 748 1122" fill="none" stroke={C.skin} strokeWidth="57" strokeLinecap="round"/>
  <path d="M930 1188Q908 1162 884 1160" fill="none" stroke={C.skin} strokeWidth="40" strokeLinecap="round"/>
  <ellipse cx="744" cy="1120" rx="19" ry="14" fill={C.skinLight}/>
  <path d="M802 1114q10 16 4 36" fill="none" stroke={C.skinShade} strokeWidth="4" strokeLinecap="round" opacity=".7"/>
</g>;
