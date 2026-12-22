import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../config/theme';
import {T3} from '../config/cues';
import {Camera, Layer} from '../components/Camera';
import {blink, Person, talk} from '../components/characters/Couple';
import {LOOKS, Traveller} from '../components/characters/Extras';
import {BaggageHall, BagSign} from '../components/environment/BaggageHall';
import {Conveyor} from '../components/environment/Conveyor';
import {Bag, BagKind, BAG_COLORS} from '../components/props/Bags';
import {clamp01, easeInOut, easeOut, keys, mix, prog} from '../lib/anim';
import {useClock} from '../lib/scene';
import {Svg} from './S1';

const BELT = 1130, SPEED = 7;
type Color = keyof typeof BAG_COLORS;

/** belt travel: constant, then a dead stop with one small jolt */
const travel = (t: number) => (t < T3.stop ? SPEED * t : SPEED * T3.stop + (t - T3.stop < 9 ? Math.sin((t - T3.stop) * 0.9) * 13 * (1 - (t - T3.stop) / 9) : 0));

// [start x, kind, colour]: these ride out of frame before the belt stops
const RIDERS: Array<[number, BagKind, Color]> = [[300, 'backpack', 'green'], [520, 'hard', 'blue'], [760, 'duffel', 'burgundy'], [960, 'hard', 'black']];
// travellers: [x, pick frame, leaving direction, look, bag, colour, scale]
type Pick = {x: number; at: number; dir: number; look: string; kind: BagKind; color: Color};
const PICKS: Pick[] = [
  {x: 965, at: T3.pick1, dir: 1, look: 'a', kind: 'hard', color: 'grey'},
  {x: 118, at: T3.pick2, dir: -1, look: 'b', kind: 'duffel', color: 'green'},
  {x: 940, at: T3.pick3, dir: 1, look: 'c', kind: 'backpack', color: 'blue'},
];
// already holding their bag and drifting away
const LEAVERS = [{x: 60, at: 14, dir: -1, look: 'd', kind: 'hard' as BagKind, color: 'burgundy' as Color}, {x: 1070, at: 18, dir: 1, look: 'e', kind: 'duffel' as BagKind, color: 'grey' as Color}];

const Extra: React.FC<{t: number; g: number; p: {x: number; at: number; dir: number; look: string; kind: BagKind; color: Color}; holding?: boolean}> = ({t, g, p, holding}) => {
  const reach = holding ? 1 : prog(t, p.at - 12, 12, easeInOut);
  const lift = holding ? 1 : prog(t, p.at, 13, easeInOut);
  const goAt = holding ? p.at : p.at + 14;
  const go = Math.max(0, t - goAt);
  const x = p.x + p.dir * go * 8.5;
  if (x < -220 || x > 1300) return null;
  const s = 0.82, y = 1400;
  const side = -p.dir; // the hand that carries
  const bagScale = p.kind === 'backpack' ? 0.8 : 0.72;
  const handle = (p.kind === 'duffel' ? 150 : p.kind === 'hard' ? 268 : 214) * bagScale;
  const carryY = -395;
  const downY = (BELT - handle - y) / s;
  const hy = mix(mix(carryY, downY, reach), carryY, lift);
  const hand: [number, number] = [side * 130, hy];
  return (
    <Traveller look={LOOKS[p.look]} x={x} y={y} scale={s} walk={go > 0 ? g * 0.36 + p.x : undefined} turn={go > 0 ? p.dir * 0.8 : -p.dir * 0.3}
      handL={side < 0 ? hand : [-108, -430]} handR={side > 0 ? hand : [108, -430]} breathe={Math.sin(g * 0.1 + p.x) * 3}
      itemL={side < 0 && lift > 0 ? <Bag kind={p.kind} color={p.color} y={handle / s} scale={bagScale / s} shadow={false} /> : null}
      itemR={side > 0 && lift > 0 ? <Bag kind={p.kind} color={p.color} y={handle / s} scale={bagScale / s} shadow={false} /> : null} />
  );
};

const COOL = {dim: 0.07, dimTo: '#33537A'} as const;

