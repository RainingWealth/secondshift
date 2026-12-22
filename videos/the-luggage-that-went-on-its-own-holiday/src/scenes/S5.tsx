import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../config/theme';
import {T5} from '../config/cues';
import {Camera, Layer} from '../components/Camera';
import {blink, Person, shiver, talk} from '../components/characters/Couple';
import {SpainHall} from '../components/environment/Spain';
import {SnowFront, SwissOutside} from '../components/environment/Swiss';
import {Facade, TerminalInside} from '../components/environment/Terminal';
import {Breath} from '../components/environment/Weather';
import {PackedLid, PackedTray} from '../components/props/Clothes';
import {Suitcase, SuitcaseOpen} from '../components/props/Suitcase';
import {clamp01, easeInOut, easeOut, keys, mix, prog, rand} from '../lib/anim';
import {useClock} from '../lib/scene';
import {Svg} from './S1';

/** Scene-local beats derived from the word cues */
const GUST = 20;

const StepOut: React.FC<{t: number; g: number}> = ({t, g}) => {
  const p = prog(t, 0, 32, (v) => v * (2 - v));
  const walking = t < 31;
  const wrap = prog(t, GUST + 4, 12, easeInOut);
  const gust = keys(t, [[GUST - 4, 0], [GUST + 4, 1], [GUST + 22, 0.55]]);
  const cx = mix(215, 440, p) + shiver(g, 2.5 * wrap, 2), jx = mix(330, 738, p) + shiver(g, 2 * wrap);
  const y = mix(1225, 1665, p), s = mix(0.56, 1.0, p);
  return (
    <AbsoluteFill>
      <Camera cx={540} cy={960} z={1.02 + 0.04 * prog(t, 0, T5.inside, (v) => v)}>
        <SwissOutside g={g} terminal="left" />
        <Layer depth={0.8}><Svg><Facade left={-300} right={505} doorX={255} open={keys(t, [[0, 1], [24, 1], [38, 0.15]])} /></Svg></Layer>
        <Layer depth={1}><Svg>
          <ellipse cx={cx} cy={y - 4} rx={130 * s} ry={20 * s} fill="#4F6785" opacity={0.4} /><ellipse cx={jx} cy={y - 6} rx={140 * s} ry={20 * s} fill="#4F6785" opacity={0.4} />
          <Person who="chloe" x={cx} y={y} scale={s} walk={walking ? t * 0.34 : undefined} turn={0.25 * (1 - gust)} open={blink(g, 2) * mix(1, 0.45, gust)} smile={mix(0.35, -0.5, gust)} worry={gust * 0.6} cold={gust} hunch={wrap}
            tilt={-6 * gust} handL={[mix(-102, 52, wrap), mix(-430, -652, wrap)]} handR={[mix(102, -54, wrap), mix(-430, -610, wrap)]} bendL={1} bendR={-1} />
          <Person who="jason" x={jx} y={y - 6} scale={s} walk={walking ? t * 0.34 + 1.6 : undefined} smile={mix(0.8, -0.2, gust)} raise={0.4 * (1 - gust) + 0.5 * gust} open={blink(g) * mix(1, 0.5, gust)} cold={gust} hunch={wrap}
            handL={[mix(-120, -70, wrap), mix(-430, -500, wrap)]} handR={[mix(120, 70, wrap), mix(-430, -500, wrap)]} />
        </Svg></Layer>
      </Camera>
      <SnowFront g={g} amount={1 + gust} />
      <Svg>
        {gust > 0.01 ? Array.from({length: 26}, (_, i) => { const x = 1300 - ((t * (52 + rand(i) * 30) + rand(i + 3) * 1600) % 1600); const yy = 300 + rand(i + 9) * 1300; return <path key={i} d={`M ${x} ${yy} l ${70 + rand(i) * 80} ${-10}`} stroke="#fff" strokeWidth={3 + rand(i + 1) * 5} strokeLinecap="round" opacity={0.6 * gust * (t < GUST + 20 ? 1 : 0.4)} />; }) : null}
      </Svg>
    </AbsoluteFill>
  );
};

