import React from 'react';
import {Canvas} from '../components/Artwork';
import {CuteRig} from '../components/characters/CuteRig';
import {Insured, PayShield} from '../components/Icons';
import {Injured} from '../components/Injured';
import {NightRoom, Shadow, Tag} from '../components/Sets';
import {at, talk} from '../lib/act';
import {lin, prog, soft} from '../lib/anim';
import {useClock} from '../lib/scene';
import {FPS, SCENE, segEnd} from '../lib/timeline';

export const TurnScene: React.FC = () => {
  const {g} = useClock();
  const from = SCENE.turn.start, hold = segEnd('t3') + 3;
  const k = prog(g, from, hold - from, lin);
  const pop = (f: number) => soft(g, FPS, f - 2, 12);
  const bike = pop(at('t1', 'bike')), phone = pop(at('t2', 'phone')), pay = pop(at('t3', 'income'));
  const icon = (p: number, x: number, y: number, el: React.ReactNode) => p > 0.01 ? <g transform={`translate(${x} ${y}) scale(${p})`}>{el}</g> : null;
  if (g >= hold) {
    const j = prog(g, hold, SCENE.turn.end - hold, lin);
    const size = 1.92 + .2 * j;
    return <Canvas>
      <NightRoom z={2} px={650} py={540} sy={780} dark={.62} glow={.45} floor={1230}/>
      <Injured x={530} y={730 + 578 * size} size={size} t={g} sorrow expression="sad" gaze={{x: -4, y: j < .45 ? 4 : -1}} lids={{drop: .3, slant: -.4}}/>
      <Tag y={246}/>
    </Canvas>;
  }
  const size = 1.68 + .06 * k;
  return <Canvas>
    <NightRoom z={1.5 + .06 * k} px={420} py={560} sy={760} dark={.56} glow={.55} floor={1090}/>
    <Shadow x={794} y={1188} rx={250}/>
    <g style={{filter: 'brightness(.8)'}}><Injured x={792} y={1184} size={.64} t={g} expression="sad" gaze={{x: -5, y: -2}}/></g>
    {/* head and shoulders only: she sits close, the table edge hides everything below her chest */}
    <defs><clipPath id="aboveTable"><rect x="-100" y="0" width="1300" height="1372"/></clipPath></defs>
    <g clipPath="url(#aboveTable)"><CuteRig look="rachel" t={g} size={size} position={{x: 318, y: 896 + 628 * size}} expression="hurt"
      gaze={{x: g >= at('t3', 'Who') ? 5 : 1, y: g >= at('t3', 'Who') ? 1 : 4}} lids={{drop: .34, slant: -.25}} talk={talk(g, 'wife') * .7} sorrow
      arms={{left: {elbow: [-156, -270], wrist: [-150, 40]}, right: {elbow: [156, -270], wrist: [150, 40]}}}/></g>
    <path d="M70 1530H142V1900H70Z M938 1530H1010V1900H938Z" fill="#35292A"/>
    <path d="M-60 1360H1140L1220 1490H-140Z" fill="#5B473D"/>
    <path d="M-50 1363H1130" stroke="#C9A98A" strokeWidth="5" opacity=".4"/>
    <path d="M-140 1490H1220V1536H-140Z" fill="#46362F"/>
    {icon(bike, 300, 420, <Insured kind="scooter" x={0} y={0} s={.95}/>)}
    {icon(phone, 540, 420, <Insured kind="phone" x={0} y={0} s={.95}/>)}
    {icon(pay, 780, 420, <PayShield x={0} y={0} s={.95} g={g}/>)}
    <Tag y={246}/>
  </Canvas>;
};
