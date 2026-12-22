import React from 'react';
import {Canvas, Cam, Card, Cast, Headline, Icon, Label, O, P, World, Avatar} from '../components/Artwork';
import {COPY} from '../config/copy';
import {C} from '../config/theme';
import {useClock} from '../lib/scene';
import {SEG, wordFrame} from '../lib/timeline';

/** Empty chair and, on the call, the blank tile share this frame for the match cut. */
const SLOT = {x: 640, y: 640, w: 350, h: 450};

const Chair: React.FC = () => <g>
  <rect x={SLOT.x + 60} y={SLOT.y + 30} width={230} height={290} rx={60} fill="#2B3B55" stroke="#8E9BB0" strokeWidth="8"/>
  <rect x={SLOT.x + 30} y={SLOT.y + 300} width={290} height={62} rx={30} fill="#2B3B55" stroke="#8E9BB0" strokeWidth="8"/>
  <path d={`M${SLOT.x + 175} ${SLOT.y + 362}v100 M${SLOT.x + 75} ${SLOT.y + 490}l100 -30l100 30`} stroke="#8E9BB0" strokeWidth="18" strokeLinecap="round" fill="none"/>
</g>;

export const TeamScene: React.FC = () => {
  const {g, t} = useClock();
  const call = SEG.team_3.start - 8;
  const looks = wordFrame('team_2', '^said');
  if (g < call) {
    const glance = g >= looks && g < wordFrame('team_2', 'check') + 14;
    return <Canvas>
      <World drift={t * .2} dark={.35}/>
      <Cam z={1 + .09 * P(g, looks, 60)} x={700} y={850}>
        <path d="M0 1130H1080" stroke="#465264" strokeWidth="6"/>
        <rect x={SLOT.x} y={SLOT.y} width={SLOT.w} height={SLOT.h} rx="30" fill="none" stroke={C.amber} strokeWidth="6" strokeDasharray="20 18" opacity={O(g, looks, 10)}/>
        <Chair/>
        <Cast look="adviser" x={165} y={1215} size={.74} t={g} gesture="clipboardChest" expression="reflective" gaze={{x: 5}}/>
        <Cast look="staff1" x={450} y={1215} size={.76} t={g} gesture={glance ? 'chin' : 'rest'} expression={glance ? 'worried' : 'neutral'} gaze={{x: glance ? 7 : -5}}/>
      </Cam>
      <Headline lines={COPY.without} f={g} at={looks} y={330} size={84} accent={1}/>
    </Canvas>;
  }
  const f = g - call;
  return <Canvas>
    <World drift={t * .2} dark={.7}/>
    <Card x={70} y={560} w={940} h={680} r={34} fill="#141E2E"/>
    {[{look: 'customerRep' as const, x: 110, y: 640}, {look: 'adviser' as const, x: 375, y: 640}].map((p, i) => <g key={p.look}>
      <rect x={p.x} y={p.y} width="240" height={SLOT.h} rx="30" fill="#24344F"/>
      <Avatar id={`call-${i}`} look={p.look} x={p.x + 120} y={p.y + 210} r={104} t={g} ring={C.cyan} expression={i ? 'neutral' : 'expectant'}/>
    </g>)}
    <rect x={SLOT.x} y={SLOT.y} width={SLOT.w} height={SLOT.h} rx="30" fill="#1B2638" stroke={C.amber} strokeWidth="8" strokeDasharray="20 18"/>
    <circle cx={SLOT.x + 175} cy={SLOT.y + 180} r="66" fill="#3B4D66"/>
    <path d={`M${SLOT.x + 60} ${SLOT.y + 380}Q${SLOT.x + 70} ${SLOT.y + 270} ${SLOT.x + 175} ${SLOT.y + 270}Q${SLOT.x + 280} ${SLOT.y + 270} ${SLOT.x + 290} ${SLOT.y + 380}Z`} fill="#3B4D66"/>
    <g opacity={O(f, 24, 10)}>
      <rect x="260" y="1125" width="560" height="84" rx="42" fill="#3B4D66"/>
      <Icon name="calendar" x={320} y={1167} size={60} color={C.amber}/>
      <Label x={575} y={1182} size={42} anchor="middle" fill={C.amberSoft}>{COPY.notScheduled}</Label>
    </g>
    <Headline lines={COPY.without} f={g} at={looks} y={330} size={84} accent={1}/>
  </Canvas>;
};
