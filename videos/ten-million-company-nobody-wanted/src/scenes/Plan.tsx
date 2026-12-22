import React from 'react';
import {Canvas, Cam, Headline, INK, Label, P, PAPER, StrongHand, Table, World} from '../components/Artwork';
import {COPY} from '../config/copy';
import {C} from '../config/theme';
import {useClock} from '../lib/scene';
import {wordFrame} from '../lib/timeline';
import {mix} from '../lib/anim';

export const PlanScene: React.FC = () => {
  const {g, t, dur} = useClock();
  const later = wordFrame('plan_1', '^I') - 4;
  const close = wordFrame('plan_1', 'comes') + 14;
  const reach = P(t, 6, 40);
  const shut = P(g, close, 12);
  return <Canvas>
    <World drift={t * .15} dark={.55}/>
    <Cam z={1 + .1 * P(t, dur * .55, dur * .45)} x={520} y={900}>
      {/* buyer's folder closing in the background */}
      <g transform="translate(760 455)">
        <path d="M0 0H230V190H0Z" fill="#6F5E40"/>
        <rect x="14" y="14" width="202" height="162" fill={PAPER} opacity={1 - shut}/>
        <g transform={`translate(0 0) scale(${mix(-1, 1, shut)} 1)`}><path d="M0 0H230V190H0Z" fill="#8B7650" stroke="#B69B6A" strokeWidth="5"/></g>
      </g>
      <Table y={620}/>
      <g transform="rotate(-2 480 920)">
        <rect x="150" y="530" width="660" height="650" rx="14" fill={PAPER}/>
        <Label x={480} y={615} size={58} anchor="middle" fill={INK}>{COPY.handover}</Label>
        <path d="M200 648H760" stroke="#8F9BA4" strokeWidth="4"/>
        {[0, 1, 2].map((i) => <g key={i}>
          <rect x="200" y={685 + i * 160} width={220 - i * 25} height="20" rx="10" fill="#8F9BA4"/>
          <rect x="200" y={722 + i * 160} width="560" height="100" rx="12" fill="none" stroke="#B7BDC3" strokeWidth="5" strokeDasharray="18 14"/>
        </g>)}
      </g>
      <StrongHand x={mix(1260, 900, reach)} y={mix(1010, 860, reach)} mirror scale={.85} angle={-20}/>
      <g transform={`translate(${mix(1320, 735, reach)} ${mix(975, 825, reach)}) rotate(-50)`}><rect x="-12" y="-120" width="24" height="180" rx="10" fill="#405773"/><path d="M-12 58L0 96L12 58Z" fill={C.amberDeep}/></g>
    </Cam>
    <Headline lines={[COPY.later]} f={g} at={later} y={325} size={70} accent={0}/>
  </Canvas>;
};
