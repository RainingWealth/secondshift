import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../config/theme';
import {T6} from '../config/cues';
import {Camera, Layer} from '../components/Camera';
import {Reveal} from '../components/Text';
import {blink, Person} from '../components/characters/Couple';
import {LOOKS, Traveller} from '../components/characters/Extras';
import {Alps, Pine} from '../components/environment/Swiss';
import {WinterShop} from '../components/environment/WinterShop';
import {Glove, HeldThermal, HungCoat} from '../components/props/Clothes';
import {Receipt} from '../components/props/Receipt';
import {clamp01, easeInOut, easeOut, keys, mix, prog} from '../lib/anim';
import {useClock} from '../lib/scene';
import {Svg} from './S1';

/** where the receipt hangs at the end; S7 picks it up from exactly here */
export const RECEIPT_AT = {x: 540, y: 572, len: 660} as const;
export const receiptZoom = (p: number) => 1 + 0.06 * p;
export const receiptTransform = (p: number) => `translate(540 900) scale(${receiptZoom(p)}) translate(-540 -900)`;

/** the holiday they had in mind: winter wear, sunny Alps */
const Dream: React.FC<{g: number}> = ({g}) => (
  <g>
    <defs><linearGradient id="s6sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#4FA6E0" /><stop offset="1" stopColor="#D6EEF9" /></linearGradient></defs>
    <rect x={-100} y={-100} width={1280} height={2100} fill="url(#s6sky)" />
    <circle cx={830} cy={430} r={190} fill="#FFF3C0" opacity={0.45} /><circle cx={830} cy={430} r={80} fill="#FFF6D0" />
    <Alps base={1090} bright />
    <rect x={-100} y={1085} width={1280} height={900} fill="#EAF2F9" /><path d="M -100 1150 Q 300 1105 700 1150 T 1180 1140 V 2000 H -100 Z" fill="#F7FBFE" />
    <Pine x={110} y={1190} s={1.7} /><Pine x={990} y={1210} s={1.5} />
    <Person who="chloe" outfit="winter" x={385} y={1600} scale={0.98} smile={1} turn={0.3} gx={4} tilt={5} open={blink(g, 2)} handR={[120, -560]} />
    <Person who="jason" outfit="winter" x={700} y={1600} scale={0.98} smile={1} turn={-0.25} gx={-3} tilt={-4} open={blink(g)} handR={[200, -880 + Math.sin(g * 0.3) * 20]} bendR={1} />
    {Array.from({length: 18}, (_, i) => <circle key={i} cx={(i * 197) % 1080} cy={300 + ((i * 131 + g * 3) % 1000)} r={4 + (i % 3) * 2} fill="#fff" opacity={0.85} />)}
  </g>
);

const Bg: React.FC<{g: number; blur?: number; cx?: number; cy?: number; z?: number; racks?: boolean}> = ({g, blur = 0, cx = 540, cy = 960, z = 1, racks = true}) => (
  <AbsoluteFill style={blur ? {filter: `blur(${blur}px)`} : undefined}><Camera cx={cx} cy={cy} z={z}><WinterShop g={g} racks={racks} /></Camera></AbsoluteFill>
);

