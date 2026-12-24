import React from 'react';
import {CuteRig, CuteLook} from './components/characters/CuteRig';
import {Label} from './components/Artwork';
import {C} from './config/theme';

const CAST: Array<[CuteLook, string]> = [['founder', 'FOUNDER'], ['adviser', 'BUYER'], ['staff1', 'EMPLOYEE'], ['staff2', 'SUCCESSOR'], ['customerRep', 'CUSTOMER']];
export const CharacterSheet: React.FC = () => <svg width="1800" height="900" viewBox="0 0 1800 900" xmlns="http://www.w3.org/2000/svg">
  <rect width="1800" height="900" fill={C.charcoal}/>
  {CAST.map(([look, name], i) => <g key={look}>
    <CuteRig look={look} position={{x: 180 + i * 360, y: 760}} size={.8} t={40}/>
    <Label x={180 + i * 360} y={850} size={42} anchor="middle">{name}</Label>
  </g>)}
</svg>;
