import React from 'react';
import {ArmPose, CuteExpression, CuteRig} from './characters/CuteRig';
import {mix} from '../lib/anim';

/** HIM after the accident: wheelchair, leg in a white cast, arm in a sling, plaster on the forehead.
 *  Built once so that every present-day scene shows the same injury. Units are CuteRig's: feet at (x, y). */

const METAL = '#AEB9C8', TYRE = '#10141D', EDGE = '#C9D4E4';

const Wheel: React.FC<{x: number; spin: number}> = ({x, spin}) => <g transform={`translate(${x} -182)`}>
  <circle r="184" fill="none" stroke={EDGE} strokeWidth="46"/>
  <circle r="184" fill="none" stroke={TYRE} strokeWidth="34"/>
  <circle r="146" fill="#1B2436" opacity=".55"/>
  <circle r="146" fill="none" stroke={METAL} strokeWidth="13"/>
  <g transform={`rotate(${spin})`} stroke={METAL} strokeWidth="8" strokeLinecap="round">
    {[0, 45, 90, 135].map((a) => <path key={a} d="M0 -142V142" transform={`rotate(${a})`}/>)}
  </g>
  <circle r="30" fill={METAL} stroke={TYRE} strokeWidth="9"/>
</g>;

/** Behind the body: the two big wheels, the backrest and the push handles. */
const Back: React.FC<{spin: number}> = ({spin}) => <g>
  <ellipse cx="30" cy="-2" rx="420" ry="30" fill="#000" opacity=".3"/>
  <Wheel x={-190} spin={spin}/><Wheel x={190} spin={spin}/>
  <rect x="-148" y="-462" width="296" height="300" rx="34" fill="#26344D" stroke={EDGE} strokeWidth="8"/>
  {[-1, 1].map((s) => <g key={s}>
    <path d={`M${s * 156} -180V-470Q${s * 158} -492 ${s * 184} -492H${s * 222}`} fill="none" stroke={METAL} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round"/>
    <path d={`M${s * 200} -492H${s * 250}`} stroke={TYRE} strokeWidth="38" strokeLinecap="round"/>
    <path d={`M${s * 202} -501H${s * 248}`} stroke="#5D6B80" strokeWidth="8" strokeLinecap="round"/>
  </g>)}
</g>;

/** Seat, armrests, footrests and both legs. The cast leg sticks out to the right on its raised rest. */
const Legs: React.FC = () => <g>
  <rect x="-170" y="-168" width="340" height="46" rx="18" fill="#31425F" stroke={TYRE} strokeWidth="6"/>
  {[-1, 1].map((s) => <g key={s}>
    <path d={`M${s * 170} -240V-140`} stroke={METAL} strokeWidth="18" strokeLinecap="round"/>
    <rect x={s < 0 ? -236 : 118} y="-262" width="118" height="36" rx="18" fill={TYRE} stroke="#5D6B80" strokeWidth="5"/>
  </g>)}
  {/* good leg on its footplate */}
  <path d="M-62 -140L-78 -52" stroke="#303B4B" strokeWidth="76" strokeLinecap="round"/>
  <path d="M-96 -130L-116 -20" stroke={METAL} strokeWidth="14" strokeLinecap="round"/>
  <path d="M-150 -6H-30" stroke={METAL} strokeWidth="20" strokeLinecap="round"/>
  <ellipse cx="-86" cy="-34" rx="56" ry="28" fill="#151B27" stroke="#5D6B80" strokeWidth="4"/>
  <circle cx="-190" cy="-26" r="28" fill={TYRE} stroke={EDGE} strokeWidth="7"/>
  {/* raised rest under the cast */}
  <path d="M120 -124L252 -46H318 M252 -46V-8" fill="none" stroke={METAL} strokeWidth="20" strokeLinecap="round" strokeLinejoin="round"/>
  <circle cx="252" cy="-22" r="22" fill={TYRE} stroke={EDGE} strokeWidth="7"/>
  <path d="M370 -186L352 -30" stroke={METAL} strokeWidth="24" strokeLinecap="round"/>
  {/* thigh, then the cast from the knee to the toes */}
  <path d="M40 -146L120 -136" stroke="#303B4B" strokeWidth="92" strokeLinecap="round"/>
  <path d="M122 -136L340 -104" stroke="#8E99AA" strokeWidth="112" strokeLinecap="round"/>
  <path d="M122 -136L340 -104" stroke="#F8F8F4" strokeWidth="98" strokeLinecap="round"/>
  <path d="M122 -160L330 -128" stroke="#FFFFFF" strokeWidth="18" strokeLinecap="round"/>
  {[176, 232, 290].map((x, i) => <path key={x} d={`M${x + 10} ${-176 + i * 8}q-22 44 -16 92`} fill="none" stroke="#C3CAD5" strokeWidth="7" strokeLinecap="round"/>)}
  {/* bare toes */}
  <g transform="translate(386 -96) rotate(9)">
    <path d="M-20 -50Q34 -56 36 -6Q38 44 -20 48Z" fill="#F0C6A5" stroke="#CB9574" strokeWidth="5"/>
    {[-30, -10, 10, 30].map((v) => <path key={v} d={`M10 ${v}h24`} stroke="#CB9574" strokeWidth="5" strokeLinecap="round"/>)}
    <path d="M-26 -52V50" stroke="#8E99AA" strokeWidth="10" strokeLinecap="round"/>
  </g>
