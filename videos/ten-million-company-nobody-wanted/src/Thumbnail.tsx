import React from 'react';
import {Canvas, CaseLabel, Cast, Headline, INK, Label, PAPER, Table, World} from './components/Artwork';
import {COPY} from './config/copy';
import {C} from './config/theme';

export const Thumbnail: React.FC = () => <Canvas>
  <World dark={.2}/>
  <Cast look="founder" x={540} y={1330} size={1.15} t={40} posture="seated" gesture="onTable" expression="worried" gaze={{y: 5}}/>
  <Table y={1080}/>
  <g transform="rotate(-4 540 1230)">
    <rect x="230" y="1120" width="620" height="260" rx="12" fill={PAPER}/>
    <path d="M290 1170H650 M290 1340H720" stroke={INK} strokeWidth="9" opacity=".25"/>
    <rect x="300" y="1200" width="480" height="110" rx="12" fill="none" stroke={C.redDeep} strokeWidth="11"/>
    <Label x={540} y={1284} size={82} anchor="middle" fill={C.redDeep} weight={900}>{COPY.stamp}</Label>
  </g>
  <CaseLabel x={540} y={240} anchor="middle"/>
  <Headline lines={COPY.opening} f={100} at={0} y={342} size={108} accent={1} accentFill={C.red}/>
</Canvas>;
export default Thumbnail;
