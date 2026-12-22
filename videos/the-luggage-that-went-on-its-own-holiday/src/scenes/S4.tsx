import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../config/theme';
import {T4} from '../config/cues';
import {Camera, Layer} from '../components/Camera';
import {blink, Person, shiver} from '../components/characters/Couple';
import {Look, Traveller} from '../components/characters/Extras';
import {BaggageHall} from '../components/environment/BaggageHall';
import {Conveyor} from '../components/environment/Conveyor';
import {EuropeMap} from '../components/environment/EuropeMap';
import {SpainHall} from '../components/environment/Spain';
import {SnowFront, SwissOutside} from '../components/environment/Swiss';
import {Breath} from '../components/environment/Weather';
import {Suitcase, Tag} from '../components/props/Suitcase';
import {clamp01, easeInOut, easeOut, keys, mix, prog} from '../lib/anim';
import {useClock} from '../lib/scene';
import {Svg} from './S1';

const CLERK: Look = {skin: '#C68F68', hair: '#2A1E1A', style: 'bun', top: '#35507A', pants: '#2C3442', glasses: true};
const COOL = {dim: 0.1, dimTo: '#2F4A72'} as const;

const Counter: React.FC<{t: number; g: number}> = ({t, g}) => {
  const typing = t >= T4.type ? Math.sin(g * 1.7) * 7 : 0;
  const show = prog(t, 22, 12, easeInOut); // clerk lifts the tag
  const fly = prog(t, T4.tagUp, T4.map - T4.tagUp, (v) => v * v * v);
  const rise = prog(t, T4.tagUp, T4.map - T4.tagUp - 3, easeInOut);
  const tagScale = mix(1.5, 46, fly);
  const tagX = mix(mix(300, 392, show), 540, rise), tagY = mix(mix(1120, 900, show), 900, rise);
  const flick = 0.92 + 0.08 * Math.sin(g * 0.9);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: 'blur(6px) brightness(0.82)'}}>
        <Camera cx={540} cy={800} z={1.3}><BaggageHall g={g} sign={false} /></Camera>
      </AbsoluteFill>
      <Camera cx={545} cy={925} z={1.17 + 0.07 * prog(t, 0, T4.map, (v) => v)}><Layer depth={1}><Svg>
        <defs><radialGradient id="s4glow"><stop offset="0" stopColor="#9FEFFF" stopOpacity="0.55" /><stop offset="1" stopColor="#9FEFFF" stopOpacity="0" /></radialGradient></defs>
        <Traveller look={CLERK} x={246} y={1575} scale={1.04} turn={0.55} dim={0.05} smile={-0.05} open={blink(g, 5)} handL={[-30, -520 + typing]} handR={[mix(96, 158, show), mix(-520 - typing, -648, show)]} />
        <Person who="chloe" x={636} y={1640} scale={0.96} turn={-0.62} gx={-6} gy={keys(t, [[0, 1], [T4.tagUp - 10, 1], [T4.tagUp, 3]])} open={blink(g, 2) * 0.82} smile={-0.35} angry={0.25} handL={[36, -600]} handR={[-40, -634]} bendL={1} bendR={-1} breathe={Math.sin(g * 0.1) * 2} {...COOL} />
        <Person who="jason" x={830} y={1632} scale={0.95} turn={-0.55} gx={-6} gy={1} open={blink(g)} smile={keys(t, [[0, 0.45], [30, 0.3], [44, -0.1]])} worry={0.5} raise={0.3} handL={[-58, -596]} handR={[46, -590]} bendL={1} bendR={-1} breathe={Math.sin(g * 0.1 + 2) * 2} {...COOL} />
        <ellipse cx={672} cy={780} rx={300} ry={260} fill="url(#s4glow)" opacity={flick * 0.34} />
        {/* counter */}
        <rect x={-100} y={1110} width={1300} height={44} rx={14} fill="#C6D5E3" />
        <rect x={-100} y={1150} width={1300} height={900} fill="#3A4F6B" />
        <rect x={-100} y={1150} width={1300} height={22} fill="#24344A" />
        {[20, 300, 580, 860].map((x) => <rect key={x} x={x} y={1215} width={240} height={560} rx={18} fill="#43597A" />)}
        <rect x={-100} y={1186} width={1300} height={10} fill={C.cyan} opacity={0.65} />
        {/* monitor seen from the side, screen towards the couple */}
        <path d="M 440 1110 L 476 1020 L 506 1020 L 530 1110 Z" fill="#1D2737" />
        <path d="M 412 790 L 496 768 L 520 1040 L 436 1052 Z" fill="#253247" />
        <path d="M 496 768 L 524 776 L 546 1034 L 520 1040 Z" fill="#BFF6FF" opacity={flick} />
        <path d="M 524 776 L 660 660 L 700 1110 L 546 1034 Z" fill="#9FEFFF" opacity={0.045 * flick} />
        <rect x={438} y={878} width={46} height={46} rx={23} fill="#33425B" />
        <rect x={180} y={1090} width={170} height={20} rx={6} fill="#1D2737" />
      </Svg></Layer></Camera>
      {/* the red baggage tag swells into the next shot */}
      {t >= 22 ? (
        <Svg>
          <g transform={`translate(${tagX} ${tagY}) rotate(${mix(-10, 4, show) * (1 - rise)}) scale(${tagScale}) translate(0 ${mix(-60, -92, rise)})`}>
            <g transform="translate(0 0)"><Tag /></g>
          </g>
          <rect width={1080} height={1920} fill={C.tag} opacity={prog(t, T4.map - 7, 6, (v) => v)} />
        </Svg>
      ) : null}
    </AbsoluteFill>
  );
};

