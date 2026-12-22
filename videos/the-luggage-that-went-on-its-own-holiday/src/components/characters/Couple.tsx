import React from 'react';
import {C} from '../../config/theme';
import {SEG} from '../../lib/timeline';
import {hexMix, rand} from '../../lib/anim';

/**
 * Jason and Chloe on one rig. Origin = floor point between the feet; about 1060 units tall at scale 1.
 * Landmarks: head centre (0,-925), shoulders y -775, waist -560, hips -470. Arms are 2-bone IK: give a hand target in rig units.
 */
export type Who = 'jason' | 'chloe';
export type Outfit = 'travel' | 'winter';
export type Face = {
  smile?: number; // -1 frown .. 1 broad smile
  talk?: number; // 0..1 mouth opening (use talk(segId, g))
  open?: number; // eye openness: 1 normal, 1.35 shocked, 0.5 deadpan, 0 closed
  raise?: number; // brows up 0..1
  worry?: number; // inner brows up 0..1
  angry?: number; // inner brows down 0..1
  gx?: number; gy?: number; // gaze, about -7..7
  turn?: number; // head turn -1 (viewer's left) .. 1 (viewer's right)
  tilt?: number; // degrees
  cold?: number; // 0..1 pink nose and cheeks
};
type P2 = [number, number];
export type BodyProps = Face & {
  who: Who; outfit?: Outfit; x?: number; y?: number; scale?: number; flip?: boolean;
  handL?: P2; handR?: P2; // viewer's left / right hand targets
  bendL?: 1 | -1; bendR?: 1 | -1; // elbow direction
  itemL?: React.ReactNode; itemR?: React.ReactNode; // drawn at the hand, origin = palm
  hunch?: number; // 0..1 shoulders up, chin down
  lean?: number; // degrees, whole upper body
  walk?: number; // phase in radians; undefined = standing
  breathe?: number; // px
  dim?: number; dimTo?: string; // 0..1 mix toward the scene's shadow colour
  hat?: boolean; // winter beanie (default true in winter)
};

/** mouth opening from the word timings of a segment */
export const talk = (segId: string, g: number) => {
  const t = g / 30;
  const w = SEG[segId].words.find((q) => t >= q.start && t < q.end);
  if (!w) return 0;
  const p = (t - w.start) / (w.end - w.start);
  const syl = Math.max(1, Math.round(w.spoken.length / 3));
  return 0.25 + 0.75 * Math.abs(Math.sin(p * Math.PI * syl)) * Math.min(1, (1 - p) * 4);
};
/** eye openness multiplier with natural blinks */
export const blink = (g: number, seed = 0) => {
  const cyc = 96, k = Math.floor((g + seed * 31) / cyc), at = 20 + rand(k + seed * 7) * 60, f = ((g + seed * 31) % cyc) - at;
  return f >= 0 && f < 6 ? Math.abs(f - 3) / 3 : 1;
};
/** small horizontal shiver, px */
export const shiver = (g: number, amt = 3, seed = 0) => Math.sin(g * 2.3 + seed) * amt * (0.55 + 0.45 * Math.sin(g * 0.21 + seed));

const FACE_J = 'M -71 -32 C -71 -94 -42 -112 0 -112 C 42 -112 71 -94 71 -32 C 71 18 66 48 46 70 C 31 86 14 94 0 94 C -14 94 -31 86 -46 70 C -66 48 -71 18 -71 -32 Z';
const FACE_C = 'M -68 -32 C -68 -92 -40 -110 0 -110 C 40 -110 68 -92 68 -32 C 68 16 60 44 40 68 C 26 84 12 92 0 92 C -12 92 -26 84 -40 68 C -60 44 -68 16 -68 -32 Z';

type Col = (c: string) => string;