const Browsing: React.FC<{t: number; g: number}> = ({t, g}) => {
  const inP = prog(t, T6.dream, 18, easeOut);
  const out = prog(t, T6.jacket - 8, 9, (v) => v * v);
  const up = prog(t, T6.dream + 6, 14, easeInOut);
  return (
    <AbsoluteFill>
      <Bg g={g} z={1.02 + 0.06 * prog(t, 0, T6.jacket, (v) => v)} />
      <Svg>
        <Person who="chloe" x={350} y={1760} scale={1.05} turn={mix(-0.45, 0.2, up)} gx={mix(-5, 2, up)} gy={mix(5, -6, up)} open={blink(g, 2) * 0.72} smile={-0.35} worry={0.45} handL={[-92, -420]} handR={[92, -420]} hunch={0.15} breathe={Math.sin(g * 0.09) * 3} />
        <Person who="jason" x={742} y={1750} scale={1.05} turn={mix(0.4, -0.15, up)} gx={mix(5, -2, up)} gy={mix(4, -6, up)} open={blink(g)} smile={mix(-0.2, 0.35, up)} worry={0.5} handL={[-112, -425]} handR={[112, -425]} breathe={Math.sin(g * 0.1 + 2) * 2} />
        {t >= T6.dream ? (
          <g transform={`translate(${mix(760, 540, inP)} ${mix(120, 405, inP) + Math.sin(g * 0.09) * 6 + out * 1700}) rotate(${mix(14, -3, inP) + out * 24}) scale(${mix(0.5, 0.78, inP)})`} opacity={clamp01(inP * 3)}>
            <rect x={-258} y={-250} width={540} height={560} rx={18} fill="#1E1008" opacity={0.3} />
            <rect x={-270} y={-266} width={540} height={560} rx={18} fill="#FBF8F0" />
            <clipPath id="s6photo"><rect x={-242} y={-238} width={484} height={444} rx={8} /></clipPath>
            <g clipPath="url(#s6photo)"><g transform="translate(-294 -508) scale(0.545)"><Dream g={g} /></g></g>
            <rect x={-130} y={234} width={260} height={14} rx={7} fill="#B7C1D1" />
          </g>
        ) : null}
      </Svg>
    </AbsoluteFill>
  );
};