const MapShot: React.FC<{t: number; g: number}> = ({t, g}) => {
  const a = prog(t, T4.map + 3, T4.split - T4.map - 3, easeInOut);
  const ch = prog(t, T4.split, 22, easeInOut);
  const es = prog(t, T4.split, T4.landed - T4.split, easeInOut);
  const push = prog(t, T4.map, T4.spain - T4.map, (v) => v);
  return (
    <AbsoluteFill>
      <Camera cx={mix(530, 468, push)} cy={mix(930, 900, push)} z={1.04 + 0.13 * push}><Layer depth={1}><Svg>
        <EuropeMap g={g} a={a} ch={ch} es={es} labelCH={prog(t, T4.split + 16, 12)} labelES={prog(t, T4.landed - 2, 12)} glowCH={prog(t, T4.split + 18, 10)} glowES={prog(t, T4.landed, 10)} />
      </Svg></Layer></Camera>
      <AbsoluteFill style={{background: C.tag, opacity: 1 - prog(t, T4.map, 10, easeInOut)}} />
    </AbsoluteFill>
  );
};

/** the case, having a lovely time */
const Holiday: React.FC<{t: number; g: number}> = ({t, g}) => {
  const d = t - T4.spain;
  const x = 420 + d * 4.2;
  return (
    <AbsoluteFill>
      <Camera cx={mix(490, 570, prog(d, 0, 40, (v) => v))} cy={960} z={1.14}>
        <SpainHall g={g} />
        <Layer depth={1}><Svg>
          <Conveyor top={1204} shift={d * 4.2} tone="spain" x={-400} w={1900} h={170} />
          <Suitcase x={x} y={1198} scale={1.12} swing={Math.sin(g * 0.11) * 11} rotate={Math.sin(g * 0.07) * 0.8} />
          {[[-96, -360, 0], [118, -470, 9], [-130, -130, 17]].map(([dx, dy, o], i) => { const k = Math.max(0, Math.sin((g + o * 3) * 0.16)); return <path key={i} transform={`translate(${x + dx} ${1198 + dy * 1.12}) scale(${k * 1.3})`} d="M 0 -26 Q 3 -3 26 0 Q 3 3 0 26 Q -3 3 -26 0 Q -3 -3 0 -26 Z" fill="#FFFBE6" />; })}
        </Svg></Layer>
      </Camera>
    </AbsoluteFill>
  );
};

