import React from 'react';
import data from '../../data/europe.json';
import {C, FONT} from '../../config/theme';
import {Suitcase} from '../props/Suitcase';
import {Head} from '../characters/Couple';

type Pt = [number, number];
const MAP = data as unknown as {points: {switzerland: Pt; spain: Pt; east: Pt}; graticule: string; countries: Array<{name: string; d: string}>};
export const MAP_POINTS = MAP.points;

const bez = (a: Pt, b: Pt, c: Pt, d: Pt, u: number): Pt => {
  const v = 1 - u;
  return [0, 1].map((i) => v * v * v * a[i] + 3 * v * v * u * b[i] + 3 * v * u * u * c[i] + u * u * u * d[i]) as Pt;
};
const FORK: Pt = [872, 790];
const IN = (u: number) => bez(MAP.points.east, [1060, 800], [960, 772], FORK, u);
const TO_CH = (u: number) => bez(FORK, [810, 720], [700, 712], MAP.points.switzerland, u);
const TO_ES = (u: number) => bez(FORK, [700, 920], [430, 850], MAP.points.spain, u);
const line = (f: (u: number) => Pt, p: number) => (p <= 0 ? '' : `M ${Array.from({length: 33}, (_, i) => f((i / 32) * p).map((v) => v.toFixed(1)).join(' ')).join(' L ')}`);

/** Europe with two dashed routes. a = shared leg 0..1, ch / es = the two branches 0..1. Coordinates are the 1080x1920 stage. */
export const EuropeMap: React.FC<{g: number; a: number; ch: number; es: number; labelCH?: number; labelES?: number; glowCH?: number; glowES?: number}> = ({g, a, ch, es, labelCH = 0, labelES = 0, glowCH = 0, glowES = 0}) => {
  const couple = ch > 0 ? TO_CH(ch) : IN(a);
  const caseAt = es > 0 ? TO_ES(es) : IN(Math.min(1, a * 1.06));
  const shape = (n: string) => MAP.countries.find((c) => c.name === n)!.d;
  const route = (d: string, color: string) => (d ? <g fill="none" strokeLinecap="round"><path d={d} stroke="#07101F" strokeWidth={16} opacity={0.5} /><path d={d} stroke={color} strokeWidth={9} strokeDasharray="20 18" strokeDashoffset={-g * 1.2} /></g> : null);
  const label = (text: string, x: number, y: number, p: number, color: string, w: number) => (
    <g transform={`translate(${x} ${y + (1 - p) * 18})`} opacity={p}>
      <rect x={-w / 2} y={-40} width={w} height={74} rx={16} fill="#0B1424" opacity={0.92} /><rect x={-w / 2 + 16} y={28} width={w - 32} height={6} rx={3} fill={color} />
      <text textAnchor="middle" y={11} fontFamily={FONT.display} fontWeight={900} fontSize={44} fill={C.white} letterSpacing={1}>{text}</text>
    </g>
  );
  return (
    <g>
      <defs>
        <radialGradient id="mapSea" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stopColor="#1C2C4B" /><stop offset="1" stopColor="#0B1326" /></radialGradient>
        <linearGradient id="mapCH" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#EAF6FF" /><stop offset="1" stopColor="#7FB4DA" /></linearGradient>
        <linearGradient id="mapES" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#FFE3A0" /><stop offset="1" stopColor="#E99A36" /></linearGradient>
      </defs>
      <rect x={-300} y={-300} width={1700} height={2600} fill="url(#mapSea)" />
      <path d={MAP.graticule} stroke="#5B7BAE" strokeWidth={1.5} fill="none" opacity={0.18} />
      <g transform="translate(0 12)" fill="#050B17" opacity={0.6}>{MAP.countries.map((c) => <path key={c.name} d={c.d} />)}</g>
      {MAP.countries.map((c) => <path key={c.name} d={c.d} fill="#33456A" stroke="#56709C" strokeWidth={2} />)}
      {([['Switzerland', 'url(#mapCH)', '#BFE6FF', glowCH], ['Spain', 'url(#mapES)', C.amber, glowES]] as const).map(([n, fill, glow, k]) => (
        <g key={n}>
          <path d={shape(n)} fill="none" stroke={glow} strokeWidth={34} strokeLinejoin="round" opacity={0.1 + 0.18 * k} />
          <path d={shape(n)} fill="none" stroke={glow} strokeWidth={16} strokeLinejoin="round" opacity={0.2 + 0.25 * k} />
          <path d={shape(n)} fill={fill} stroke="#FFFFFF" strokeWidth={3} />
        </g>
      ))}
      {/* a few peaks and a sun so the two destinations read at a glance */}
      <g transform={`translate(${MAP.points.switzerland[0]} ${MAP.points.switzerland[1] + 2})`} fill="#4A6687"><path d="M -30 10 L -12 -18 L 2 6 L 12 -10 L 30 10 Z" /><path d="M -12 -18 l -7 11 l 7 -3 l 6 3 Z M 12 -10 l -5 8 l 5 -2 l 6 2 Z" fill="#fff" /></g>
      <g transform={`translate(${MAP.points.spain[0] + 40} ${MAP.points.spain[1] - 26}) rotate(${g * 0.6})`}><circle r={17} fill="#FFF6D0" />{Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M 24 0 h 14" stroke="#FFF6D0" strokeWidth={6} strokeLinecap="round" />)}</g>
      {route(line(IN, a), '#BFE6FF')}
      {route(line(TO_CH, ch), '#BFE6FF')}
      {route(line(TO_ES, es), C.amber)}
      {es > 0.98 ? <circle cx={MAP.points.spain[0]} cy={MAP.points.spain[1]} r={30 + ((g * 2) % 40)} fill="none" stroke="#FFF3C0" strokeWidth={5} opacity={1 - ((g * 2) % 40) / 40} /> : null}
      {a > 0.01 ? (
        <g transform={`translate(${caseAt[0]} ${caseAt[1] + 8})`}><Suitcase scale={0.27} rotate={es > 0 && es < 1 ? -9 : 0} /></g>
      ) : null}
      {a > 0.01 ? (
        <g transform={`translate(${couple[0]} ${couple[1] - (ch > 0 ? 62 * Math.min(1, ch * 3) : 0) - (es > 0 ? 0 : 62)}) `}>
          <path d="M -16 36 L 0 66 L 16 36 Z" fill="#EAF6FF" /><circle r={50} fill="#5E7FA3" stroke="#EAF6FF" strokeWidth={7} />
          <clipPath id="pinclip"><circle r={47} /></clipPath>
          <g clipPath="url(#pinclip)">
            <ellipse cx={-17} cy={48} rx={24} ry={28} fill={C.cardi} /><ellipse cx={20} cy={46} rx={24} ry={28} fill={C.hoodie} />
            <g transform="translate(-19 6) scale(0.26)"><Head who="chloe" smile={0.3} /></g><g transform="translate(20 2) scale(0.26)"><Head who="jason" smile={0.4} /></g>
          </g>
        </g>
      ) : null}
      {label('SWITZERLAND', MAP.points.switzerland[0] - 30, MAP.points.switzerland[1] - 178, labelCH, '#9CCBEA', 370)}
      {label('SPAIN', MAP.points.spain[0] + 4, MAP.points.spain[1] + 116, labelES, C.amber, 200)}
    </g>
  );
};
