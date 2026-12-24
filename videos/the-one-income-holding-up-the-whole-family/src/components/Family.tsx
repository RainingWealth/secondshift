import React from 'react';
import {CuteExpression, CuteGesture, CuteItem, CuteLook, CuteRig} from './characters/CuteRig';
import {Chair, TABLE_Y} from './Home';

export type Member = 'earner' | 'partner' | 'girl' | 'boy';
export const SPEC: Record<Member, {look: CuteLook; stature: number; chair: number}> = {
  earner: {look: 'daniel', stature: 1, chair: 1},
  partner: {look: 'rachel', stature: 1, chair: 1},
  girl: {look: 'girl', stature: .72, chair: .8},
  boy: {look: 'boy', stature: .75, chair: .8},
};
const SIZE = .8;

export type SitterProps = {
  who: Member; x: number; expression?: CuteExpression; gesture?: CuteGesture; item?: CuteItem; gaze?: {x?: number; y?: number};
  /** Draw the dining chair behind them. */
  seat?: boolean;
  /** Redraw arms over the table so the hands rest on it. */
  hands?: boolean;
  slump?: number; drop?: number; opacity?: number; lean?: number;
};

/** Seated at the table: hands rest on its back edge whatever the person's height. part picks the layer. */
export const Sitter: React.FC<SitterProps & {t: number; part: 'body' | 'hands'}> =
  ({who, x, part, seat = true, hands = true, drop = 0, gesture = 'onTable', opacity = 1, ...rest}) => {
    const s = SPEC[who];
    if (opacity <= 0 || (part === 'hands' && !hands)) return null;
    const rig = <CuteRig look={s.look} posture="seated" chair={false} size={SIZE} gesture={gesture} part={part === 'hands' ? 'arms' : 'all'}
      position={{x, y: TABLE_Y + 222 * SIZE * s.stature + drop}} {...rest}/>;
    const shadows = part === 'hands' && gesture === 'onTable'
      ? [-1, 1].map((side) => <ellipse key={side} cx={x + side * 30 * s.stature} cy={TABLE_Y + 27} rx={34 * s.stature} ry={9} fill="#120C0A" opacity=".3"/>) : null;
    return <g opacity={opacity}>
      {part === 'body' && seat ? <Chair x={x} s={s.chair}/> : null}
      {shadows}
      {rig}
    </g>;
  };
