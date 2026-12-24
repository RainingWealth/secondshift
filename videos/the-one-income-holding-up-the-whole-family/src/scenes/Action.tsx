import React from 'react';
import {Canvas, Label} from '../components/Artwork';
import {CuteRig} from '../components/characters/CuteRig';
import {Injured} from '../components/Injured';
import {Floor, Mug, NightRoom, Tag, Wash} from '../components/Sets';
import {COPY} from '../config/copy';
import {C} from '../config/theme';
import {at, toRig} from '../lib/act';
import {clamp01, easeInOut, easeOut, lin, mix, prog} from '../lib/anim';
import {useClock} from '../lib/scene';
import {SCENE} from '../lib/timeline';

const HIM = {x: 612, y: 1250, size: .68};
const HER = {x: 355, y: 1250, size: .68};
/** Where their hands meet. */
const HOLD: [number, number] = [HIM.x - 290 * HIM.size, HIM.y - 292 * HIM.size];

export const ActionScene: React.FC = () => {
  const {g} = useClock();
  const from = SCENE.action.start, review = at('x1', '^review'), one = at('x1', '^one');
  const reach = prog(g, from + 2, 14, easeInOut);
  // Close on the hands, then pull back for the children.
  const wide = prog(g, from + 30, 18, easeInOut);
  const z = mix(2.35, 1, wide) * mix(1, 1.04, prog(g, from, 30, lin) * (1 - wide));
  const fx = mix(HOLD[0] + 60, 540, wide), fy = mix(HOLD[1] - 90, 900, wide), sy = mix(760, 900, wide);
  const kids = prog(g, from + 36, 24, easeOut);
  const wash = prog(g, review - 12, 6, lin);
  const card = prog(g, review - 6, 6, easeOut);
  const herHand = toRig([HOLD[0] - 12, HOLD[1] + 4], HER.x, HER.y, HER.size, 0);
  const rachel = {look: 'rachel' as const, t: g, size: HER.size, position: {x: HER.x, y: HER.y}, expression: 'warmSmile' as const, gaze: {x: 5, y: g < from + 40 ? 3 : 0},
    arms: {right: {elbow: [mix(138, 150, reach), mix(-355, -322, reach)] as [number, number], wrist: [mix(136, herHand[0], reach), mix(-254, herHand[1], reach)] as [number, number]}}};
  const walk = (i: number) => Math.abs(Math.sin((g - from) / 3 + i)) * 14 * (1 - kids);
  return <Canvas>
    <NightRoom z={1.14} px={560} sy={1090} dark={.34} floor={1130}/>
    <g transform={`translate(540 ${sy}) scale(${z}) translate(${-fx} ${-fy})`}>
      <Floor y={1130}/>
      {/* the table they gather round */}
      <path d="M40 1010H1040L1080 1070H0Z" fill="#7A604E"/><rect x="0" y="1070" width="1080" height="32" fill="#54423A"/>
      <path d="M90 1100V1200 M990 1100V1200" stroke="#3B2D27" strokeWidth="30"/>
      <Mug x={170} y={1046} s={.7}/><Mug x={930} y={1046} s={.7} fill="#497C7A"/>
      <CuteRig look="girl" t={g} size={.71} position={{x: mix(-200, 138, kids), y: 1250 - walk(0)}} expression="warmSmile" gaze={{x: 5, y: -3}}/>
      <CuteRig look="boy" t={g} size={.68} position={{x: mix(1280, 968, kids), y: 1250 - walk(1)}} expression="warmSmile" gaze={{x: -5, y: -3}}/>
      <CuteRig {...rachel}/>
      <Injured x={HIM.x} y={HIM.y} size={HIM.size} t={g} expression={g < from + 14 ? 'reflective' : 'warmSmile'} gaze={{x: -5, y: g < from + 40 ? 3 : 0}}
        hand={{elbow: [mix(-172, -212, reach), mix(-322, -310, reach)], wrist: [mix(-182, -262, reach), mix(-270, -292, reach)]}}/>
      <CuteRig {...rachel} part="arms"/>
      {reach > .9 ? <g transform={`translate(${HOLD[0] - 4} ${HOLD[1] + 2}) scale(${HIM.size})`} fill="#F0C6A5" stroke="#CB9574" strokeWidth="4">
        {[-20, -2, 16].map((y) => <rect key={y} x="-6" y={y} width="40" height="17" rx="8.5"/>)}
      </g> : null}
    </g>
    <Wash h={740} opacity={wash}/>
    {card > 0 ? <g opacity={card}>
      {COPY.endCard.map((line, i) => <Label key={line} x={540} y={348 + i * 94} size={82} anchor="middle" weight={900} fill={i === 2 ? C.cyan : C.white}>{line}</Label>)}
      <rect x="92" y="594" width="896" height="100" rx="50" fill="#050D18" opacity=".4"/>
      <rect x="92" y="584" width="896" height="100" rx="50" fill={C.cyan}/>
      <Label x={540} y={650} size={51} anchor="middle" fill={C.navy} weight={800} spacing={-.8}>{COPY.cta}</Label>
    </g> : null}
    <Tag y={246}/>
  </Canvas>;
};