export const Head: React.FC<Face & {who: Who; d?: Col; hat?: boolean; hatColor?: string}> = ({
  who, d = (c) => c, hat, hatColor = C.knit, smile = 0.4, talk: tk = 0, open = 1, raise = 0, worry = 0, angry = 0, gx = 0, gy = 0, turn = 0, tilt = 0, cold = 0,
}) => {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const J = who === 'jason';
  const skin = d(J ? C.skinJ : C.skinC), shade = d(J ? C.skinJS : C.skinCS), hair = d(J ? C.hairJ : C.hairC), hairH = d(J ? C.hairJH : C.hairCH);
  const face = J ? FACE_J : FACE_C;
  const ink = d('#2A1C1A');
  const fx = turn * 21, sx = 1 - Math.abs(turn) * 0.1;
  const EW = J ? 16 : 18;
  const eye = (cx: number, side: number) => {
    const o = Math.max(0.03, open), up = 13 * Math.min(1.45, o), lo = 8 * Math.min(1.2, 0.4 + 0.6 * o);
    const alm = `M ${cx - EW} -8 C ${cx - EW * 0.6} ${-8 - up * 1.25}, ${cx + EW * 0.6} ${-8 - up * 1.25}, ${cx + EW} -8 C ${cx + EW * 0.55} ${-8 + lo * 1.15}, ${cx - EW * 0.55} ${-8 + lo * 1.15}, ${cx - EW} -8 Z`;
    const id = `e${side > 0 ? 'r' : 'l'}${uid}`;
    return (
      <g key={side}>
        <clipPath id={id}><path d={alm} /></clipPath>
        <path d={alm} fill={d('#FBF7F2')} />
        <g clipPath={`url(#${id})`}>
          <circle cx={cx + gx} cy={-9 + gy} r={J ? 9 : 10} fill={d(J ? '#33221B' : '#4A2E20')} />
          <circle cx={cx + gx} cy={-9 + gy} r={4.6} fill={d('#140D0B')} />
          <circle cx={cx + gx + 3} cy={-13 + gy} r={2.7} fill="#fff" opacity={0.95} />
        </g>
        <path d={`M ${cx - EW} -8 C ${cx - EW * 0.6} ${-8 - up * 1.25}, ${cx + EW * 0.6} ${-8 - up * 1.25}, ${cx + EW} -8`} stroke={ink} strokeWidth={J ? 3.4 : 4.2} fill="none" strokeLinecap="round" />
        {!J ? <path d={`M ${cx + side * EW} -8 l ${side * 7} ${-3 - 3 * o}`} stroke={ink} strokeWidth={3.4} strokeLinecap="round" /> : null}
      </g>
    );
  };
  const inner = -40 - raise * 11 - worry * 9 + angry * 10, outer = -38 - raise * 11 + worry * 5 - angry * 3, mid = -47 - raise * 13 + angry * 3 + worry * 1;
  const bw = J ? 7.5 : 5.4;
  const mw = (J ? 21 : 19) * (1 - 0.18 * tk), my = 48;
  const cur = smile * 13;
  const mo = tk * 17;
  return (
    <g transform={`rotate(${tilt})`}>
      {/* back hair */}
      {!J ? <path d="M -80 -40 C -92 -110 -46 -140 2 -140 C 52 -140 92 -108 82 -36 C 86 20 92 70 84 126 C 66 146 44 142 34 128 L -34 128 C -46 144 -68 146 -84 124 C -92 70 -86 20 -80 -40 Z" fill={hexish(hair, d)} /> : null}
      {/* ears */}
      <g fill={shade}>
        <ellipse cx={-71 + turn * 9} cy={-4} rx={Math.max(2, 11 + turn * 6)} ry={18} />
        <ellipse cx={71 + turn * 9} cy={-4} rx={Math.max(2, 11 - turn * 6)} ry={18} />
      </g>
      <path d={face} fill={skin} />
      <clipPath id={`f${uid}`}><path d={face} /></clipPath>
      <g clipPath={`url(#f${uid})`}>
        <path d={face} fill={shade} opacity={0.42} transform="translate(-26 10)" style={{display: 'none'}} />
        <path d="M 74 -120 L 74 100 L 10 100 C 48 78 58 20 56 -30 C 54 -70 60 -100 74 -120 Z" fill={shade} opacity={0.3} />
        <ellipse cx={-40 + fx} cy={26} rx={18} ry={11} fill={d('#F08A80')} opacity={(J ? 0.12 : 0.26) + cold * 0.4} />
        <ellipse cx={40 + fx} cy={26} rx={18} ry={11} fill={d('#F08A80')} opacity={(J ? 0.12 : 0.26) + cold * 0.4} />
      </g>
      <g transform={`translate(${fx} 0) scale(${sx} 1)`}>
        <path d={`M -50 ${outer} Q -34 ${mid} -15 ${inner}`} stroke={hair} strokeWidth={bw} fill="none" strokeLinecap="round" />
        <path d={`M 50 ${outer} Q 34 ${mid} 15 ${inner}`} stroke={hair} strokeWidth={bw} fill="none" strokeLinecap="round" />
        {eye(-31, -1)}{eye(31, 1)}
        <path d={J ? 'M 2 2 C 6 14 9 22 4 27 Q -1 29 -7 26' : 'M 1 8 C 4 16 6 22 2 25 Q -2 27 -6 24'} stroke={shade} strokeWidth={3.2} fill="none" strokeLinecap="round" />
        {cold > 0.02 ? <ellipse cx={0} cy={22} rx={11} ry={8} fill={d('#EE7B74')} opacity={cold * 0.45} /> : null}
        {mo > 1.5 ? (
          <g>
            <clipPath id={`m${uid}`}><path d={`M ${-mw} ${my} Q 0 ${my - 5 + cur * 0.35} ${mw} ${my} Q ${mw * 0.75} ${my + mo * 1.5 + 5} 0 ${my + mo * 1.6 + 5} Q ${-mw * 0.75} ${my + mo * 1.5 + 5} ${-mw} ${my} Z`} /></clipPath>
            <g clipPath={`url(#m${uid})`}>
              <rect x={-40} y={20} width={80} height={70} fill={d('#6B2329')} />
              <rect x={-16} y={my - 8} width={32} height={13} rx={4} fill={d('#FFFDF8')} />
              <ellipse cx={0} cy={my + mo * 1.6 + 8} rx={15} ry={10} fill={d('#D9676B')} />
            </g>
          </g>
        ) : (
          <g>
            {smile > 0.62 ? <path d={`M ${-mw - 3} ${my - 4} Q 0 ${my + cur * 2.5} ${mw + 3} ${my - 4} Q 0 ${my + 3} ${-mw - 3} ${my - 4} Z`} fill={d('#FFFDF8')} stroke={d('#9C4A45')} strokeWidth={3} strokeLinejoin="round" />
              : <path d={`M ${-mw} ${my - cur * 0.35} Q 0 ${my + cur * 1.35} ${mw} ${my - cur * 0.35}`} stroke={d(J ? '#9C4A45' : '#B9474F')} strokeWidth={4.6} fill="none" strokeLinecap="round" />}
          </g>
        )}
      </g>
      {/* front hair */}
      {J ? (
        <g>
          <path d="M -76 -28 C -86 -96 -56 -138 -4 -140 C 20 -148 74 -132 78 -78 C 80 -60 79 -42 76 -28 C 71 -40 68 -56 64 -70 C 40 -66 22 -72 8 -84 C -6 -72 -34 -64 -58 -68 C -66 -56 -71 -42 -76 -28 Z" fill={hair} />
          <path d="M -52 -104 C -34 -124 -8 -128 16 -122 M 26 -118 C 44 -112 56 -102 62 -88" stroke={hairH} strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <path d="M -26 -118 C -58 -106 -76 -74 -74 -30 C -73 4 -78 40 -88 76 C -100 30 -100 -20 -90 -66 C -80 -112 -44 -140 0 -140 C 48 -140 84 -112 92 -64 C 100 -18 100 34 88 78 C 78 40 74 4 74 -28 C 70 -66 36 -84 -26 -118 Z" fill={hair} />
          <path d="M -26 -120 C 6 -92 52 -84 74 -44 M -40 -112 C -66 -92 -80 -58 -81 -20" stroke={hairH} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} />
        </g>
      )}
      {hat ? (
        <g>
          <circle cx={0} cy={-172} r={24} fill={d(C.knit)} />
          <path d="M -88 -72 C -92 -138 -48 -166 0 -166 C 48 -166 92 -138 88 -72 Z" fill={d(hatColor)} />
          <g stroke="#000" strokeOpacity={0.1} strokeWidth={5} fill="none"><path d="M -48 -150 Q -58 -110 -56 -78 M -16 -164 Q -20 -120 -19 -78 M 16 -164 Q 20 -120 19 -78 M 48 -150 Q 58 -110 56 -78" /></g>
          <rect x={-95} y={-92} width={190} height={36} rx={17} fill={d(C.knit)} />
          <g stroke={d(C.knitLo)} strokeWidth={4} strokeLinecap="round">{[-72, -48, -24, 0, 24, 48, 72].map((x) => <path key={x} d={`M ${x} -84 v 20`} />)}</g>
        </g>
      ) : null}
    </g>
  );
};
const hexish = (h: string, d: Col) => (h.startsWith('#') ? hexMix(h, '#000000', 0.22) : d('#2A1812'));

