import React from 'react';
import {Canvas} from '../components/Artwork';
import {BreakfastTop} from '../components/Breakfast';
import {Opening} from '../components/Opening';
import {C} from '../config/theme';
import {easeInOut, easeOut, mix, prog} from '../lib/anim';
import {useClock} from '../lib/scene';
import {wordFrame} from '../lib/timeline';

export const DisruptionScene: React.FC = () => {
  const {g} = useClock();
  const message = wordFrame('s1a', '^message$'), breakfast = wordFrame('s1a', '^breakfast'), me = wordFrame('s1b', '^I$');
  const snap = prog(g, message, 9, easeOut), ease = prog(g, breakfast, 26, easeInOut), push = prog(g, me, 16, easeOut);
  const jitter = g < 20 ? 1 - prog(g, 14, 6) : 0;
  const z = 1 + .065 * snap + .035 * ease + .25 * push + g * .00022;
  const fy = mix(1000, 941, push);
  const buzz = jitter;
  return <Canvas>
    <g transform={`translate(540 ${fy}) scale(${z}) translate(-540 ${-fy})`}>
      <BreakfastTop g={g} jitter={jitter} hand={prog(g, 10, 30, easeInOut)} ring={prog(g, me, 8)} pop={1 + .9 * Math.sin(Math.PI * prog(g, me, 10))}/>
      {buzz > 0 ? <g fill="none" stroke={C.white} strokeWidth="10" strokeLinecap="round" opacity={buzz * (.55 + .35 * Math.sin(g * 1.9))}>
        <path d="M262 720Q232 768 262 816 M222 694Q178 768 222 842 M818 720Q848 768 818 816 M858 694Q902 768 858 842"/>
      </g> : null}
    </g>
    <Opening opacity={1 - prog(g, me - 8, 8)}/>
  </Canvas>;
};