/** the main wide: couple behind the belt while bags and people thin out */
const Carousel: React.FC<{t: number; g: number}> = ({t, g}) => {
  const d = travel(t);
  const watch = (x: number) => {
    // eyes ride along with whichever bag is nearest, then search the empty belt
    const phase = ((t * SPEED) % 340) / 340;
    return t < T3.stop ? mix(-6, 6, phase) : keys(t, [[T3.stop, 4], [T3.stop + 8, x > 540 ? -5 : -6], [T3.stop + 24, -5]]);
  };
  const shock = keys(t, [[T3.stop, 0], [T3.stop + 5, 1], [T3.stop + 20, 0.5]]);
  return (
    <Camera cx={540} cy={930} z={1.02 + 0.07 * prog(t, 0, T3.tag, (v) => v)}>
      <BaggageHall g={g} />
      <Layer depth={1}><Svg>
        {LEAVERS.map((p) => <Extra key={p.look} t={t} g={g} p={p} holding />)}
        {PICKS.map((p) => <Extra key={p.look} t={t} g={g} p={p} />)}
        <Person who="chloe" x={418} y={1462} scale={0.93} gx={watch(418)} gy={4} turn={watch(418) * 0.07} open={blink(g, 2)} raise={shock * 0.5} worry={shock * 0.6} smile={t < T3.stop ? 0.15 : -0.3}
          handL={[36, -600]} handR={[-40, -630]} bendL={1} bendR={-1} breathe={Math.sin(g * 0.1) * 2} {...COOL} />
        <Person who="jason" x={664} y={1455} scale={0.92} gx={watch(664)} gy={4} turn={watch(664) * 0.08} open={blink(g)} raise={t < T3.stop ? 0.3 : shock * 0.8} smile={t < T3.stop ? 0.55 : mix(0.55, -0.15, prog(t, T3.stop, 16))}
          breathe={Math.sin(g * 0.1 + 2) * 2} {...COOL} />
        <Conveyor top={BELT} shift={d} tone="swiss" x={-300} w={1700} h={900} />
        {RIDERS.map(([x0, kind, color]) => (x0 + d < 1300 ? <Bag key={x0} kind={kind} color={color} x={x0 + d} y={BELT + 6} scale={0.75} /> : null))}
        {PICKS.map((p) => {
          const bx = p.x - p.dir * 107 - SPEED * p.at + d; // arrives under the carrying hand
          return t < p.at && bx > -200 ? <Bag key={p.look} kind={p.kind} color={p.color} x={bx} y={BELT + 6} scale={p.kind === 'backpack' ? 0.8 : 0.72} /> : null;
        })}
      </Svg></Layer>
    </Camera>
  );
};

const Stub: React.FC = () => (
  <g>
    <rect x={-146} y={-80} width={304} height={176} rx={14} fill="#0C1526" opacity={0.3} />
    <rect x={-156} y={-92} width={312} height={176} rx={14} fill="#FBF8F0" />
    <rect x={-156} y={-92} width={62} height={176} rx={14} fill={C.tag} /><rect x={-108} y={-92} width={14} height={176} fill={C.tag} />
    <circle cx={-125} cy={-58} r={11} fill="#FBF8F0" />
    <path d="M -66 -92 V 84" stroke="#B7C1D1" strokeWidth={4} strokeDasharray="10 9" />
    {[0, 1, 2].map((i) => <rect key={i} x={-42} y={-66 + i * 28} width={170 - i * 36} height={13} rx={6} fill="#8E9BB0" />)}
    {[0, 7, 13, 25, 31, 42, 47, 56, 68, 74, 83, 95, 101, 110, 122, 130, 139, 148, 160].map((x, i) => <rect key={x} x={-42 + x} y={26} width={i % 3 ? 4 : 8} height={40} fill="#202C3A" />)}
  </g>
);

