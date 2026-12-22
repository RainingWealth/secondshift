import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../config/theme';
import {T2} from '../config/cues';
import {Camera, Layer} from '../components/Camera';
import {Reveal} from '../components/Text';
import {blink, Person} from '../components/characters/Couple';
import {BedroomTop, LivingRoom, WindowLight} from '../components/environment/Home';
import {CheckinHall} from '../components/environment/CheckinHall';
import {Conveyor} from '../components/environment/Conveyor';
import {PackedLid, PackedTray} from '../components/props/Clothes';
import {Suitcase, SuitcaseOpen} from '../components/props/Suitcase';
import {clamp01, easeInOut, easeOut, mix, prog} from '../lib/anim';
import {useClock} from '../lib/scene';
import {Svg} from './S1';

const CASE_S = 1.35, CASE_Y = 800;

/** Chloe's arm seen from above, reaching in from the bottom; origin = palm */
const TopHand: React.FC<{flip?: boolean}> = ({flip}) => (
  <g transform={flip ? 'scale(-1 1)' : undefined}>
    <path d="M 6 70 C -20 240 -70 440 -130 1150" stroke="#3A1E0C" strokeWidth={130} opacity={0.18} fill="none" strokeLinecap="round" />
    <path d="M -10 30 C -40 220 -90 420 -160 1150" stroke={C.cardiLo} strokeWidth={132} fill="none" strokeLinecap="round" />
    <path d="M -14 34 C -44 220 -94 420 -164 1150" stroke={C.cardi} strokeWidth={112} fill="none" strokeLinecap="round" />
    <path d="M -38 46 Q 4 74 46 52" stroke={C.cardiLo} strokeWidth={20} fill="none" strokeLinecap="round" />
    <g fill={C.skinC} stroke={C.skinCS} strokeWidth={4}>
      {[[-34, -42, -14], [-10, -60, -3], [16, -58, 8], [39, -40, 18]].map(([x, y, r], i) => <rect key={i} x={x - 12} y={y - 40} width={24} height={82} rx={12} transform={`rotate(${r} ${x} ${y})`} />)}
      <rect x={38} y={-4} width={27} height={66} rx={13.5} transform="rotate(46 50 20)" />
      <path d="M -46 -30 Q 0 -52 48 -24 Q 58 24 34 56 Q -4 68 -36 48 Q -52 14 -46 -30 Z" stroke="none" />
    </g>
  </g>
);

