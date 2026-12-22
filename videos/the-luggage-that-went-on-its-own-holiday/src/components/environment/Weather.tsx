import React from 'react';
import {rand} from '../../lib/anim';
import {H, W} from '../../config/theme';
/** Snow for one depth plane. g = any running frame count. */
export const Snow: React.FC<{g: number; n?: number; size?: number; speed?: number; wind?: number; seed?: number; opacity?: number; w?: number; h?: number}> = ({g, n = 60, size = 5, speed = 5, wind = 1.6, seed = 1, opacity = 0.9, w = W, h = H}) => (
  <g opacity={opacity}>
    {Array.from({length: n}, (_, i) => {
      const a = rand(i + seed * 97), b = rand(i * 3.1 + seed * 13), c = rand(i * 7.7 + seed);
      const v = speed * (0.7 + 0.6 * c);
      const y = ((b * (h + 80) + (g + 400) * v) % (h + 80)) - 40;
      const x = (((a * (w + 160) - (g + 400) * wind * (0.7 + 0.6 * c) + Math.sin(g * 0.05 + i) * 14) % (w + 160)) + w + 160) % (w + 160) - 80;
      return <circle key={i} cx={x} cy={y} r={size * (0.55 + 0.7 * c)} fill="#fff" />;
    })}
  </g>
);
/** visible breath puff at (x,y), repeats */
export const Breath: React.FC<{g: number; x: number; y: number; dir?: number; every?: number; seed?: number}> = ({g, x, y, dir = 1, every = 44, seed = 0}) => {
  const p = (((g + seed) % every) + every) % every / every;
  return <g opacity={0.5 * Math.sin(Math.min(1, p * 1.25) * Math.PI)}>{[0, 1, 2].map((i) => <circle key={i} cx={x + dir * (12 + p * 70 + i * 13)} cy={y - p * 26 - i * 6} r={9 + p * 17 + i * 3} fill="#fff" opacity={0.55} />)}</g>;
};