/** snow lying on hair and shoulders, in rig units */
const Settled: React.FC<{who: 'jason' | 'chloe'; x: number; y: number; s: number; k: number}> = ({who, x, y, s, k}) => {
  const S = (who === 'jason' ? 1 : 0.94) * s, sw = who === 'jason' ? 96 : 80;
  return (
    <g transform={`translate(${x} ${y}) scale(${S})`} opacity={k}>
      <g transform="translate(0 -925)" fill="#F7FBFF">
        <path d="M -52 -128 Q -36 -158 -6 -150 Q 16 -166 40 -146 Q 64 -142 60 -124 Q 30 -134 6 -130 Q -26 -136 -52 -128 Z" />
        <circle cx={-64} cy={-102} r={6} /><circle cx={70} cy={-90} r={5} />
      </g>
      {[-1, 1].map((m) => <path key={m} transform={`translate(${m * (sw - 30)} -758) rotate(${m * 20})`} d="M -30 6 Q -26 -16 -4 -12 Q 12 -24 30 -6 Q 36 6 24 8 Q 0 -2 -30 6 Z" fill="#F7FBFF" />)}
    </g>
  );
};

const Stranded: React.FC<{t: number; g: number}> = ({t, g}) => {
  const d = t - T4.snow;
  const slam = prog(t, T4.wrong, 7, easeOut);
  const hit = t >= T4.wrong && t < T4.wrong + 8 ? Math.sin((t - T4.wrong) * 2.2) * 9 * (1 - (t - T4.wrong) / 8) : 0;
  const s = 1.2, jx = 724 + shiver(g, 2), cx = 352 + shiver(g, 2.4, 2);
  const k = 0.75 + 0.25 * prog(d, 0, 38);
  return (
    <AbsoluteFill style={{transform: `translateY(${hit}px) scale(1.012)`}}>
      <Camera cx={540} cy={960} z={1.02 + 0.035 * prog(d, 0, 38, (v) => v)}>
        <SwissOutside g={g} terminal="none" />
        <Layer depth={1}><Svg>
          <g transform="translate(0 92)"><ellipse cx={352} cy={1770} rx={150} ry={22} fill="#7F9AB5" opacity={0.55} /><ellipse cx={724} cy={1772} rx={160} ry={22} fill="#7F9AB5" opacity={0.55} />
          <Person who="chloe" x={cx} y={1775} scale={s} open={0.58 * blink(g, 2)} smile={-0.2} cold={0.9} hunch={0.7} handL={[36, -600]} handR={[-40, -634]} bendL={1} bendR={-1} />
          <Settled who="chloe" x={cx} y={1775 - 12} s={s} k={k} />
          <Person who="jason" x={jx} y={1765} scale={s} open={0.95 * (d > 22 && d < 27 ? 0.1 : 1)} smile={-0.05} cold={0.9} hunch={0.8} />
          <Settled who="jason" x={jx} y={1765 - 14} s={s} k={k} />
          <Breath g={g} x={jx + 24} y={700} dir={1} /><Breath g={g} x={cx - 24} y={772} dir={-1} seed={20} /></g>
        </Svg></Layer>
      </Camera>
      <SnowFront g={g} />
      {t >= T4.wrong ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 226, textAlign: 'center', fontFamily: FONT.display, fontWeight: 900, color: C.white, fontSize: 118, lineHeight: 0.98, letterSpacing: '-0.02em', opacity: clamp01(slam * 2.5), transform: `scale(${1.45 - 0.45 * slam})`, transformOrigin: '540px 110px'}}>
          <div style={{display: 'inline-block', background: C.navy, borderRadius: 26, padding: '22px 40px 24px', borderBottom: `12px solid ${C.red}`}}>WRONG<br />COUNTRY.</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const Scene4: React.FC = () => {
  const {t, g} = useClock();
  const shot = t >= T4.snow ? <Stranded t={t} g={g} /> : t >= T4.spain ? <Holiday t={t} g={g} /> : t >= T4.map ? <MapShot t={t} g={g} /> : <Counter t={t} g={g} />;
  return <AbsoluteFill style={{background: C.navy}}>{shot}</AbsoluteFill>;
};