/** terracotta tiles in warm Spanish light: where the clothes actually are */
const Tiles: React.FC = () => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2500} fill="#D98F57" />
    {Array.from({length: 11}, (_, r) => Array.from({length: 8}, (_, c) => <rect key={`${r}${c}`} x={-260 + c * 220 + (r % 2) * 110} y={-200 + r * 220} width={210} height={210} rx={10} fill={['#DE9860', '#D68A52', '#E3A06A'][(r * 3 + c) % 3]} />))}
  </g>
);

const Packed: React.FC<{t: number; g: number}> = ({t, g}) => {
  const d = t - T5.inside;
  const glow = (a: number, b: number) => keys(t, [[a - 2, 0], [a + 6, 1], [b - 4, 1], [b + 4, 0]]);
  const hi = {jackets: glow(T5.inside + 2, T5.gloves), gloves: glow(T5.gloves, T5.thermals), thermals: glow(T5.thermals, T5.neat)};
  const push = prog(t, T5.neat, T5.cold - T5.neat, easeInOut);
  const warm = prog(t, T5.neat - 4, 22, easeInOut);
  const z = 1.02 + 0.03 * prog(d, 0, T5.neat - T5.inside, (v) => v) + 0.1 * push;
  return (
    <AbsoluteFill style={{background: '#D98F57'}}>
      <Camera cx={540} cy={mix(900, 820, push)} z={z}><Layer depth={1}><Svg>
        <Tiles />
        {/* arched window light */}
        <path d="M 120 1700 V 620 A 420 420 0 0 1 960 620 V 1700 Z" fill="#FFE6A8" opacity={0.24} transform="rotate(16 540 900) translate(60 -140)" />
        <SuitcaseOpen x={756} y={770} scale={1.48} lidChildren={<PackedLid hi={hi} />}><PackedTray hi={hi} /></SuitcaseOpen>
        {/* holiday neighbours */}
        <g transform="translate(170 1140) rotate(-24)" opacity={0.95}><path d="M -110 0 q 60 -54 100 -6 q 10 10 20 0 q 40 -48 100 6 q -16 46 -58 40 q -34 -6 -42 -34 h -20 q -8 28 -42 34 q -42 6 -58 -40 Z" fill="#233042" /><ellipse cx={-58} cy={6} rx={32} ry={22} fill="#4F7E99" /><ellipse cx={62} cy={6} rx={32} ry={22} fill="#4F7E99" /></g>
        <g transform="translate(930 390)"><circle cx={18} cy={24} r={92} fill="#6E3218" opacity={0.22} /><circle r={88} fill="#F7E3A8" /><circle r={74} fill="#FFC845" />{Array.from({length: 8}, (_, i) => <path key={i} d="M 0 0 L 66 -14 L 66 14 Z" fill="#FFD76E" stroke="#FFF3DC" strokeWidth={5} transform={`rotate(${i * 45})`} />)}</g>
        {/* palm shadow */}
        <g transform={`translate(1030 180) rotate(${Math.sin(g * 0.05) * 3})`} fill="#7A3A1C" opacity={0.2}>{[95, 125, 155, 185].map((a) => <path key={a} d="M 0 0 Q 260 -110 620 40 Q 280 -10 0 30 Z" transform={`rotate(${a})`} />)}</g>
        {[[232, 470, 0], [842, 1090, 11], [520, 420, 23]].map(([x, y, o], i) => { const k = Math.max(0, Math.sin((g + o * 2) * 0.14)) * warm; return <path key={i} transform={`translate(${x} ${y}) scale(${k * 1.5})`} d="M 0 -26 Q 3 -3 26 0 Q 3 3 0 26 Q -3 3 -26 0 Q -3 -3 0 -26 Z" fill="#FFFBE6" />; })}
      </Svg></Layer></Camera>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 75% 15%, rgba(255,226,140,0.75), rgba(255,170,70,0.18) 55%, rgba(120,50,10,0.15))', mixBlendMode: 'soft-light', opacity: 0.35 + 0.65 * warm}} />
    </AbsoluteFill>
  );
};

