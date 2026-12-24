import React from 'react';
import {Canvas} from '../components/Artwork';
import {ALL_BILLS, Budget} from '../components/Budget';
import {Armchair, Chair, lerpView, Tag} from '../components/Home';
import {BILLS_VIEW, Feed, GIRL_X, PARTNER_X, Stage, WIDE} from '../components/Stage';
import {SitterProps} from '../components/Family';
import {easeInOut, prog} from '../lib/anim';
import {useClock} from '../lib/scene';
import {wordFrame} from '../lib/timeline';

/** The earner at rest: same clothes, tired but fine, hands in the lap. Shared with the next scene. */
export const RESTING: SitterProps = {who: 'earner', x: 200, seat: false, hands: false, gesture: 'rest', expression: 'reflective', slump: 1, drop: 14, lean: -6};

export const InterruptionScene: React.FC = () => {
  const {g, t} = useClock();
  const still = wordFrame('s4', '^still$');
  const pulse = prog(g, still, 14);
  const dim = prog(g, still + 16, 30);
  return <Canvas>
    <Stage g={g} view={lerpView(BILLS_VIEW, WIDE, prog(t, 0, 28, easeInOut))}
      time={prog(t, 0, 20, easeInOut)} turn={prog(g, still - 2, 16, easeInOut)}
      behind={<><Armchair x={200}/><Chair x={PARTNER_X}/></>}
      people={[
        RESTING,
        {who: 'girl', x: GIRL_X + 30, expression: 'neutral', gaze: {x: -5}},
      ]}
      onTable={<><Budget g={g} income={1} bills={ALL_BILLS} pulse={pulse} dim={dim}/><Feed x={200} p={1} dim={dim}/></>}/>
    <Tag/>
  </Canvas>;
};
