import React from 'react';
import {Canvas} from '../components/Artwork';
import {CuteRig} from '../components/characters/CuteRig';
import {Insured, PayShield} from '../components/Icons';
import {Injured} from '../components/Injured';
import {NightRoom, Tag} from '../components/Sets';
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
      <NightRoom z={2} px={650} py={540} sy={780} dark={.62} glow={.45}/>
      <Injured x={530} y={730 + 578 * size} size={size} t={g} sorrow expression="sad" gaze={{x: -4, y: j < .45 ? 4 : -1}} lids={{drop: .3, slant: -.4}}/>
      <Tag y={246}/>
    </Canvas>;
  }
  const size = 2.22 + .2 * k;
  return <Canvas>
    <NightRoom z={1.75 + .12 * k} px={300} py={560} sy={780} dark={.56} glow={.55}/>
    <Injured x={892} y={1268} size={.39} t={g} expression="sad" gaze={{x: -5, y: -2}}/>
    <CuteRig look="rachel" t={g} size={size} position={{x: 392, y: 790 + 628 * size}} expression="hurt"
      gaze={{x: g >= at('t3', 'Who') ? 5 : 1, y: g >= at('t3', 'Who') ? 1 : 4}} lids={{drop: .34, slant: -.25}} talk={talk(g, 'wife') * .7} sorrow/>
    {icon(bike, 890, 390, <Insured kind="bike" x={0} y={0} s={.95}/>)}
    {icon(phone, 890, 612, <Insured kind="phone" x={0} y={0} s={.95}/>)}
    {icon(pay, 884, 852, <PayShield x={0} y={0} s={1.1} g={g}/>)}
    <Tag y={246}/>
  </Canvas>;
};