const Shivering: React.FC<{t: number; g: number}> = ({t, g}) => {
  const d = t - T5.cold;
  const look = prog(d, 36, 14, easeInOut);
  const tug = prog(d, 12, 10, easeInOut);
  const yank = tug * (0.5 - 0.5 * Math.cos(Math.max(0, d - 22) * 0.22));
  const s = 1.26, jx = 738 + shiver(g, 3.6), cx = 330 + shiver(g, 3.6, 2), y = 1890;
  const hy = mix(-640, -580, yank), hx = 60;
  const neck = (side: number) => [jx + side * 17 * s, y - 748 * s];
  return (
    <AbsoluteFill>
      <Camera cx={540} cy={940} z={1.02 + 0.06 * prog(d, 0, 80, (v) => v)}>
        <SwissOutside g={g} terminal="none" />
        <Layer depth={1}><Svg>
          <Person who="chloe" x={cx} y={y} scale={s} turn={0.65 * look} gx={6 * look} open={blink(g, 2) * 0.68} smile={-0.4} worry={0.4 * (1 - look)} angry={0.3 * look} cold={1} hunch={1}
            handL={[52, -652]} handR={[-54, -610]} bendL={1} bendR={-1} />
          <Person who="jason" x={jx} y={y - 8} scale={s} turn={-0.6 * look} gx={-6 * look} gy={mix(5, 0, look)} open={blink(g) * 0.75} smile={mix(-0.25, 0.15, look)} worry={0.7} cold={1} hunch={mix(0.6, 1, yank)}
            handL={[-hx, hy]} handR={[hx, hy]} bendL={1} bendR={-1} />
          {[-1, 1].map((m) => { const [nx, ny] = neck(m); const x2 = jx + m * hx * s, y2 = y - 8 + hy * s; return <g key={m}><path d={`M ${nx} ${ny} Q ${nx + m * 6} ${(ny + y2) / 2} ${x2} ${y2 - 16} L ${x2 + m * 3} ${y2 + 56}`} stroke="#DCE5F2" strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={x2} cy={y2 + 2} r={19} fill={C.skinJ} /></g>; })}
          <Breath g={g} x={cx + 40} y={756} dir={1} /><Breath g={g} x={jx - 40} y={726} dir={-1} seed={20} />
        </Svg></Layer>
      </Camera>
      <SnowFront g={g} />
    </AbsoluteFill>
  );
};

const Basking: React.FC<{t: number; g: number}> = ({t, g}) => {
  const d = t - T5.spain;
  const sway = Math.sin(g * 0.06) * 4 + d * 0.18;
  return (
    <AbsoluteFill>
      <Camera cx={540} cy={950} z={1.22 + 0.05 * prog(d, 0, 31, (v) => v)}>
        <SpainHall g={g} />
        <Layer depth={1}><Svg>
          <ellipse cx={540} cy={1200} rx={300} ry={56} fill="#FFF0B8" opacity={0.45} />
          <Suitcase x={540} y={1190} scale={1.22} />
          <g style={{mixBlendMode: 'multiply'}} opacity={0.3} transform={`translate(${830 - d * 2.4} 420) rotate(${sway})`} fill="#9A6A3A">
            {[92, 118, 146, 172, 200].map((a, i) => <path key={a} d="M 0 0 Q 260 -120 610 60 Q 280 -10 0 34 Z" transform={`rotate(${a + Math.sin(g * 0.08 + i) * 2})`} />)}
          </g>
        </Svg></Layer>
      </Camera>
    </AbsoluteFill>
  );
};

