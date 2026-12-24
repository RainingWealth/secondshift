import React from 'react';
import {CuteRig} from './components/characters/CuteRig';
import {SPEC} from './components/Family';
import {C} from './config/theme';

export const CharacterSheet: React.FC = () => <svg width="1800" height="900" viewBox="0 0 1800 900" xmlns="http://www.w3.org/2000/svg">
  <rect width="1800" height="900" fill={C.charcoal}/>
  <path d="M0 790H1800V900H0Z" fill={C.navy}/>
  {(['earner', 'partner', 'girl', 'boy'] as const).map((who, i) => <CuteRig key={who} look={SPEC[who].look} position={{x: 270 + i * 420, y: 800}} size={.88} t={40}/>)}
</svg>;