const ik = (s: P2, h: P2, l1: number, l2: number, bend: number): {e: P2; h: P2} => {
  let dx = h[0] - s[0], dy = h[1] - s[1];
  let L = Math.hypot(dx, dy) || 1;
  const max = l1 + l2 - 2;
  if (L > max) { dx *= max / L; dy *= max / L; L = max; }
  const a = (l1 * l1 - l2 * l2 + L * L) / (2 * L), q = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const ux = dx / L, uy = dy / L;
  return {e: [s[0] + ux * a - uy * q * bend, s[1] + uy * a + ux * q * bend], h: [s[0] + dx, s[1] + dy]};
};

export const Person: React.FC<BodyProps> = (p) => {
  const {who, outfit = 'travel', x = 0, y = 0, scale = 1, flip, handL, handR, bendL = 1, bendR = -1, itemL, itemR, hunch = 0, lean = 0, walk, breathe = 0, dim = 0, dimTo = '#0A1020', hat} = p;
  const J = who === 'jason', win = outfit === 'winter';
  const d: Col = (c) => (dim ? hexMix(c, dimTo, dim) : c);
  const S = (J ? 1 : 0.94) * scale;
  const top = win ? (J ? [C.coatJ, C.coatJLo, C.coatJHi] : [C.coatC, C.coatCLo, C.coatCHi]) : J ? [C.hoodie, C.hoodieLo, C.hoodieHi] : [C.cardi, C.cardiLo, '#FFF8EA'];
  const [tc, tl, th] = top.map(d);
  const leg = d(J ? C.beige : C.jeans), legLo = d(J ? C.beigeLo : C.jeansLo);
  const skin = d(J ? C.skinJ : C.skinC), skinS = d(J ? C.skinJS : C.skinCS);
  const sw = J ? 100 : 82; // half shoulder width
  const sh = -772 - hunch * 20 - breathe;
  const sleeve = (win ? 66 : 54) * (J ? 1 : 0.88);
  const AL = J ? 168 : 160, FL = J ? 160 : 152;
  const hl: P2 = handL ?? [-sw - 20, -424], hr: P2 = handR ?? [sw + 20, -424];
  const armL = ik([-sw + 8, sh + 30], hl, AL, FL, bendL), armR = ik([sw - 8, sh + 30], hr, AL, FL, bendR);
  const legs = ([-1, 1] as const).map((s) => {
    const ph = walk === undefined ? 0 : walk + (s > 0 ? Math.PI : 0);
    const foot: P2 = walk === undefined ? [s * 46, -26] : [s * 24 + Math.sin(ph) * 100, -26 - Math.max(0, Math.cos(ph)) * 44];
    return {s, foot, k: ik([s * 38, -480], foot, 232, 232, walk === undefined ? -s * 0.2 : -1)};
  });
  const arm = (a: {e: P2; h: P2}, s: P2, key: string, item?: React.ReactNode) => {
    const ang = (Math.atan2(a.h[1] - a.e[1], a.h[0] - a.e[0]) * 180) / Math.PI;
    const cuff: P2 = [a.e[0] + (a.h[0] - a.e[0]) * 0.88, a.e[1] + (a.h[1] - a.e[1]) * 0.88];
    return (
      <g key={key}>
        <g transform={`translate(${a.h[0]} ${a.h[1]}) rotate(${ang})`}>
          {win ? <g fill={d(C.knit)}><rect x={-14} y={-24} width={48} height={48} rx={22} /><ellipse cx={8} cy={-24} rx={16} ry={10} /></g>
            : <g fill={skin}><path d="M -24 -17 L 2 -20 C 22 -22 36 -12 36 0 C 36 14 22 22 4 20 L -24 17 Z" /><ellipse cx={8} cy={-19} rx={15} ry={8} transform="rotate(-18 8 -19)" /><path d="M 18 -6 L 33 -5 M 18 5 L 33 6" stroke={skinS} strokeWidth={2.6} strokeLinecap="round" /></g>}
        </g>
        <path d={`M ${s[0]} ${s[1]} L ${a.e[0]} ${a.e[1]} L ${cuff[0]} ${cuff[1]}`} stroke={tl} strokeWidth={sleeve + 2} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <path d={`M ${s[0]} ${s[1]} L ${a.e[0]} ${a.e[1]} L ${cuff[0]} ${cuff[1]}`} stroke={tc} strokeWidth={sleeve - 2} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        {win ? <path d={`M ${s[0]} ${s[1]} L ${a.e[0]} ${a.e[1]} L ${cuff[0]} ${cuff[1]}`} stroke={tl} strokeWidth={sleeve - 6} strokeDasharray="4 42" strokeDashoffset={-26} fill="none" opacity={0.6} /> : null}
        {item ? <g transform={`translate(${a.h[0]} ${a.h[1]})`}>{item}</g> : null}
      </g>
    );
  };
  const b = win ? 16 : 0;
  const body = `M ${-sw - b * 0.4} ${sh + 22} C ${-sw + 6} ${sh - 8} ${-52} ${sh - 22} -34 ${sh - 34} L 34 ${sh - 34} C 52 ${sh - 22} ${sw - 6} ${sh - 8} ${sw + b * 0.4} ${sh + 22} C ${sw + 6 + b} -660 ${sw - 6 + b} -560 ${sw - 4 + b} ${win ? -420 : -448} Q 0 ${win ? -404 : -434} ${-sw + 4 - b} ${win ? -420 : -448} C ${-sw + 6 - b} -560 ${-sw - 6 - b} -660 ${-sw - b * 0.4} ${sh + 22} Z`;
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -S : S} ${S})`}>
      {legs.map(({s, foot, k}) => (
        <g key={s}>
          <path d={`M ${s * 38} -480 L ${k.e[0]} ${k.e[1]} L ${foot[0]} ${foot[1] - 24}`} stroke={s > 0 ? legLo : leg} strokeWidth={J ? 72 : 64} fill="none" strokeLinejoin="round" strokeLinecap="butt" />
          <g transform={`translate(${foot[0]} ${foot[1]})`}>
            <path d="M -34 26 L -34 2 C -34 -22 -20 -28 0 -28 C 18 -28 26 -14 34 -4 C 44 4 46 14 46 26 Z" fill={d(C.shoe)} transform={walk === undefined && s < 0 ? 'scale(-1 1)' : undefined} />
            <rect x={-44} y={18} width={88} height={10} rx={5} fill={d(C.shoeLo)} />
          </g>
        </g>
      ))}
      <path d={`M ${J ? -76 : -70} -500 L ${J ? 76 : 70} -500 L ${J ? 74 : 70} -424 Q 0 -404 ${J ? -74 : -70} -424 Z`} fill={leg} />
      <g transform={`rotate(${lean} 0 -470)`}>
        {!win && J ? <path d={`M -66 ${sh - 8} C -84 ${sh - 66} -44 ${sh - 84} 0 ${sh - 84} C 44 ${sh - 84} 84 ${sh - 66} 66 ${sh - 8} Z`} fill={tl} /> : null}
        <clipPath id={`b${uid}`}><path d={body} /></clipPath>
        <rect x={-27} y={sh - 96} width={54} height={92} rx={20} fill={skinS} />
        <path d={body} fill={tc} />
        <g clipPath={`url(#b${uid})`}>
          <path d={`M ${sw - 34} -860 L 160 -860 L 160 -380 L ${sw - 52} -380 C ${sw - 20} -520 ${sw - 20} -680 ${sw - 34} -860 Z`} fill={tl} opacity={0.55} />
          {win ? (
            <g>
              {[-690, -622, -554, -486].map((yy) => <path key={yy} d={`M -150 ${yy} Q 0 ${yy + 16} 150 ${yy}`} stroke={tl} strokeWidth={6} fill="none" />)}
              {[-690, -622, -554, -486].map((yy) => <path key={yy} d={`M -90 ${yy + 13} Q -40 ${yy + 21} 0 ${yy + 22}`} stroke={th} strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />)}
              <path d="M 0 -800 L 0 -400" stroke={d('#EAF2F9')} strokeWidth={5} opacity={0.7} />
            </g>
          ) : J ? (
            <g>
              <path d={`M -34 ${sh - 34} Q 0 ${sh + 26} 34 ${sh - 34} L 40 ${sh - 24} Q 0 ${sh + 50} -40 ${sh - 24} Z`} fill={th} />
              <path d={`M -16 ${sh + 14} L -19 ${sh + 88} M 16 ${sh + 14} L 19 ${sh + 80}`} stroke={d('#DCE5F2')} strokeWidth={5} strokeLinecap="round" />
              <path d="M -58 -486 L -46 -574 L 46 -574 L 58 -486 Z" fill={th} opacity={0.55} />
              <rect x={-130} y={-466} width={260} height={40} fill={tl} />
            </g>
          ) : (
            <g>
              <path d={`M -30 ${sh - 40} L 30 ${sh - 40} L 40 -430 L -40 -430 Z`} fill={d(C.tee)} />
              <path d={`M -30 ${sh - 34} Q 0 ${sh + 8} 30 ${sh - 34} L 24 ${sh - 60} L -24 ${sh - 60} Z`} fill={skin} />
              <path d={`M -32 ${sh - 40} L -44 -430 M 32 ${sh - 40} L 44 -430`} stroke={tl} strokeWidth={13} />
              {[-690, -620, -550, -485].map((yy) => <circle key={yy} cx={-41} cy={yy} r={5} fill={d('#A98A5C')} />)}
              <rect x={-130} y={-466} width={84} height={40} fill={tl} opacity={0.7} /><rect x={46} y={-466} width={84} height={40} fill={tl} opacity={0.7} />
            </g>
          )}
        </g>
        <g transform={`translate(0 ${-925 - breathe * 1.2 + hunch * 14})`}>
          <Head {...p} d={d} hat={hat ?? win} hatColor={J ? C.coatJLo : C.coatCLo} />
        </g>
        {win ? <g><rect x={-62} y={sh - 62} width={124} height={50} rx={25} fill={d(J ? C.amberDeep : C.knit)} /><path d={`M 18 ${sh - 26} L 58 ${sh - 26} L 62 ${sh + 100} L 22 ${sh + 100} Z`} fill={d(J ? C.amberDeep : C.knit)} /><path d={`M 24 ${sh + 100} v 14 M 36 ${sh + 100} v 14 M 48 ${sh + 100} v 14 M 60 ${sh + 100} v 14`} stroke={d(J ? C.amberDeep : C.knitLo)} strokeWidth={5} /></g> : null}
        {arm(armL, [-sw + 8, sh + 30], 'l', itemL)}
        {arm(armR, [sw - 8, sh + 30], 'r', itemR)}
      </g>
    </g>
  );
};
