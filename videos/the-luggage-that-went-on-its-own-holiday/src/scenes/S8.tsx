import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../config/theme';
import {T8} from '../config/cues';
import {Camera, Layer} from '../components/Camera';
import {blink, Person} from '../components/characters/Couple';
import {Conveyor} from '../components/environment/Conveyor';
import {SpainHall} from '../components/environment/Spain';
import {SnowFront} from '../components/environment/Swiss';
import {Village} from '../components/environment/Village';
import {Breath} from '../components/environment/Weather';
import {Suitcase} from '../components/props/Suitcase';
import {Reveal} from '../components/Text';
import {clamp01, easeInOut, easeOut, keys, prog, tween} from '../lib/anim';
import {useClock} from '../lib/scene';
import {Svg} from './S1';

const lin = (v: number) => v;
const Arrive: React.FC<{t: number; g: number}> = ({t, g}) => {
  const walking = t < 44, x = tween(t, 0, 48, -330, 0, (v) => 1 - (1 - v) * (1 - v)), up = prog(t, 46, 16, easeInOut), ph = walking ? t * 0.3 : undefined;
  return (
    <Camera cx={540} cy={960 - 26 * up} z={1.1 - 0.06 * prog(t, 0, T8.spain, lin)}>
      <Village g={g} />
      <Layer><Svg>
        <g transform={`translate(${x} ${walking ? -Math.abs(Math.sin(t * 0.3)) * 8 : 0})`}>
          <ellipse cx={400} cy={1622} rx={130} ry={16} fill="#8FA9C4" opacity={0.5} /><ellipse cx={672} cy={1618} rx={140} ry={16} fill="#8FA9C4" opacity={0.5} />
          <Person who="chloe" outfit="winter" x={400} y={1610} scale={0.9} walk={ph} turn={walking ? 0.5 : 0.15} gx={walking ? 5 : 2} gy={-6 * up} raise={up * 0.8} open={blink(g, 2) * (1 + 0.12 * up)} smile={0.3 + 0.65 * up} cold={0.2} />
          <Person who="jason" outfit="winter" x={672} y={1606} scale={0.9} walk={ph === undefined ? undefined : ph + 0.8} turn={walking ? 0.45 : -0.1} gx={walking ? 5 : -1} gy={-6 * up} raise={up * 0.7} open={blink(g)} smile={0.5 + 0.5 * up} cold={0.2}
            handR={[up * 175 + 110 + 190 * Math.sin(Math.PI * up), -424 - up * 440 + up * Math.sin(t * 0.55) * 14]} bendR={up > 0.5 ? 1 : -1} />
        </g>
      </Svg></Layer>
    </Camera>
  );
};
const Waiting: React.FC<{t: number; g: number}> = ({t, g}) => {
  const d = t - T8.spain;
  return (
    <>
      <Camera cx={540} cy={990} z={1.04 + 0.12 * prog(d, 0, T8.couple - T8.spain, lin)}>
        <SpainHall g={g} />
        <Layer><Svg><Conveyor top={1204} shift={40} tone="spain" x={-400} w={1900} h={900} /><Suitcase x={540} y={1198} scale={1.0} swing={Math.sin(g * 0.07) * 3} shadowOpacity={0.36} /></Svg></Layer>
      </Camera>
      <AbsoluteFill style={{background: 'linear-gradient(200deg, rgba(255,150,60,0.34), rgba(255,190,90,0.1) 55%, rgba(120,40,30,0.28))'}} />
    </>
  );
};
const Together: React.FC<{t: number; g: number; end: number}> = ({t, g, end}) => {
  const d = t - T8.couple, look = prog(d, 3, 10, easeInOut), shrug = keys(d, [[10, 0], [17, 1], [27, 0.75], [44, 0]]);
  return (
    <Camera cx={540} cy={930} z={1.12 + 0.05 * prog(d, 0, 200, lin) + 0.0 * end}>
      <Village g={g} />
      <Layer><Svg>
        <Person who="chloe" outfit="winter" x={372} y={1790} scale={1.16} turn={0.6 * look} gx={6 * look} open={blink(g, 2) * (1 - 0.3 * look)} raise={0.35 * look} smile={0.35 + 0.15 * look} tilt={-4 * look} cold={0.2} breathe={Math.sin(g * 0.1) * 2} />
        <Person who="jason" outfit="winter" x={712} y={1784} scale={1.14} turn={-0.5 * look} gx={-5 * look} open={blink(g)} raise={0.3 + 0.5 * shrug} worry={0.3 * shrug} smile={0.6} tilt={4 * shrug} hunch={shrug} cold={0.2} breathe={Math.sin(g * 0.1 + 2) * 2}
          handL={[-118 - 46 * shrug, -424 - 190 * shrug]} handR={[118 + 46 * shrug, -424 - 190 * shrug]} />
        <Breath g={g} x={420} y={880} dir={-1} seed={12} every={60} />
      </Svg></Layer>
    </Camera>
  );
};
const Card: React.FC<{t: number}> = ({t}) => {
  const c = T8.card, roll = prog(t, c + 6, 48, easeOut), x = -260 + 800 * roll, b = prog(t, T8.cta, 14, easeOut);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(11,20,36,0.95), rgba(14,30,50,0.9) 60%, rgba(16,36,58,0.74))', opacity: prog(t, c, 10, easeInOut)}} />
      <Reveal text="YOU BOOKED YOUR HOLIDAY." t={t} start={c + 2} size={62} weight={800} stagger={2} color={C.amberSoft} style={{position: 'absolute', left: 50, right: 50, top: 244}} />
      <Reveal text="HAVE YOU ARRANGED" t={t} start={c + 10} size={86} weight={900} stagger={2} style={{position: 'absolute', left: 30, right: 30, top: 338}} />
      <Reveal text="YOUR TRAVEL INSURANCE?" t={t} start={c + 14} size={76} weight={900} stagger={2} style={{position: 'absolute', left: 30, right: 30, top: 434}} />
      <div style={{position: 'absolute', left: 110, right: 110, top: 566, opacity: clamp01(b * 2), transform: `translateY(${(1 - b) * 30}px)`, background: C.navy, border: `5px solid ${C.cyan}`, borderRadius: 40, padding: '20px 20px 26px', textAlign: 'center', fontFamily: FONT.display, boxShadow: `0 0 ${40 + 14 * Math.sin(t * 0.09)}px rgba(33,198,215,0.45)`}}>
        <div style={{fontSize: 58, fontWeight: 800, color: C.white, lineHeight: 1.1}}>Message Rain:</div>
        <div style={{fontSize: 148, fontWeight: 900, color: C.amber, lineHeight: 1, letterSpacing: '0.01em'}}>TRAVEL</div>
      </div>
      <div style={{position: 'absolute', left: 110, right: 110, top: 846, textAlign: 'center', fontFamily: FONT.text, fontWeight: 600, fontSize: 37, lineHeight: 1.25, color: C.white, opacity: prog(t, T8.cta + 8, 12)}}>Review your travel insurance options<br />before departure.</div>
      <Svg><Suitcase x={x} y={1424} scale={0.72} handle={1} roll={x * 3.6} rotate={(1 - roll) * 7} swing={(1 - roll) * -16 + Math.sin(t * 0.12) * 2} shadowOpacity={0.5} /></Svg>
    </AbsoluteFill>
  );
};
export const Scene8: React.FC = () => {
  const {t, g, dur} = useClock();
  const spain = t >= T8.spain && t < T8.couple;
  return (
    <AbsoluteFill style={{background: C.navy}}>
      {t < T8.spain ? <Arrive t={t} g={g} /> : spain ? <Waiting t={t} g={g} /> : <Together t={t} g={g} end={dur} />}
      {spain ? null : <SnowFront g={g * 0.5} amount={0.6} opacity={0.7} />}
      {t >= T8.card ? <Card t={t} /> : null}
    </AbsoluteFill>
  );
};