/** close on the claim stub */
const TagShot: React.FC<{t: number; g: number}> = ({t, g}) => {
  const p = prog(t, T3.tag, T3.empty - T3.tag, (v) => v);
  const s = 2.15, y = 2520;
  const jit = Math.sin(g * 0.13) * 3;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: 'blur(9px)'}}>
        <Camera cx={640} cy={860} z={1.5 + 0.03 * p}><BaggageHall g={g} sign={false} /><Layer depth={1}><Svg><Conveyor top={BELT} shift={travel(t)} tone="swiss" x={-300} w={1700} h={900} /></Svg></Layer></Camera>
      </AbsoluteFill>
      <Camera cx={540} cy={900} z={1 + 0.05 * p}><Layer depth={1}><Svg>
        <Person who="jason" x={552} y={y} scale={s} gy={7} gx={keys(t, [[T3.tag, -3], [T3.tag + 16, -3], [T3.tag + 20, 3]])} tilt={keys(t, [[T3.tag, 3], [T3.tag + 22, 7]])}
          worry={0.5} angry={keys(t, [[T3.tag, 0.2], [T3.tag + 14, 0.75]])} smile={-0.45} open={blink(g) * 0.8} handL={[-124, -440]} handR={[4, -688]} bendL={1} bendR={-1} breathe={jit * 0.5} {...COOL} />
        <g transform={`translate(${540} ${y - 738 * s - jit}) rotate(-4) scale(1.1)`}>
          <Stub />
          <ellipse cx={14} cy={82} rx={44} ry={28} fill={C.skinJ} transform="rotate(-38 14 82)" />
        </g>
      </Svg></Layer></Camera>
    </AbsoluteFill>
  );
};

/** Chloe staring down an empty belt */
const EmptyShot: React.FC<{t: number; g: number}> = ({t, g}) => {
  const p = prog(t, T3.empty, T3.jason - T3.empty, easeInOut);
  const s = 1.45, y = 1960;
  return (
    <AbsoluteFill>
      <Camera cx={mix(500, 590, p)} cy={940} z={1.1}>
        <BaggageHall g={g} />
        <Layer depth={1}><Svg>
          <Person who="chloe" x={340} y={y} scale={s} turn={0.75} gx={6} gy={keys(t, [[T3.empty, 1], [T3.empty + 20, 3]])} tilt={3} open={blink(g, 2) * 0.85} worry={0.35} smile={-0.4} breathe={Math.sin(g * 0.09) * 3}
            handL={[36, -600]} handR={[-40, -634]} bendL={1} bendR={-1} {...COOL} />
          <Conveyor top={BELT + 40} shift={travel(t)} tone="swiss" x={-300} w={1900} depth={58} h={900} />
        </Svg></Layer>
      </Camera>
    </AbsoluteFill>
  );
};

/** Jason's optimism, Chloe's silent answer */
const TwoShot: React.FC<{t: number; g: number}> = ({t, g}) => {
  const turnC = prog(t, T3.look - 5, 14, easeInOut);
  const hope = prog(t, T3.jason, 14, easeOut);
  const tk = talk('s3d', g);
  const point = keys(t, [[T3.jason + 8, 0], [T3.jason + 24, 1], [T3.look - 8, 1], [T3.look + 6, 0]]);
  return (
    <Camera cx={540} cy={900} z={1.02 + 0.06 * prog(t, T3.jason, T3.wide - T3.jason, (v) => v)}>
      <BaggageHall g={g} sign={false} />
      <Layer depth={1}><Svg>
        <Person who="chloe" x={332} y={1818} scale={1.28} turn={mix(-0.55, 0.75, turnC)} gx={mix(-6, 6, turnC)} gy={mix(2, 0, turnC)} open={blink(g, 2) * mix(0.8, 0.46, turnC)} smile={-0.3} worry={0.2 * (1 - turnC)}
          handL={[36, -600]} handR={[-40, -634]} bendL={1} bendR={-1} breathe={Math.sin(g * 0.09) * 2} {...COOL} />
        <Person who="jason" x={762} y={1808} scale={1.28} turn={-0.42 * hope + 0.1 * tk} gx={-5 * hope} raise={0.75 * hope} smile={mix(0, 0.85, hope)} talk={tk} open={blink(g) * 1.08} tilt={-4 * hope} breathe={Math.sin(g * 0.1 + 2) * 2}
          handR={[mix(120, 168, point), mix(-424, -650, point)]} bendR={-1} handL={[-120, -440]} {...COOL} />
        <Conveyor top={BELT + 90} shift={travel(t)} tone="swiss" x={-300} w={1700} depth={52} h={900} />
      </Svg></Layer>
    </Camera>
  );
};