</g>;

/** Pale blue sling: a pouch under the forearm and a wide strap round the neck. */
const Sling: React.FC = () => <g strokeLinejoin="round">
  <path d="M146 -374L58 -470L22 -458L104 -364Z M-34 -340L-62 -460L-30 -470L14 -346Z" fill="#A9D6F5" stroke="#4E82AC" strokeWidth="5"/>
  <path d="M-38 -336Q40 -322 154 -378Q178 -306 140 -264Q70 -232 6 -256Q-30 -276 -38 -336Z" fill="#B9E0FA" stroke="#4E82AC" strokeWidth="7"/>
  <path d="M-20 -304Q58 -278 150 -324" fill="none" stroke="#7FB4DC" strokeWidth="7" strokeLinecap="round"/>
</g>;

const Plaster: React.FC = () => <g transform="translate(70 -90) rotate(-24)">
  <rect x="-48" y="-20" width="96" height="40" rx="20" fill="#F3DCB4" stroke="#9C7A52" strokeWidth="5"/>
  <rect x="-17" y="-14" width="34" height="28" rx="4" fill="#FFF3DC" stroke="#C9A67A" strokeWidth="3"/>
  {[-34, 34].map((x) => <g key={x} fill="#B8925F"><circle cx={x} cy="-7" r="3"/><circle cx={x} cy="7" r="3"/></g>)}
</g>;

export type InjuredProps = {
  x: number; y: number; size?: number; t: number; expression?: CuteExpression; gaze?: {x?: number; y?: number};
  talk?: number; lean?: number; slump?: number; fierce?: boolean; sorrow?: boolean; lids?: {drop: number; slant: number};
  /** 0 = good hand on the armrest, 1 = fist raised to strike it. */
  lift?: number;
  /** Put the good hand here instead (rig units), e.g. to hold hers. */
  hand?: ArmPose;
  spin?: number;
};

export const Injured: React.FC<InjuredProps> = ({x, y, size = 1, lift = 0, hand, spin = 0, ...rest}) => {
  const good: ArmPose = hand ?? {elbow: [mix(-172, -224, lift), mix(-322, -416, lift)], wrist: [mix(-182, -214, lift), mix(-270, -556, lift)]};
  return <CuteRig look="daniel" posture="seated" gesture="rest" size={size} position={{x, y}} {...rest}
    arms={{left: good, right: {elbow: [134, -312], wrist: [2, -318]}}}
    backNode={<Back spin={spin}/>} legsNode={<Legs/>} headExtra={<Plaster/>}
    overArms={<g><Sling/><g transform="translate(-22 -320)" fill="#F0C6A5" stroke="#CB9574" strokeWidth="4">
      <path d="M8 -24Q-30 -30 -44 -10Q-52 10 -36 22Q-18 34 10 24Z"/><path d="M-38 -8H-6 M-40 6H-8" fill="none"/>
    </g></g>}/>;
};
