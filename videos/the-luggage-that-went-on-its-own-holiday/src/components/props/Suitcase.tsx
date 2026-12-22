import React from 'react';
import {C} from '../../config/theme';

/**
 * THE suitcase. Origin = floor centre between the wheels. Shell is 300 x 420, wheels add 26, handle up to 150 above.
 * Used in every shot so it never changes design. No face, no limbs.
 */
export const CASE = {w: 300, h: 420, wheel: 26} as const;

export const Tag: React.FC<{swing?: number}> = ({swing = 0}) => (
  <g transform={`rotate(${swing})`}>
    <path d="M 0 0 C -4 10 4 16 0 26" stroke={C.caseDark} strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M -22 38 L -10 24 L 10 24 L 22 38 L 22 104 Q 22 110 16 110 L -16 110 Q -22 110 -22 104 Z" fill={C.tag} />
    <path d="M 10 24 L 22 38 L 22 104 Q 22 110 16 110 L 8 110 Z" fill={C.tagDark} opacity={0.6} />
    <circle cx={0} cy={36} r={5} fill="#FFF3DC" />
    <rect x={-13} y={56} width={26} height={6} rx={3} fill="#FFF3DC" opacity={0.92} /><rect x={-13} y={70} width={18} height={6} rx={3} fill="#FFF3DC" opacity={0.7} />
  </g>
);

/** Shell only, local box 0,0 -> 300,420 (used by the closing lid as well). */
export const Shell: React.FC = () => {
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <g>
      <defs>
        <linearGradient id={`s${id}`} x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor={C.caseHi} /><stop offset="0.45" stopColor={C.case} /><stop offset="1" stopColor={C.caseLo} /></linearGradient>
      </defs>
      <rect x={0} y={0} width={300} height={420} rx={44} fill={`url(#s${id})`} />
      {[62, 106, 150, 194, 238].map((x) => (
        <g key={x}><rect x={x - 7} y={44} width={14} height={332} rx={7} fill={C.caseLo} opacity={0.75} /><rect x={x - 7} y={44} width={5} height={332} rx={2.5} fill={C.caseDark} opacity={0.35} /></g>
      ))}
      <path d="M 26 92 Q 26 26 92 24" stroke="#FFF1C4" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} />
      {[[0, 0, 1, 1], [300, 0, -1, 1], [0, 420, 1, -1], [300, 420, -1, -1]].map(([x, y, a, b], i) => (
        <path key={i} transform={`translate(${x} ${y}) scale(${a} ${b})`} d="M 0 74 L 0 44 A 44 44 0 0 1 44 0 L 74 0 C 74 20 62 26 46 30 C 34 34 26 46 26 58 C 24 68 14 74 0 74 Z" fill={C.caseDark} opacity={0.55} />
      ))}
      <rect x={258} y={186} width={42} height={48} rx={8} fill="#5B6470" /><rect x={266} y={196} width={26} height={9} rx={4} fill="#C9D2DD" /><rect x={266} y={212} width={26} height={9} rx={4} fill="#C9D2DD" />
      <rect x={1.5} y={1.5} width={297} height={417} rx={43} fill="none" stroke={C.caseDark} strokeWidth={3} opacity={0.5} />
    </g>
  );
};

export const Suitcase: React.FC<{x?: number; y?: number; scale?: number; rotate?: number; handle?: number; swing?: number; roll?: number; shadow?: string; shadowOpacity?: number}> = ({
  x = 0, y = 0, scale = 1, rotate = 0, handle = 0, swing = 0, roll = 0, shadow = '#1A1208', shadowOpacity = 0.28,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx={8} cy={2} rx={176} ry={17} fill={shadow} opacity={shadowOpacity} />
    <g transform={`rotate(${rotate})`}>
      {handle > 0.01 ? <g><path d={`M -58 -440 L -58 ${-440 - 150 * handle} M 58 -440 L 58 ${-440 - 150 * handle}`} stroke="#AEB8C5" strokeWidth={11} /><rect x={-74} y={-456 - 150 * handle} width={148} height={26} rx={13} fill="#3A434F" /></g> : null}
      <path d="M -46 -446 C -46 -478 46 -478 46 -446" stroke="#3A434F" strokeWidth={15} fill="none" strokeLinecap="round" />
      {[-104, 104].map((wx) => (
        <g key={wx} transform={`translate(${wx} -16)`}><rect x={-15} y={-20} width={30} height={16} rx={4} fill="#3A434F" /><circle r={16} fill="#232A33" /><circle r={7} fill="#8894A3" /><path d="M 0 -12 L 0 12" stroke="#5B6470" strokeWidth={4} transform={`rotate(${roll})`} /></g>
      ))}
      <g transform="translate(-150 -446)"><Shell /></g>
      <g transform="translate(-52 -452)"><Tag swing={swing} /></g>
    </g>
  </g>
);

/**
 * Open suitcase seen from above, origin = centre of the right-hand tray. close 0 = flat open like a book, 1 = shut:
 * the lid folds over the tray and lands exactly on the closed Shell, so a cut to <Suitcase> at (x, y + 210*scale + 26*scale) matches.
 */
export const SuitcaseOpen: React.FC<{x?: number; y?: number; scale?: number; close?: number; children?: React.ReactNode; lidChildren?: React.ReactNode}> = ({x = 0, y = 0, scale = 1, close = 0, children, lidChildren}) => {
  const k = Math.cos(Math.PI * close); // 1 open .. -1 shut
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-150 - 300 * Math.max(0, k)} y={-196} width={300 + 300 * Math.max(0, k)} height={426} rx={44} fill="#3B2412" opacity={0.22} />
      <rect x={-150} y={-210} width={300} height={420} rx={44} fill={C.caseLo} /><rect x={-138} y={-198} width={276} height={396} rx={34} fill="#5A4632" /><rect x={-130} y={-190} width={260} height={380} rx={28} fill="#75604A" />
      {children}
      <g transform={`translate(-150 0) scale(${Math.abs(k) < 0.02 ? 0.02 : Math.abs(k)} ${1 + 0.05 * (1 - Math.abs(k))})`}>
        {k > 0 ? (
          <g><rect x={-300} y={-210} width={300} height={420} rx={44} fill={C.case} /><rect x={-288} y={-198} width={276} height={396} rx={34} fill="#5A4632" /><rect x={-280} y={-190} width={260} height={380} rx={28} fill="#80694F" />
            <rect x={-266} y={20} width={232} height={150} rx={16} fill="none" stroke="#A58B6C" strokeWidth={4} strokeDasharray="8 7" /><path d="M -266 20 L -34 20" stroke="#C9AE8B" strokeWidth={6} />{lidChildren}</g>
        ) : <g transform="translate(0 -210)"><Shell /></g>}
      </g>
      {close > 0.98 ? <g transform="translate(-52 -216)"><Tag /></g> : null}
    </g>
  );
};