const TopDown: React.FC<{t: number; g: number}> = ({t, g}) => {
  const closing = t >= T2.close;
  // pull back out of the yellow shell that ended S1 (scale 6.72, centred at 540,1014)
  const p = prog(t, 0, T2.opened + 2, easeInOut);
  let close = 1 - prog(t, 3, T2.opened, easeInOut);
  let x = mix(540, 540 + 150 * CASE_S, prog(t, 3, T2.opened, easeInOut));
  let y = mix(1014, CASE_Y, p);
  const s = Math.exp(mix(Math.log(6.72), Math.log(CASE_S), p));
  if (closing) {
    close = prog(t, T2.close, T2.shut - T2.close, easeInOut);
    x = mix(540 + 150 * CASE_S, 540, close);
  }
  const press = closing ? Math.sin(clamp01((t - T2.shut + 2) / 6) * Math.PI) : 0;
  const reach = prog(t, T2.close + 3, 12, easeOut);
  const pack = {jacketA: prog(t, T2.jacketA - 4, 18, (v) => v), jacketB: prog(t, T2.jacketB - 4, 18, (v) => v), gloves: prog(t, T2.gloves - 3, 10, (v) => v), scarf: prog(t, T2.scarf - 3, 10, (v) => v), thermals: prog(t, T2.thermals - 3, 10, (v) => v)};
  const all = closing ? {} : pack;
  const bg = 1 + 0.35 * (1 - p) + (t > T2.jacketA ? 0.03 * prog(t, T2.jacketA, 70, (v) => v) : 0);
  return (
    <AbsoluteFill style={{background: C.wood}}>
      <Svg>
        <g transform={`translate(540 ${CASE_Y}) scale(${bg}) translate(-540 ${-CASE_Y})`}><BedroomTop g={g} /></g>
        <g opacity={p * 0.6}><WindowLight g={g} /></g>
        <g transform={`translate(${x} ${y}) scale(1 ${1 - press * 0.012}) translate(${-x} ${-y})`}>
          <SuitcaseOpen x={x} y={y} scale={s} close={close} lidChildren={<PackedLid {...all} />}><PackedTray {...all} /></SuitcaseOpen>
        </g>
        {closing && reach > 0 ? (
          <g>
            <g transform={`translate(${mix(380, 448, reach)} ${mix(1600, 920, reach) + press * 16}) scale(${1.05 - press * 0.05}) rotate(8)`}><TopHand /></g>
            <g transform={`translate(${mix(700, 636, reach)} ${mix(1640, 958, reach) + press * 16}) scale(${1.05 - press * 0.05}) rotate(-8)`}><TopHand flip /></g>
          </g>
        ) : null}
      </Svg>
      {!closing && t >= T2.title ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 560, background: 'linear-gradient(rgba(38,18,8,0.82) 0%, rgba(38,18,8,0.66) 62%, rgba(38,18,8,0) 100%)', opacity: prog(t, T2.title - 2, 10)}}>
          <Reveal text="THE PERFECT" t={t} start={T2.title} size={92} weight={900} style={{position: 'absolute', left: 60, right: 60, top: 236}} />
          <Reveal text="WINTER HOLIDAY" t={t} start={T2.title + 5} size={92} weight={900} color={C.white} style={{position: 'absolute', left: 40, right: 40, top: 338}} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Tablet: React.FC<{g: number}> = ({g}) => (
  <g>
    <rect x={-132} y={-96} width={264} height={192} rx={20} fill="#1A2230" />
    <clipPath id="s2tab"><rect x={-118} y={-83} width={236} height={166} rx={8} /></clipPath>
    <g clipPath="url(#s2tab)">
      <rect x={-118} y={-83} width={236} height={166} fill="#8FCBEA" />
      <circle cx={66} cy={-48} r={20} fill="#FFF4C8" />
      <path d="M -130 60 L -62 -30 L -34 4 L 14 -58 L 74 22 L 98 -4 L 140 52 V 90 H -130 Z" fill="#5E7FA3" />
      <path d="M -62 -30 L -82 -4 L -68 -8 L -56 4 L -46 -10 Z M 14 -58 L -10 -28 L 4 -33 L 16 -18 L 28 -34 L 39 -25 Z M 98 -4 L 84 12 L 96 10 L 106 18 L 112 10 Z" fill="#F7FBFE" />
      <path d="M -130 46 Q -30 22 40 48 T 140 40 V 90 H -130 Z" fill="#EAF2F9" />
      {[-70, -46, 70].map((x) => <path key={x} d={`M ${x - 14} 58 L ${x} 24 L ${x + 14} 58 Z`} fill="#35556B" />)}
      {Array.from({length: 9}, (_, i) => <circle key={i} cx={-110 + ((i * 53) % 220)} cy={-80 + ((g * 1.6 + i * 37) % 160)} r={2.6} fill="#fff" />)}
    </g>
  </g>
);

const Living: React.FC<{t: number; g: number}> = ({t, g}) => {
  const p = prog(t, T2.jason, T2.close - T2.jason, (v) => v);
  const jx = 372, cx = 768, fy = 1680, js = 1.3, cs = 1.3 * 0.94;
  const bob = Math.sin(g * 0.11) * 2;
  const tx = jx + 6, ty = fy - 590 * js + bob;
  const rig = (px: number, x: number, s: number) => (px - x) / s;
  return (
    <AbsoluteFill style={{background: '#C7A183'}}>
      <Camera cx={540} cy={880} z={1.02 + 0.05 * p}>
        <LivingRoom g={g} />
        <Layer depth={1}><Svg>
          <Person who="jason" x={jx} y={fy} scale={js} smile={1} turn={mix(0.05, 0.3, prog(t, T2.jason + 12, 10, easeInOut))} tilt={3} gx={mix(0, 5, prog(t, T2.jason + 12, 8))} gy={mix(6, 1, prog(t, T2.jason + 12, 8))} raise={0.5} open={blink(g)} breathe={bob}
            handL={[rig(tx - 150, jx, js), rig(ty + 56, fy, js)]} handR={[rig(tx + 150, jx, js), rig(ty + 56, fy, js)]} bendL={1} bendR={-1} />
          <ellipse cx={jx} cy={ty - 190} rx={220} ry={170} fill="#9FD6F5" opacity={0.14} />
          <g transform={`translate(${tx} ${ty}) rotate(-3)`}><g transform="scale(1.32)"><Tablet g={g} /></g><ellipse cx={-166} cy={56} rx={28} ry={15} fill={C.skinJ} transform="rotate(14 -166 56)" /><ellipse cx={166} cy={56} rx={28} ry={15} fill={C.skinJ} transform="rotate(-14 166 56)" /></g>
          <Person who="chloe" x={cx} y={fy + 16} scale={1.3} smile={0.3} turn={-0.28} gx={-2} gy={6} open={blink(g, 2) * 0.95} breathe={-bob} handL={[-106, -522]} handR={[28, -536]} bendL={1} bendR={-1} />
          <g transform={`translate(${cx - 106 * cs - 4} ${fy + 16 - 544 * cs}) rotate(-6)`}>
            <rect x={-10} y={-72} width={150} height={190} rx={12} fill="#8C5F3C" /><rect x={0} y={-58} width={130} height={166} rx={6} fill="#FFFDF6" /><rect x={38} y={-82} width={54} height={24} rx={8} fill="#8E9BB0" />
            {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={16} y={-34 + i * 28} width={15} height={15} rx={3} fill="none" stroke="#5B6470" strokeWidth={3} />{t > T2.jason + 4 + i * 6 ? <circle cx={23.5} cy={-26.5 + i * 28} r={5} fill={C.cyanDeep} /> : null}<rect x={44} y={-31 + i * 28} width={70 - (i % 3) * 14} height={8} rx={4} fill="#B7C1D1" /></g>)}
            <ellipse cx={6} cy={40} rx={22} ry={13} fill={C.skinC} transform="rotate(20 6 40)" />
          </g>
          <g transform={`translate(${cx + 28 * cs} ${fy + 16 - 554 * cs}) rotate(${34 + Math.sin(g * 0.5) * 3})`}><rect x={-6} y={-52} width={12} height={84} rx={5} fill={C.cyanDeep} /><path d="M -6 30 L 0 48 L 6 30 Z" fill="#2A1C1A" /><ellipse cx={4} cy={0} rx={18} ry={12} fill={C.skinC} /></g>
        </Svg></Layer>
      </Camera>
    </AbsoluteFill>
  );
};

