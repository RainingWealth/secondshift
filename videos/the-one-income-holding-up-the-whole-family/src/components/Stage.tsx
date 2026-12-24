import React from 'react';
import {C} from '../config/theme';
import {clamp01} from '../lib/anim';
import {DiningTable, Room, Shot, View} from './Home';
import {Sitter, SitterProps} from './Family';

/** Camera positions shared by the scenes, so each cut lands where the last one ended. */
export const WIDE = {z: 1, sy: 850, px: 540};
export const BILLS_VIEW = {z: 1.055, sy: 765, px: 540};
export const STUDY = {z: 1.07, sy: 830, px: 560};
export const PLAN_VIEW = {z: .63, sy: 1228, px: 540};
export const END_VIEW = {z: .8, sy: 1128, px: 540};
export const EARNER_X = 195, GIRL_X = 432, BOY_X = 648, PARTNER_X = 878;

type Props = {
  g: number; view: Required<View>; time: number; turn?: number; people: SitterProps[];
  /** Between the room and the people. */
  behind?: React.ReactNode;
  /** On the table top, under the hands. */
  onTable?: React.ReactNode;
};

/** The one home: room, family behind the table, table, props, hands. The camera never quite stops (drift is on global time). */
export const Stage: React.FC<Props> = ({g, view, time, turn = 0, people, behind, onTable}) => {
  const v = {z: view.z * (1 + .007 * Math.sin(g / 70)), sy: view.sy + 3 * Math.sin(g / 53), px: view.px + 6 * Math.sin(g / 89)};
  return <Shot {...v}>
    <Room time={time} turn={turn} drift={Math.sin(g / 120) * 10}/>
    {behind}
    {people.map((p) => <Sitter key={p.who} {...p} t={g} part="body"/>)}
    <DiningTable time={time}/>
    {onTable}
    {people.map((p) => <Sitter key={p.who} {...p} t={g} part="hands"/>)}
  </Shot>;
};

/** The earner's pay running into the sheet's income row. p draws it; broken turns it into a stalled red dash. */
export const Feed: React.FC<{x: number; p: number; broken?: number; dim?: number; opacity?: number}> = ({x, p, broken = 0, dim = 0, opacity = 1}) => {
  if (p <= 0) return null;
  const d = `M${x + 6} 812C${Math.max(x + 110, 292)} 796 318 858 318 940`;
  return <g opacity={opacity} fill="none" strokeLinecap="round">
    <g opacity={(1 - broken) * (1 - dim * .4)}>
      <path d={d} pathLength={1} stroke={C.navy} strokeWidth="24" opacity=".45" strokeDasharray="1 1" strokeDashoffset={1 - clamp01(p)}/>
      <path d={d} pathLength={1} stroke={C.cyan} strokeWidth="15" strokeDasharray="1 1" strokeDashoffset={1 - clamp01(p)}/>
    </g>
    {broken > 0 ? <path d={d} stroke={C.red} strokeWidth="13" strokeDasharray="26 34" opacity={broken}/> : null}
  </g>;
};
