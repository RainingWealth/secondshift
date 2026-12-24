import React from 'react';
import {C} from '../config/theme';
import {COPY} from '../config/copy';
import {Label} from './Artwork';

/** The opening heading over a soft dark wash, present from the very first frame. */
export const Opening: React.FC<{opacity?: number}> = ({opacity = 1}) => <g opacity={opacity}>
  <defs><linearGradient id="openWash" x2="0" y2="1"><stop stopColor={C.navy} stopOpacity=".96"/><stop offset=".72" stopColor={C.navy} stopOpacity=".86"/><stop offset="1" stopColor={C.navy} stopOpacity="0"/></linearGradient></defs>
  <rect width="1080" height="590" fill="url(#openWash)"/>
  {COPY.opening.map((line, i) => <Label key={line} x={540} y={330 + i * 106} size={78} anchor="middle" weight={900} fill={i ? C.cyanSoft : C.white}>{line}</Label>)}
</g>;