const Checkin: React.FC<{t: number; g: number}> = ({t, g}) => {
  const go = prog(t, T2.checkin + 6, 38, (v) => v * v * (2 - v));
  const caseX = 540 + 830 * go;
  const y = CASE_Y + 236 * CASE_S;
  const wave = Math.sin(g * 0.42) * 46;
  const up = prog(t, T2.checkin + 6, 12);
  const look = (x: number) => Math.max(-0.5, Math.min(0.5, (caseX - x) / 600));
  return (
    <AbsoluteFill style={{background: '#D9CFBF'}}>
      <Camera cx={540} cy={960} z={1 + 0.035 * prog(t, T2.checkin, 54, easeInOut)}>
        <CheckinHall g={g} />
        <Layer depth={1}><Svg>
          <Person who="jason" x={292} y={1442} scale={0.94} smile={0.95} turn={look(292)} gx={look(292) * 11} gy={2} open={blink(g)} raise={0.3}
            handL={[mix(-120, -268 + wave * 0.7, up), mix(-424, -850, up)]} handR={[118, -450]} bendL={t > T2.checkin + 9 ? -1 : 1} />
          <Person who="chloe" x={806} y={1446} scale={0.95} smile={0.7} turn={look(806)} gx={look(806) * 11} gy={2} open={blink(g, 2)}
            handR={[mix(102, 242 - wave * 0.6, up), mix(-424, -845, up)]} handL={[-96, -450]} bendR={t > T2.checkin + 9 ? 1 : -1} />
          <Conveyor top={y + 8} shift={830 * go} tone="singapore" x={-200} w={1500} h={320} />
          <Suitcase x={caseX} y={y} scale={CASE_S} swing={go > 0 ? Math.sin(g * 0.3) * 8 : 0} />
        </Svg></Layer>
      </Camera>
    </AbsoluteFill>
  );
};

export const Scene2: React.FC = () => {
  const {t, g} = useClock();
  if (t >= T2.checkin) return <Checkin t={t} g={g} />;
  if (t >= T2.jason && t < T2.close) return <Living t={t} g={g} />;
  return <TopDown t={t} g={g} />;
};
