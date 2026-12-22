import React from 'react';
import {Canvas, Card, Cast, Headline, Icon, O, P, Wire, World} from '../components/Artwork';
import {COPY} from '../config/copy';
import {C} from '../config/theme';
import {useClock} from '../lib/scene';
import type {CuteGesture, CuteLook} from '../components/characters/CuteRig';
import {mix} from '../lib/anim';

/** One room of the SME cutaway. */
const Room: React.FC<{x: number; y: number; id: string; children: React.ReactNode}> = ({x, y, id, children}) => <g>
  <defs><clipPath id={id}><rect x={x} y={y} width="450" height="360" rx="22"/></clipPath></defs>
  <Card x={x} y={y} w={450} h={360} fill="#22324A"/>
  <g clipPath={`url(#${id})`}>{children}<rect x={x} y={y + 300} width="450" height="60" fill="#31425E"/></g>
</g>;

const Person: React.FC<{look: CuteLook; x: number; y: number; t: number; gesture: CuteGesture; facing?: 'left' | 'right'}> = ({look, x, y, t, gesture, facing}) =>
  <Cast look={look} x={x} y={y} size={.38} t={t} gesture={gesture} expression="neutral" facing={facing}/>;

export const BuiltScene: React.FC = () => {
  const {g, t, dur} = useClock();
  const pan = mix(26, -26, P(t, 0, dur));
  const centre = [540, 850] as const;
  const ends = [[285, 640], [795, 640], [285, 1040], [795, 1040]] as const;
  return <Canvas>
    <World drift={t * .6} dark={.45}/>
    <g transform={`translate(${pan} 0)`}>
      <Room x={70} y={440} id="r1">
        <Person look="customerRep" x={200} y={810} t={g} gesture="phone"/>
        <Icon name="phone" x={390} y={540} size={84} color={C.cyan}/>
      </Room>
      <Room x={560} y={440} id="r2">
        <Person look="staff1" x={700} y={810} t={g} gesture="holdingPaper"/>
        <Person look="staff2" x={880} y={810} t={g} gesture="tablet" facing="left"/>
      </Room>
      <Room x={70} y={870} id="r3">
        <Person look="worker1" x={200} y={1240} t={g} gesture="presenting"/>
        <Icon name="gear" x={400} y={1030} size={150} color={C.mute2}/>
        <rect x="320" y="1110" width="170" height="80" rx="10" fill="#465A7A"/>
      </Room>
      <Room x={560} y={870} id="r4">
        {[0, 1, 2].map((r) => <g key={r}><rect x="600" y={905 + r * 62} width="230" height="46" rx="8" fill="#31425E"/><Icon name="truck" x={640} y={928 + r * 62} size={50} color={C.cyan}/><path d={`M690 ${928 + r * 62}h110`} stroke="#8E9BB0" strokeWidth="8" strokeLinecap="round"/></g>)}
        <Person look="driver" x={920} y={1240} t={g} gesture="clipboardChest" facing="left"/>
      </Room>
      {ends.map((e, i) => <Wire key={i} a={e} b={centre} p={O(t, 22 + i * 12, 30)} width={10}/>)}
      <circle cx={centre[0]} cy={centre[1]} r={158} fill={C.navy} stroke={C.amber} strokeWidth="10"/>
      <circle cx={centre[0]} cy={centre[1]} r={176 + 8 * Math.sin(t / 9)} fill="none" stroke={C.amber} strokeWidth="3" opacity=".4"/>
      <defs><clipPath id="hub"><circle cx={centre[0]} cy={centre[1]} r="150"/></clipPath></defs>
      <g clipPath="url(#hub)"><Cast look="founder" x={540} y={1190} size={.56} t={g} expression="confident"/></g>
    </g>
    <Headline lines={[COPY.built]} f={t} at={6} y={335} size={88} accent={0}/>
  </Canvas>;
};
