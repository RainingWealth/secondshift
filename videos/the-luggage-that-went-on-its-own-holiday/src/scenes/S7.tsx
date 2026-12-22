import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../config/theme';
import {T7} from '../config/cues';
import {blink, Person} from '../components/characters/Couple';
import {Alps, Pine} from '../components/environment/Swiss';
import {Snow} from '../components/environment/Weather';
import {Receipt} from '../components/props/Receipt';
import {clamp01, easeInOut, easeOut, keys, mix, prog} from '../lib/anim';
import {useClock} from '../lib/scene';
import {receiptTransform, RECEIPT_AT} from './S6';
import {Svg} from './S1';

/** a quiet table by a snowy window, in soft cyan light */
const Cafe: React.FC<{g: number}> = ({g}) => (
  <g>
    <defs>
      <linearGradient id="s7wall" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#142642" /><stop offset="1" stopColor="#1F4A62" /></linearGradient>
      <linearGradient id="s7sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#4F83AE" /><stop offset="1" stopColor="#BFEAF0" /></linearGradient>
    </defs>
    <rect x={-100} y={-100} width={1280} height={2100} fill="url(#s7wall)" />
    <rect x={70} y={150} width={940} height={800} fill="url(#s7sky)" />
    <clipPath id="s7win"><rect x={70} y={150} width={940} height={800} /></clipPath>
    <g clipPath="url(#s7win)">
      <Alps base={830} bright />
      {[[120, 920, 1], [260, 940, 0.7], [840, 930, 0.85], [980, 915, 1.1]].map(([x, y, s], i) => <Pine key={i} x={x} y={y} s={s} />)}
      <rect x={70} y={915} width={940} height={60} fill="#EAF2F9" />
      <Snow g={g} n={60} size={5} speed={3.2} wind={0.8} seed={51} h={1000} />
    </g>
    <g fill="none" stroke="#26445E" strokeWidth={24}><rect x={70} y={150} width={940} height={800} /><path d="M 383 150 V 950 M 697 150 V 950" strokeWidth={14} /></g>
    <rect x={40} y={940} width={1000} height={36} rx={10} fill="#2E5570" />
    {[0, 1].map((s) => <path key={s} transform={s ? 'translate(1080 0) scale(-1 1)' : undefined} d="M -40 100 H 100 Q 60 560 96 980 H -40 Z" fill="#1B3A55" />)}
  </g>
);

const Table: React.FC<{x: number; y: number; w: number; g: number}> = ({x, y, w, g}) => (
  <g>
    <rect x={x - w / 2} y={y} width={w} height={36} rx={18} fill="#B98558" />
    <rect x={x - w / 2 + 12} y={y + 28} width={w - 24} height={16} rx={8} fill="#8C5F3C" />
    <rect x={x - 18} y={y + 40} width={36} height={900} fill="#5A3A24" />
  </g>
);
const Mug: React.FC<{x: number; y: number; g: number; s?: number}> = ({x, y, g, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 30 -48 a 20 20 0 0 1 0 36" stroke="#F4EFE6" strokeWidth={11} fill="none" />
    <path d="M -34 -64 H 34 L 28 -4 Q 0 6 -28 -4 Z" fill="#F4EFE6" />
    {[0, 1].map((i) => <path key={i} d={`M ${-12 + i * 22} -76 q ${12 * Math.sin(g * 0.09 + i * 2)} -24 0 -44 q ${-12 * Math.sin(g * 0.09 + i * 2)} -20 0 -40`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.45} />)}
  </g>
);

const Backdrop: React.FC<{t: number; g: number; side: number}> = ({t, g, side}) => {
  const light = prog(t, 0, 40, easeInOut);
  const s = mix(0.86, 0.56, side);
  const headY = mix(402, 540, side);
  const y = headY + 925 * s;
  const jx = mix(770, 1004, side), cx = mix(306, 900, side);
  const look = keys(t, [[40, 0], [60, 1], [T7.a1 - 10, 1], [T7.a1 + 10, 0]]);
  return (
    <AbsoluteFill style={{opacity: clamp01(light * 1.4)}}>
      <AbsoluteFill style={{filter: 'blur(5px)'}}><Svg><Cafe g={g} /></Svg></AbsoluteFill>
      <AbsoluteFill style={{filter: 'blur(1.6px)'}}>
        <Svg>
          <Person who="chloe" outfit="winter" x={cx} y={y + 10} scale={s} turn={mix(0.35, -0.55, side) * mix(0.4, 1, look)} gx={mix(4, -6, side)} gy={2} smile={mix(0.15, 0.5, light)} open={blink(g, 2) * 0.92} handL={[-52, -596]} handR={[52, -596]} breathe={Math.sin(g * 0.08) * 3} />
          <Person who="jason" outfit="winter" x={jx} y={y} scale={s} turn={mix(-0.35, -0.6, side) * mix(0.4, 1, look)} gx={mix(-4, -6, side)} gy={2} smile={0.5} open={blink(g)} handL={[-56, -598]} handR={[56, -598]} breathe={Math.sin(g * 0.09 + 2) * 3} />
          <Table x={mix(540, 955, side)} y={y - 572 * s} w={mix(900, 250, side)} g={g} />
          <Mug x={mix(150, 892, side)} y={y - 572 * s} g={g} s={mix(1, 0.6, side)} /><Mug x={mix(930, 1012, side)} y={y - 572 * s} g={g} s={mix(1, 0.6, side)} />
        </Svg>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 40% at 50% 24%, rgba(127,227,236,0.30), rgba(127,227,236,0) 70%)', opacity: light}} />
    </AbsoluteFill>
  );
};

