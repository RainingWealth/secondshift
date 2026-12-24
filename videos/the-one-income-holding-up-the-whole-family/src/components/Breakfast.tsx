import React from 'react';
import {C} from '../config/theme';
import {Label} from './Artwork';
import {HandBehind, HandInFront, LunchBox, Napkin} from './BreakfastExtras';
import {mix} from '../lib/anim';

/** Breakfast table from above. The phone is the hero; hand 0..1 brings the parent's hand to its edge. */
export const BreakfastTop: React.FC<{g: number; jitter?: number; hand?: number; pop?: number; ring?: number}> = ({g, jitter = 0, hand = 1, pop = 1, ring = 0}) => {
  const jx = Math.sin(g * 2.9) * 7 * jitter, jr = Math.sin(g * 3.7) * 1.1 * jitter;
  const toast = 'M-92 -62Q-100 -100 -58 -98Q0 -112 58 -98Q100 -100 92 -62V74Q92 92 74 92H-74Q-92 92 -92 74Z';
  return <g>
    <defs>
      <linearGradient id="wood" x2="1" y2="1"><stop stopColor="#8D6E55"/><stop offset="1" stopColor="#4C3B33"/></linearGradient>
      <linearGradient id="screen" x2="0" y2="1"><stop stopColor="#F3F6F8"/><stop offset="1" stopColor="#D5DEE5"/></linearGradient>
      <linearGradient id="sun" x2="1" y2="1"><stop stopColor="#FFE9C2" stopOpacity=".5"/><stop offset=".7" stopColor="#FFE9C2" stopOpacity="0"/></linearGradient>
    </defs>
    <rect x="-400" y="-400" width="1900" height="2800" fill="url(#wood)"/>
    {[-60, 170, 400, 640, 880, 1110].map((x) => <path key={x} d={`M${x} -400V2400`} stroke="#35281F" strokeWidth="5" opacity=".4"/>)}
    <path d="M-400 200L300 -400H760L-400 1000Z M-400 1330L1200 -400H1500V-300L-400 1750Z" fill="url(#sun)"/>
    {/* plate: one slice spread, one still plain */}
    <g transform="translate(120 690)">
      <circle cx="12" cy="18" r="214" fill="#1E1410" opacity=".35"/><circle r="210" fill="#E9E5DB"/><circle r="164" fill="none" stroke="#CBC6BA" strokeWidth="5"/>
      <g transform="translate(-30 60) rotate(-14)"><path d={toast} fill="#A8713F"/><path d={toast} transform="scale(.86)" fill="#E3BC82"/></g>
      <g transform="translate(26 -62) rotate(12)"><path d={toast} fill="#94602F"/><path d={toast} transform="scale(.86)" fill="#DDB478"/><path d="M-70 -72Q-10 -92 66 -74L62 -6Q20 22 -18 2Q-52 -8 -68 14Z" fill="#8FA04E"/><path d="M-50 -58Q0 -70 44 -58" stroke="#B4C273" strokeWidth="9" fill="none" strokeLinecap="round"/></g>
    </g>
    <g transform="translate(150 985) rotate(-62)"><rect x="-150" y="-9" width="160" height="22" rx="11" fill="#5B6675"/><path d="M8 -12H150Q176 0 150 14H8Z" fill="#C9D2D9"/><path d="M96 -12H150Q170 -2 156 8L100 4Z" fill="#8FA04E"/></g>
    {/* kaya jar and mug */}
    <g transform="translate(110 1235)"><circle cx="12" cy="16" r="104" fill="#1E1410" opacity=".35"/><circle r="100" fill="#D9DDDA"/><circle r="82" fill="#7F9044"/><path d="M-46 -10Q-10 -46 40 -18" stroke="#AEBD6B" strokeWidth="12" fill="none" strokeLinecap="round"/></g>
    <g transform="translate(960 660)"><circle cx="12" cy="18" r="122" fill="#1E1410" opacity=".35"/><path d="M96 34q74 26 44 82q-34 34 -76 -14" fill="none" stroke="#3E5A78" strokeWidth="22"/><circle r="116" fill="#4C6C8E"/><circle r="94" fill="#5A3A28"/><path d="M-50 -20Q-20 -58 34 -46" stroke="#A97A55" strokeWidth="10" fill="none" strokeLinecap="round"/></g>
    <Napkin/>
    <LunchBox/>
    <g transform={`translate(${mix(560, 0, hand)} ${mix(240, 0, hand)})`}><HandBehind/></g>
    {/* phone */}
    <g transform={`translate(${540 + jx} 1000) rotate(${jr - 2})`}>
      <rect x="-226" y="-446" width="480" height="930" rx="66" fill="#170F0C" opacity=".45"/>
      <rect x="-240" y="-465" width="480" height="930" rx="66" fill="#141B29" stroke="#3B4D66" strokeWidth="6"/>
      <rect x="-216" y="-440" width="432" height="880" rx="46" fill="url(#screen)"/>
      <path d="M-216 -330V-394Q-216 -440 -170 -440H170Q216 -440 216 -394V-330Z" fill="#30445F"/>
      <circle cx="-150" cy="-383" r="30" fill="#7D91AB"/><rect x="-100" y="-398" width="190" height="16" rx="8" fill="#B7C1D1"/><rect x="-100" y="-372" width="110" height="12" rx="6" fill="#7D91AB"/>
      <rect x="-190" y="-292" width="230" height="64" rx="26" fill="#BCC7D0"/><rect x="-164" y="-268" width="150" height="14" rx="7" fill="#93A1AE"/>
      <g transform={`translate(196 -196) scale(${mix(.86, 1, pop) + ring * .03}) translate(-196 196)`}>
        <path d="M-150 -196H168Q198 -196 198 -166V18Q198 34 192 46L208 82L158 48H-150Q-182 48 -182 18V-166Q-182 -196 -150 -196Z" fill={C.navy2} stroke={C.amber} strokeWidth={9 * ring}/>
        {['I can’t come', 'to work', 'today.'].map((l, i) => <Label key={l} x={-154} y={-128 + i * 66} size={57} weight={800}>{l}</Label>)}
      </g>
      <rect x="-190" y="120" width="380" height="60" rx="30" fill="#fff"/><rect x="-164" y="143" width="150" height="14" rx="7" fill="#C3CCD4"/>
      <path d="M-216 206H216V394Q216 440 170 440H-170Q-216 440 -216 394Z" fill="#BFC9D3"/>
      {[[10, -204], [9, -184], [7, -144]].map(([n, x0], r) => Array.from({length: n}, (_, i) => <rect key={`${r}-${i}`} x={x0 + i * 41.4} y={222 + r * 56} width="35" height="44" rx="7" fill="#F7F9FB"/>))}
      <rect x="-112" y="392" width="224" height="36" rx="8" fill="#F7F9FB"/>
    </g>
    <g transform={`translate(${mix(560, 0, hand)} ${mix(240, 0, hand)})`}><HandInFront/></g>
  </g>;
};