/** far back: the last two people in a very large room */
const WideShot: React.FC<{t: number; g: number}> = ({t, g}) => {
  const z = Math.exp(mix(Math.log(2.5), 0, prog(t, T3.wide, 24, easeInOut)));
  return (
    <AbsoluteFill style={{background: '#32465F'}}>
      <Svg>
        <g transform={`translate(540 960) scale(${z}) translate(-540 -960)`}>
          <defs><linearGradient id="s3sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#6789AE" /><stop offset="1" stopColor="#D8E7F3" /></linearGradient></defs>
          <rect x={-100} y={-100} width={1280} height={1100} fill="#3C5371" />
          {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={22 + i * 177} y={440} width={150} height={470} fill="url(#s3sky)" /><path d={`M ${22 + i * 177} 910 l 0 -110 l 45 -90 l 36 54 l 30 -40 l 39 66 v 120 Z`} fill="#8FABC8" /><path d={`M ${67 + i * 177} 710 l -16 32 l 12 -5 l 8 8 l 10 -10 Z`} fill="#F7FBFE" /><path d={`M ${97 + i * 177} 440 V 910 M ${22 + i * 177} 620 H ${172 + i * 177}`} stroke="#8FA8C4" strokeWidth={6} /></g>)}
          {[110, 325, 540, 755, 970].map((x) => <g key={x}><path d={`M ${x} -100 V 250`} stroke="#283A51" strokeWidth={5} /><path d={`M ${x - 46} 270 L ${x - 24} 244 H ${x + 24} L ${x + 46} 270 Z`} fill="#1D2A40" /><ellipse cx={x} cy={272} rx={44} ry={8} fill="#EAF4FF" /><path d={`M ${x - 44} 272 H ${x + 44} L ${x + 150} 1060 H ${x - 150} Z`} fill="#CFE4FA" opacity={0.06} /></g>)}
          <rect x={-100} y={910} width={1280} height={1200} fill="#8399B5" /><rect x={-100} y={910} width={1280} height={18} fill="#5E7594" />
          {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${22 + i * 177} 928 h 150 l ${(i - 2.5) * 44 + 20} 380 h -170 Z`} fill="#DCEBFA" opacity={0.12} />)}
          {Array.from({length: 9}, (_, r) => <path key={r} d={`M -100 ${960 + r * r * 13 + r * 34} H 1180`} stroke="#758BA8" strokeWidth={3} />)}
          <BagSign x={540} y={530} s={0.55} />
          <ellipse cx={540} cy={1112} rx={170} ry={13} fill="#22344F" opacity={0.3} />
          <Person who="chloe" x={492} y={1150} scale={0.34} turn={0.5} gx={4} open={0.6 * blink(g, 2)} smile={-0.3} handL={[36, -600]} handR={[-40, -634]} {...COOL} />
          <Person who="jason" x={592} y={1148} scale={0.34} turn={-0.2} gx={-2} smile={0.2} open={blink(g)} {...COOL} />
          <g transform="translate(540 1085) scale(0.5) translate(-540 -1085)"><Conveyor top={1085} shift={travel(t)} tone="swiss" x={-800} w={2700} depth={40} h={90} /></g>
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

export const Scene3: React.FC = () => {
  const {t, g} = useClock();
  const shot = t >= T3.wide ? <WideShot t={t} g={g} /> : t >= T3.jason ? <TwoShot t={t} g={g} /> : t >= T3.empty ? <EmptyShot t={t} g={g} /> : t >= T3.tag ? <TagShot t={t} g={g} /> : <Carousel t={t} g={g} />;
  return <AbsoluteFill style={{background: '#32465F'}}>{shot}</AbsoluteFill>;
};