const Hurry: React.FC<{t: number; g: number}> = ({t, g}) => {
  const d = t - T5.doors;
  const p = prog(d, 0, 16, (v) => v);
  const open = prog(d, 1, 8, easeInOut);
  return (
    <AbsoluteFill>
      <Camera cx={560} cy={930} z={1.04 + 0.08 * p}>
        <SwissOutside g={g} terminal="none" />
        <Layer depth={1}><Svg>
          <Facade left={360} right={1400} doorX={760} open={open} y={1330} scale={1.12} />
          <path d="M -500 1340 H 1600 V 2400 H -500 Z" fill="#D9E6F1" />
          <Person who="jason" x={mix(400, 760, p)} y={mix(1600, 1420, p)} scale={mix(0.92, 0.76, p)} walk={d * 0.62} turn={0.7} gx={5} lean={7} hunch={1} cold={1} smile={0.3} />
          <Person who="chloe" x={mix(160, 560, p)} y={mix(1660, 1450, p)} scale={mix(0.95, 0.78, p)} walk={d * 0.66 + 2} turn={0.7} gx={5} lean={8} hunch={1} cold={1} smile={-0.2} open={0.7} handL={[50, -640]} handR={[-40, -608]} />
          <ellipse cx={760} cy={1330} rx={300} ry={90} fill="#FFD58A" opacity={0.22 * open} />
        </Svg></Layer>
      </Camera>
      <SnowFront g={g} />
    </AbsoluteFill>
  );
};

const Inside: React.FC<{t: number; g: number}> = ({t, g}) => {
  const d = t - T5.indoor;
  const hope = prog(d, 6, 12, easeOut);
  const tk = talk('s5c', g);
  const turnC = prog(t, T5.look, 16, easeInOut);
  const melt = 1 - prog(d, 0, 60, (v) => v);
  const s = 1.32, y = 1935;
  return (
    <AbsoluteFill>
      <Camera cx={mix(540, 520, turnC)} cy={mix(930, 860, prog(t, T5.indoor, 69, (v) => v))} z={1.02 + 0.1 * prog(t, T5.indoor, 69, (v) => v)}>
        <TerminalInside g={g} />
        <Layer depth={1}><Svg>
          <Person who="chloe" x={334} y={y} scale={s} turn={mix(-0.08, 0.8, turnC)} gx={mix(0, 7, turnC)} gy={mix(3, 0, turnC)} open={blink(g, 2) * mix(0.66, 0.44, turnC)} smile={-0.3} worry={mix(0.35, 0, turnC)} cold={0.6}
            handL={[-90, -430]} handR={[90, -430]} hunch={0.25} breathe={Math.sin(g * 0.08) * 3} />
          <Person who="jason" x={748} y={y - 8} scale={s} turn={-0.45 * hope} gx={-5 * hope} raise={0.7 * hope} worry={0.3} smile={mix(-0.05, 0.6, hope)} talk={tk} tilt={-5 * hope} open={blink(g)} cold={0.6}
            handL={[-118, -432]} handR={[mix(120, 130, hope), mix(-430, -446, hope)]} breathe={Math.sin(g * 0.1 + 2) * 2} />
          {/* snow turning to water */}
          {[[334, y - 1052 * s * 0.94, 40], [310, y - 752 * s * 0.94, 24], [748, y - 1062 * s, 44], [800, y - 750 * s, 30], [690, y - 752 * s, 26]].map(([x, yy, w], i) => (
            <g key={i}><ellipse cx={x} cy={yy - 8} rx={w * melt + 1} ry={11 * melt + 0.5} fill="#F4FAFF" opacity={melt} />
              {[0, 1].map((k) => { const ph = ((g + i * 9 + k * 17) % 34) / 34; return <path key={k} transform={`translate(${x + (k ? 18 : -16)} ${yy + ph * 90})`} d="M 0 -10 Q 7 2 0 7 Q -7 2 0 -10 Z" fill="#CBE9FF" opacity={(1 - ph) * 0.95} />; })}</g>
          ))}
        </Svg></Layer>
      </Camera>
    </AbsoluteFill>
  );
};

export const Scene5: React.FC = () => {
  const {t, g} = useClock();
  const Shot = t >= T5.indoor ? Inside : t >= T5.doors ? Hurry : t >= T5.spain ? Basking : t >= T5.cold ? Shivering : t >= T5.inside ? Packed : StepOut;
  return <AbsoluteFill style={{background: C.navy}}><Shot t={t} g={g} /></AbsoluteFill>;
};