const Doc: React.FC<{t: number}> = ({t}) => {
  const u = prog(t, T7.policy, 16, easeInOut);
  const bars = (y: number, widths: number[]) => widths.map((w, i) => <rect key={i} x={-292} y={y + i * 36} width={w} height={14} rx={7} fill="#B7C1D1" />);
  return (
    <g>
      <rect x={-346} y={-316} width={720} height={664} rx={26} fill="#04101F" opacity={0.35} />
      <rect x={-360} y={-332} width={720} height={664} rx={26} fill="#FBFCFE" />
      <path d="M -360 -306 q 0 -26 26 -26 H 334 q 26 0 26 26 V -302 H -360 Z" fill={C.cyan} />
      <rect x={-360} y={-308} width={720} height={14} fill={C.cyan} />
      <text x={-292} y={-206} fontFamily={FONT.display} fontWeight={900} fontSize={60} fill={C.navy} letterSpacing={-0.5}>TRAVEL INSURANCE</text>
      <rect x={-292} y={-172} width={584} height={6} rx={3} fill="#D5DCE8" />
      {bars(-132, [584, 540, 566, 380])}
      <rect x={-312} y={32} width={624} height={84} rx={14} fill={C.cyan} opacity={0.12 * u} />
      <text x={-292} y={87} fontFamily={FONT.display} fontWeight={700} fontSize={45} fill={C.navy}>depending on your policy</text>
      <rect x={-292} y={101} width={544 * u} height={10} rx={5} fill={C.cyan} />
      {bars(150, [560, 584, 430, 500])}
    </g>
  );
};

const INK = '#46536A';
/** 1: a form being filled in */
const FormIcon: React.FC<{p: number}> = ({p}) => {
  const line = (i: number) => clamp01(p * 3 - i);
  const i = Math.min(2, Math.floor(p * 3)), q = p >= 1 ? 1 : p * 3 - i;
  return (
    <g>
      <rect x={-70} y={-98} width={140} height={196} rx={14} fill="#8C5F3C" /><rect x={-60} y={-82} width={120} height={170} rx={8} fill="#FFFDF8" /><rect x={-26} y={-108} width={52} height={22} rx={8} fill="#8E9BB0" />
      <g stroke={INK} strokeWidth={5} fill="none" strokeLinejoin="round"><rect x={-42} y={-58} width={36} height={28} rx={5} /><path d="M -32 -58 v -8 h 16 v 8" /></g>
      <rect x={4} y={-54} width={40} height={9} rx={4} fill="#B7C1D1" /><rect x={4} y={-38} width={30} height={9} rx={4} fill="#B7C1D1" />
      {[0, 1, 2].map((k) => <g key={k}><rect x={-42} y={-2 + k * 30} width={84} height={5} rx={2.5} fill="#D5DCE8" />{line(k) > 0 ? <rect x={-42} y={-12 + k * 30} width={(84 - k * 16) * line(k)} height={9} rx={4} fill={C.cyanDeep} /> : null}</g>)}
      <g transform={`translate(${-42 + (84 - i * 16) * q} ${-6 + i * 30 + Math.sin(p * 40) * 3}) rotate(36)`}><path d="M 0 0 L -8 -18 L 8 -18 Z" fill={C.skinJ} /><rect x={-8} y={-88} width={16} height={72} rx={6} fill={C.navy3} /><rect x={-8} y={-88} width={16} height={16} rx={6} fill={C.cyan} /></g>
    </g>
  );
};
/** 2: a letter gets a plain grey round stamp */
const LetterIcon: React.FC<{p: number}> = ({p}) => {
  const down = keys(p, [[0, 0], [0.45, 1], [0.6, 1], [1, 0]]);
  return (
    <g>
      <rect x={-72} y={-92} width={144} height={188} rx={10} fill="#FFFDF8" />
      {[0, 1, 2, 3].map((k) => <rect key={k} x={-52} y={-68 + k * 22} width={104 - (k % 2) * 24} height={9} rx={4} fill="#B7C1D1" />)}
      {p > 0.5 ? <g transform="translate(20 48) rotate(-14)" stroke="#6D788C" fill="none" opacity={0.92}><circle r={36} strokeWidth={6} /><circle r={25} strokeWidth={3} strokeDasharray="7 5" /><path d="M -15 -5 H 15 M -12 7 H 12" strokeWidth={6} strokeLinecap="round" /></g> : null}
      <g transform={`translate(${mix(62, 20, down)} ${mix(-52, 40, down)}) rotate(${mix(14, -6, down)})`}>
        <rect x={-34} y={-12} width={68} height={24} rx={7} fill="#4C586E" /><rect x={-11} y={-56} width={22} height={48} fill="#B98558" /><circle cx={0} cy={-62} r={22} fill="#8C5F3C" />
      </g>
    </g>
  );
};
/** 3: a receipt slides into a folder */
const FolderIcon: React.FC<{p: number}> = ({p}) => (
  <g>
    <path d="M -84 -54 H -28 L -10 -34 H 84 V 90 H -84 Z" fill={C.cyanDeep} />
    <g transform={`translate(4 ${mix(-118, -44, easeInOut(p))}) rotate(${mix(-12, -3, p)}) scale(0.27)`}><Receipt len={440} /></g>
    <path d="M -90 -4 H 90 L 80 94 Q 78 100 70 100 H -70 Q -78 100 -80 94 Z" fill={C.cyan} />
    <rect x={-40} y={32} width={80} height={14} rx={7} fill="#E8FBFD" />
  </g>
);