const Mirror: React.FC<{t: number; g: number}> = ({t, g}) => {
  const d = t - T6.jacket;
  const sway = keys(d, [[0, -3], [10, 3], [22, 0]]);
  const body = (x: number, y: number, s: number, key: string, dim: number) => (
    <g key={key}>
      <Person who="chloe" x={x} y={y} scale={s} turn={keys(d, [[8, 0], [18, 0.5]])} gx={keys(d, [[8, 0], [18, 6]])} gy={keys(d, [[0, 5], [10, 0]])} smile={-0.15} raise={0.2} open={blink(g, 2) * 0.82} tilt={sway}
        handL={[-92, -746]} handR={[92, -746]} bendL={1} bendR={-1} dim={dim} dimTo="#5A6E86" />
      <g transform={`translate(${x} ${y - 800 * s * 0.94}) scale(${s * 0.94}) rotate(${sway * 0.6})`}><HungCoat />
        {[-1, 1].map((m) => <ellipse key={m} cx={m * 90} cy={74} rx={25} ry={17} fill={C.skinC} />)}
      </g>
    </g>
  );
  return (
    <AbsoluteFill>
      <Bg g={g} blur={3} cx={430} cy={880} z={1.35} />
      <Svg>
        <g transform={`translate(540 960) scale(${1.0 + 0.04 * prog(d, 0, 29, (v) => v)}) translate(-540 -960)`}>
          <rect x={540} y={310} width={500} height={1340} rx={250} fill="#5A3A24" />
          <rect x={566} y={336} width={448} height={1290} rx={224} fill="#BFD4DE" />
          <clipPath id="s6mir"><rect x={566} y={336} width={448} height={1290} rx={224} /></clipPath>
          <g clipPath="url(#s6mir)">
            <rect x={566} y={1280} width={448} height={400} fill="#8C6248" />
            {body(800, 1530, 0.9, 'r', 0.16)}
            <path d="M 600 1300 L 820 336 h 80 L 660 1400 Z" fill="#fff" opacity={0.18} />
          </g>
          {body(310, 1760, 1.16, 'f', 0)}
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

const Gloves: React.FC<{t: number; g: number}> = ({t, g}) => {
  const d = t - T6.gloves;
  const up = prog(d, 0, 9, easeOut);
  const s = 1.55, x = 500, y = 2100;
  const hx = mix(150, 190, up), hy = mix(-600, -860, up);
  return (
    <AbsoluteFill>
      <Bg g={g} blur={4} cx={600} cy={900} z={1.45} />
      <Svg>
        <Person who="jason" x={x} y={y} scale={s} turn={0.45 * up} gx={6 * up} gy={-2} raise={0.55} open={blink(g)} smile={keys(d, [[6, 0], [16, 0.4]])} tilt={4 * up} handR={[hx, hy]} bendR={1} handL={[-120, -440]} />
        <g transform={`translate(${x + hx * s} ${y + hy * s - 40}) rotate(${8 + Math.sin(g * 0.2) * 3}) scale(2.1)`}><Glove wiggle={g * 0.55} flip /></g>
      </Svg>
    </AbsoluteFill>
  );
};

const Thermal: React.FC<{t: number; g: number}> = ({t, g}) => {
  const d = t - T6.thermals;
  const up = prog(d, 0, 8, easeOut);
  const s = 1.08, y = 1560;
  const hy = mix(-480, -548, up);
  const one = (who: 'jason' | 'chloe', x: number, turn: number) => {
    const S = (who === 'jason' ? 1 : 0.94) * s;
    return (
      <g>
        <Person who={who} x={x} y={y} scale={s} turn={turn * prog(d, 6, 8)} gx={turn * 14 * prog(d, 6, 8)} gy={keys(d, [[4, 6], [10, 0]])} open={blink(g, who === 'jason' ? 0 : 2) * 0.55} smile={-0.3} handL={[-106, hy]} handR={[106, hy]} bendL={1} bendR={-1} />
        <g transform={`translate(${x} ${y + (hy - 4) * S}) scale(${S})`}>
          <HeldThermal c={who === 'jason' ? '#7E8CA6' : '#B98791'} lo={who === 'jason' ? '#616E88' : '#976A76'} sway={Math.sin(g * 0.12 + x) * 1.5} />
          {[-1, 1].map((m) => <ellipse key={m} cx={m * 104} cy={6} rx={26} ry={17} fill={who === 'jason' ? C.skinJ : C.skinC} />)}
        </g>
      </g>
    );
  };
  return (
    <AbsoluteFill>
      <Bg g={g} blur={3} cx={540} cy={900} z={1.25} />
      <Svg>{one('chloe', 322, 0.45)}{one('jason', 748, -0.45)}</Svg>
    </AbsoluteFill>
  );
};

/** shop counter, front edge at y; fills downwards */
const Counter: React.FC<{y: number}> = ({y}) => (
  <g>
    <rect x={-200} y={y - 60} width={1480} height={66} rx={14} fill="#C9925A" />
    <rect x={-200} y={y} width={1480} height={1400} fill="#8C5F3C" />
    <rect x={-200} y={y} width={1480} height={22} fill="#5A3A24" />
    {Array.from({length: 11}, (_, i) => <path key={i} d={`M ${-120 + i * 132} ${y + 22} V ${y + 1300}`} stroke="#75492C" strokeWidth={6} />)}
  </g>
);

const Pay: React.FC<{t: number; g: number}> = ({t, g}) => {
  const tap = keys(t, [[T6.pay, 0], [T6.beep - 1, 1], [T6.beep + 5, 1], [T6.beep + 12, 0.45]]);
  const lit = t >= T6.beep;
  return (
    <AbsoluteFill>
      <Bg g={g} blur={7} cx={540} cy={820} z={1.5} racks={false} />
      <Svg>
        <g transform={`translate(540 900) scale(${1.02 + 0.06 * prog(t, T6.pay, 25, (v) => v)}) translate(-540 -900)`}>
          <Counter y={1180} />
          {/* terminal */}
          <ellipse cx={400} cy={1150} rx={240} ry={32} fill="#2A140C" opacity={0.35} />
          <g transform="translate(400 850) rotate(-7)">
            <rect x={-175} y={-270} width={350} height={560} rx={46} fill="#2B3444" /><rect x={-175} y={-270} width={70} height={560} rx={35} fill="#3A4558" />
            <rect x={-132} y={-222} width={264} height={222} rx={20} fill={lit ? '#DFF7E8' : '#BFE9F2'} />
            <g stroke={lit ? '#2F9E62' : C.cyanDeep} strokeWidth={14} fill="none" strokeLinecap="round">{[0, 1, 2].map((i) => <path key={i} d={`M ${-22 + i * 30} ${-160 - i * 16} q ${30} ${48 + i * 16} 0 ${96 + i * 32}`} />)}</g>
            {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-126 + c * 90} y={46 + r * 66} width={72} height={46} rx={14} fill="#56637A" />))}
            <circle cx={0} cy={-248} r={13} fill={lit ? '#4BE08A' : '#56637A'} />{lit ? <circle cx={0} cy={-248} r={26 + (t - T6.beep) * 5} fill="none" stroke="#4BE08A" strokeWidth={8} opacity={clamp01(1 - (t - T6.beep) / 12)} /> : null}
            {lit ? <circle cx={0} cy={-248} r={52} fill="#4BE08A" opacity={0.35} /> : null}
          </g>
          {/* hand and card */}
          <g transform={`translate(${mix(1080, 582, tap)} ${mix(1060, 720, tap)}) rotate(${mix(-4, -20, tap)})`}>
            <path d="M 170 90 C 340 190 520 330 720 520" stroke={C.hoodie} strokeWidth={170} fill="none" strokeLinecap="round" />
            <path d="M 90 40 L 190 100" stroke={C.skinJ} strokeWidth={104} strokeLinecap="round" />
            <ellipse cx={92} cy={46} rx={84} ry={66} fill={C.skinJ} transform="rotate(30 92 46)" />
            {[0, 1, 2].map((i) => <rect key={i} x={-6 + i * 14} y={34 + i * 31} width={116} height={34} rx={17} fill={C.skinJ} stroke={C.skinJS} strokeWidth={4} transform={`rotate(14 ${40 + i * 14} ${50 + i * 31})`} />)}
            <rect x={-170} y={-96} width={270} height={170} rx={20} fill="#2E6E86" /><rect x={-140} y={-58} width={52} height={40} rx={8} fill="#E7C774" /><rect x={-140} y={20} width={180} height={14} rx={7} fill="#CFE4EC" />
            <rect x={14} y={-10} width={60} height={118} rx={30} fill={C.skinJ} stroke={C.skinJS} strokeWidth={4} transform="rotate(38 44 40)" />
          </g>
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

/** receipt on the counter. p = slow push, len = paper out, dark = how far the shop has faded to navy */
const ReceiptShot: React.FC<{g: number; len: number; p: number; dark: number; printing?: boolean; couple?: boolean; t: number}> = ({g, len, p, dark, printing, couple, t}) => {
  const shake = printing ? Math.sin(g * 3.1) * 2.5 : 0;
  return (
    <AbsoluteFill>
      <Bg g={g} blur={5} cx={540} cy={820} z={1.3} racks={false} />
      <Svg>
        <g transform={receiptTransform(p)}>
          {couple ? (
            <g>
              <Traveller look={LOOKS.d} x={936} y={1000} scale={0.74} turn={-0.4} dim={0.08} dimTo="#3A2416" smile={0.25} open={blink(g, 4)} handL={[-90, -470]} handR={[96, -470]} />
              <Person who="chloe" x={104} y={1030} scale={0.72} turn={0.6} gx={5} gy={keys(t, [[T6.receipt, -2], [T6.receipt + 30, 6]])} open={0.6 * blink(g, 2)} smile={-0.35} handL={[36, -600]} handR={[-40, -634]} bendL={1} bendR={-1} />
              <Person who="jason" x={232} y={1020} scale={0.7} turn={0.5} gx={4} gy={keys(t, [[T6.receipt, -2], [T6.receipt + 30, 7]])} raise={prog(t, T6.receipt + 10, 14)} open={blink(g) * 1.1} smile={-0.15} />
            </g>
          ) : null}
          <Counter y={640} />
        </g>
        <rect x={-10} y={-10} width={1100} height={1940} fill={C.navy} opacity={dark} />
        <g transform={receiptTransform(p)}>
          {/* printer */}
          <g opacity={1 - dark * 0.65}>
            <ellipse cx={540} cy={590} rx={320} ry={22} fill="#2A140C" opacity={0.4} />
            <rect x={270} y={450} width={540} height={136} rx={34} fill="#2B3444" /><rect x={270} y={450} width={540} height={40} rx={20} fill="#3A4558" />
            <rect x={312} y={556} width={456} height={16} rx={8} fill="#0C121C" /><circle cx={766} cy={520} r={10} fill="#4BE08A" />
          </g>
          <g transform={`translate(${RECEIPT_AT.x + shake} ${RECEIPT_AT.y})`}><Receipt len={len} /></g>
          <rect x={312} y={556} width={456} height={20} rx={8} fill="#1A2230" opacity={1 - dark * 0.3} />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

/** phone camera furniture around the shot */
const Finder: React.FC<{opacity: number}> = ({opacity}) => (
  <g opacity={opacity} stroke={C.white} fill="none" strokeLinecap="round">
    {([[84, 236, 1, 1], [996, 236, -1, 1], [84, 1236, 1, -1], [996, 1236, -1, -1]] as const).map(([x, y, a, b], i) => <path key={i} d={`M ${x} ${y + 100 * b} V ${y} H ${x + 100 * a}`} strokeWidth={12} />)}
    <path d="M 500 736 h 80 M 540 696 v 80" strokeWidth={4} opacity={0.6} />
    <circle cx={540} cy={1172} r={46} strokeWidth={8} /><circle cx={540} cy={1172} r={32} fill={C.white} stroke="none" />
  </g>
);

export const Scene6: React.FC = () => {
  const {t, g} = useClock();
  const flash = (at: number) => (t >= at ? clamp01(1 - (t - at) / 7) : 0);
  let shot: React.ReactNode;
  if (t >= T6.reveal) {
    const p = prog(t, T6.reveal, 294 - T6.reveal, easeInOut);
    const dark = 0.9 * prog(t, T6.reveal + 6, 18, easeInOut);
    shot = (
      <AbsoluteFill>
        <ReceiptShot t={t} g={g} len={RECEIPT_AT.len} p={p} dark={dark} />
        <Svg><Finder opacity={1 - prog(t, T6.line1 - 4, 10)} /></Svg>
        <Reveal text="THEY PACKED FOR" t={t} start={T6.line1} size={98} weight={900} stagger={2} style={{position: 'absolute', left: 40, right: 40, top: 222}} />
        <Reveal text="THE WEATHER." t={t} start={T6.line1 + 6} size={98} weight={900} stagger={2} style={{position: 'absolute', left: 40, right: 40, top: 324}} />
        <Reveal text="NOT THE UNEXPECTED." t={t} start={T6.line2} size={84} weight={900} stagger={2} style={{position: 'absolute', left: 20, right: 20, top: 446}} />
        <div style={{position: 'absolute', left: 540 - 440 * prog(t, T6.line2 + 8, 14), width: 880 * prog(t, T6.line2 + 8, 14), top: 552, height: 12, borderRadius: 6, background: C.red}} />
      </AbsoluteFill>
    );
  } else if (t >= T6.photo) {
    shot = (
      <AbsoluteFill>
        <Svg><g transform={`translate(540 960) scale(${1 + 0.04 * prog(t, T6.photo, 18, (v) => v)}) translate(-540 -960)`}><Dream g={g} /></g><Finder opacity={1} /></Svg>
      </AbsoluteFill>
    );
  } else if (t >= T6.receipt) {
    shot = <ReceiptShot t={t} g={g} len={mix(40, RECEIPT_AT.len, prog(t, T6.receipt, T6.photo - T6.receipt - 4, (v) => 1 - (1 - v) * (1 - v)))} p={0} dark={0} printing={t < T6.photo - 4} couple />;
  } else if (t >= T6.pay) shot = <Pay t={t} g={g} />;
  else if (t >= T6.thermals) shot = <Thermal t={t} g={g} />;
  else if (t >= T6.gloves) shot = <Gloves t={t} g={g} />;
  else if (t >= T6.jacket) shot = <Mirror t={t} g={g} />;
  else shot = <Browsing t={t} g={g} />;
  const f = Math.max(flash(T6.photo + 8), flash(T6.reveal));
  return (
    <AbsoluteFill style={{background: C.navy, fontFamily: FONT.display}}>
      {shot}
      {f > 0 ? <AbsoluteFill style={{background: '#fff', opacity: f * 0.9}} /> : null}
    </AbsoluteFill>
  );
};
