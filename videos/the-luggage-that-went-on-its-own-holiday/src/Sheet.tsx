import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from './config/theme';
import {Head, Person} from './components/characters/Couple';
import {Suitcase, SuitcaseOpen} from './components/props/Suitcase';

const T: React.FC<{x: number; y: number; s?: number; c?: string; children: React.ReactNode; w?: number}> = ({x, y, s = 26, c = C.mute2, children, w = 600}) => (
  <text x={x} y={y} fontSize={s} fill={c} fontFamily={FONT.display} fontWeight={w} textAnchor="middle" letterSpacing="0.06em">{children}</text>
);
/** Character and suitcase reference sheet, 1920 x 1920. */
export const Sheet: React.FC = () => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.navy3}, ${C.navy})`}}>
    <svg width={1920} height={1920}>
      <T x={960} y={78} s={46} c={C.white} w={800}>THE LUGGAGE THAT WENT ON ITS OWN HOLIDAY</T>
      <rect x={50} y={120} width={890} height={760} rx={28} fill="#DCE7F1" /><rect x={980} y={120} width={890} height={760} rx={28} fill="#DCE7F1" />
      <Person who="jason" x={280} y={850} scale={0.62} smile={0.7} handL={[-70, -500]} handR={[150, -560]} />
      <Person who="chloe" x={680} y={850} scale={0.62} smile={0.45} handL={[-40, -600]} handR={[70, -590]} />
      <Person who="jason" outfit="winter" x={1220} y={850} scale={0.57} smile={0.4} />
      <Person who="chloe" outfit="winter" x={1620} y={850} scale={0.57} smile={0.5} handL={[-40, -620]} />
      <T x={280} y={168} c={C.navy} w={800}>JASON, 33</T><T x={680} y={168} c={C.navy} w={800}>CHLOE, 31</T><T x={1420} y={168} c={C.navy} w={800}>REPLACEMENT WINTER WEAR</T>
      {([
        ['jason', 'OPTIMISTIC', {smile: 0.9, raise: 0.4, turn: 0.4}], ['jason', 'CONFIDENT', {smile: 0.5, tilt: -5, raise: 0.2}], ['jason', 'EMBARRASSED', {smile: -0.25, worry: 0.9, gx: -6, turn: -0.4, cold: 0.5}],
        ['chloe', 'SPAIN?!', {talk: 0.9, open: 1.4, raise: 1}], ['chloe', 'DEADPAN', {smile: -0.15, open: 0.5, gx: -7, turn: -0.5}], ['chloe', 'FRUSTRATED', {smile: -0.7, angry: 0.9, turn: 0.3}],
      ] as const).map(([who, l, f], i) => (
        <g key={i}><rect x={50 + i * 306} y={920} width={290} height={320} rx={24} fill={C.slate} /><g transform={`translate(${195 + i * 306} 1080)`}><Head who={who} {...f} /></g><T x={195 + i * 306} y={1224} s={22}>{l}</T></g>
      ))}
      <rect x={50} y={1280} width={1820} height={560} rx={28} fill="#F6E7CC" />
      <Suitcase x={260} y={1780} scale={0.9} /><Suitcase x={620} y={1780} scale={0.7} handle={1} swing={14} />
      <SuitcaseOpen x={1180} y={1560} scale={0.9} /><SuitcaseOpen x={1620} y={1560} scale={0.9} close={0.75} />
      <T x={260} y={1826} c={C.navy}>CLOSED</T><T x={620} y={1826} c={C.navy}>HANDLE UP</T><T x={1100} y={1826} c={C.navy}>OPEN, FROM ABOVE</T><T x={1620} y={1826} c={C.navy}>CLOSING</T>
    </svg>
  </AbsoluteFill>
);