const CARDS = [
  {at: T7.a1, n: '1', head: ['REPORT THE', 'DELAY'], sub: ['Obtain a baggage', 'incident report.'], Icon: FormIcon},
  {at: T7.a2, n: '2', head: ['GET WRITTEN', 'CONFIRMATION'], sub: ['Keep records of the reason', 'and duration of the delay.'], Icon: LetterIcon},
  {at: T7.a3, n: '3', head: ['KEEP YOUR', 'RECEIPTS'], sub: ['Retain documents for', 'relevant expenses.'], Icon: FolderIcon},
];

export const Scene7: React.FC = () => {
  const {t, g} = useClock();
  // the receipt turns over and comes up as a document
  const flip = prog(t, T7.morph, T7.doc, easeInOut);
  const front = flip < 0.5;
  const sx = Math.max(0.02, Math.abs(Math.cos(Math.PI * flip)));
  const away = prog(t, T7.a1 - 8, 20, easeInOut);
  const docY = mix(888, 272, away), docS = mix(1, 0.145, away);
  const drift = 1 + 0.025 * prog(t, T7.doc, T7.a1 - T7.doc, (v) => v) * (1 - away);
  return (
    <AbsoluteFill style={{background: C.navy}}>
      <Backdrop t={t} g={g} side={away} />
      <Svg>
        {front ? (
          <g transform={receiptTransform(1)}>
            <g transform={`translate(540 0) scale(${sx * mix(1, 1.5, flip * 2)} 1) translate(-540 0)`}><g transform={`translate(${RECEIPT_AT.x} ${RECEIPT_AT.y})`}><Receipt len={RECEIPT_AT.len} /></g></g>
          </g>
        ) : (
          <g transform={`translate(${mix(540, 440, away)} ${docY}) scale(${sx * docS * drift} ${docS * drift})`}><g opacity={1 - clamp01(away * 1.6 - 0.5)}><Doc t={t} /></g></g>
        )}
        {CARDS.map((c, i) => {
          if (t < c.at) return null;
          const p = prog(t, c.at, 16, easeOut);
          const y = 340 + i * 304;
          const work = prog(t, c.at + 10, 34, (v) => v);
          return (
            <g key={c.n} transform={`translate(60 ${y + (1 - p) * 130})`} opacity={clamp01(p * 2)}>
              <rect x={10} y={16} width={776} height={288} rx={30} fill="#04101F" opacity={0.35} />
              <rect x={0} y={0} width={776} height={288} rx={30} fill="#F6F9FD" />
              <rect x={0} y={0} width={214} height={288} rx={30} fill="#D9F2F6" /><rect x={184} y={0} width={30} height={288} fill="#D9F2F6" />
              <g transform="translate(108 154)"><c.Icon p={work} /></g>
              <circle cx={44} cy={44} r={30} fill={C.navy} /><text x={44} y={58} textAnchor="middle" fontFamily={FONT.display} fontWeight={900} fontSize={40} fill={C.white}>{c.n}</text>
              {c.head.map((h, k) => <text key={h} x={244} y={70 + k * 52} fontFamily={FONT.display} fontWeight={900} fontSize={48} fill={C.navy}>{h}</text>)}
              <rect x={244} y={150} width={70 * prog(t, c.at + 6, 14)} height={8} rx={4} fill={C.cyan} />
              {c.sub.map((h, k) => <text key={h} x={244} y={206 + k * 46} fontFamily={FONT.text} fontWeight={600} fontSize={35} fill={C.slate2}>{h}</text>)}
            </g>
          );
        })}
      </Svg>
    </AbsoluteFill>
  );
};
