import React from 'react';
import {C} from '../config/theme';
import {mix} from '../lib/anim';
import {INCOME_START} from './Budget';
import {DiningTable, Room, Shot, View} from './Home';
import {Sitter, SitterProps} from './Family';

/** Camera positions shared by the scenes, so each cut lands where the last one ended. */
export const WIDE = {z: 1, sy: 850, px: 540};
export const BILLS_VIEW = {z: 1.02, sy: 765, px: 540};
export const STUDY = {z: 1.04, sy: 825, px: 535};
export const PLAN_VIEW = {z: .63, sy: 1228, px: 540};
export const END_VIEW = {z: .8, sy: 1128, px: 540};
export const EARNER_X = 188, GIRL_X = 405, BOY_X = 620, PARTNER_X = 884;

type Props = {
  g: number; view: Required<View>; time: number; turn?: number; people: SitterProps[];
  /** Between the room and the people. */
  behind?: React.ReactNode;
  /** On the table top, under the hands. */
  onTable?: React.ReactNode;
  /** Held up in front of everyone. */
  front?: React.ReactNode;
};

/** The one home: room, family behind the table, table, props, hands. The camera never quite stops (drift is on global time). */
export const Stage: React.FC<Props> = ({g, view, time, turn = 0, people, behind, onTable, front}) => {
  const v = {z: view.z * (1 + .007 * Math.sin(g / 70)), sy: view.sy + 3 * Math.sin(g / 53), px: view.px + 6 * Math.sin(g / 89)};
  return <Shot {...v}>
    <Room time={time} turn={turn} drift={Math.sin(g / 120) * 10}/>
    {behind}
    {people.map((p) => <Sitter key={p.who} {...p} t={g} part="body"/>)}
    <DiningTable time={time}/>
    {onTable}
    {people.map((p) => <Sitter key={p.who} {...p} t={g} part="hands"/>)}
    {front}
  </Shot>;
};

/** Pay leaving the earner's hands at the table edge and running into the sheet's income row. A passing pulse: only the row stays. */
export const Pulse: React.FC<{p: number}> = ({p}) => {
  if (p <= 0 || p >= 1) return null;
  const d = `M${EARNER_X + 30} 866C${EARNER_X + 90} 862 312 884 ${INCOME_START[0]} ${INCOME_START[1]}`;
  return <g fill="none" strokeLinecap="round">
    <path d={d} pathLength={1} stroke={C.navy} strokeWidth="26" opacity=".35" strokeDasharray=".45 2" strokeDashoffset={mix(.45, -1, p)}/>
    <path d={d} pathLength={1} stroke={C.cyan} strokeWidth="17" strokeDasharray=".45 2" strokeDashoffset={mix(.45, -1, p)}/>
  </g>;
};
