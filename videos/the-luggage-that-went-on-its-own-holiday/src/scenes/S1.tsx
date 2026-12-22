import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, H, W} from '../config/theme';
import {Camera, Layer} from '../components/Camera';
import {blink, Person, shiver, talk} from '../components/characters/Couple';
import {Conveyor} from '../components/environment/Conveyor';
import {SnowFront, SwissOutside} from '../components/environment/Swiss';
import {SpainHall} from '../components/environment/Spain';
import {Breath} from '../components/environment/Weather';
import {Phone} from '../components/props/Phone';
import {Suitcase} from '../components/props/Suitcase';
import {easeInOut, keys, mix, prog, tween} from '../lib/anim';
import {useClock} from '../lib/scene';

export const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', overflow: 'visible'}}>{children}</svg>;
export const T1 = {ping: 3, turn: 62, look: 84, push: 98} as const;

const PanelLabel: React.FC<{x: number; w: number; top: string; bottom: string; accent: string}> = ({x, w, top, bottom, accent}) => (
  <div style={{position: 'absolute', left: x, width: w, top: 232, textAlign: 'center', fontFamily: FONT.display}}>
    <div style={{display: 'inline-block', background: 'rgba(16,24,39,0.9)', borderRadius: 18, padding: '14px 24px 16px', borderBottom: `7px solid ${accent}`}}>
      <div style={{fontSize: 52, fontWeight: 900, color: C.white, letterSpacing: '0.01em', lineHeight: 1.05}}>{top}</div>
      <div style={{fontSize: 31, fontWeight: 700, color: accent, letterSpacing: '0.1em', marginTop: 5}}>{bottom}</div>
    </div>
  </div>
);

export const Scene1: React.FC = () => {
  const {t, g} = useClock();
  const p = prog(t, T1.push, 30, easeInOut);
  const zoom = Math.exp(Math.log(6.4) * prog(t, T1.push + 4, 27, easeInOut));
  const beltShift = 60 + t * 0.55;
  const caseX = 486 + t * 0.55; // eases to centre as the camera arrives
  const caseTop = 1190;
  const turnJ = tween(t, T1.turn, 26, -0.15, -0.95, easeInOut);
  const top = mix(560, -40, p), bot = mix(520, -80, p);
  const shake = 1 + tween(t, 0, 98, 0, 0.05, (x) => x);
  const jx = shiver(g, 3.4), cx = shiver(g, 3, 2);
  const chLook = keys(t, [[0, 0], [30, 0], [40, 1]]); // phone -> Jason
  const shock = keys(t, [[4, 0.4], [11, 1], [44, 0.75], [90, 0.5]]);
  return (
    <AbsoluteFill style={{background: C.gold2}}>
      {/* SPAIN */}
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${270 * (1 - p)}px)`}}>
        <Camera cx={mix(540, caseX, p)} cy={mix(960, caseTop - 236, p)} z={zoom * shake}>
          <SpainHall g={g} />
          <Layer depth={1}><Svg>
            <Conveyor top={caseTop + 14} shift={beltShift} tone="spain" x={-400} w={1900} h={170} />
            <Suitcase x={caseX} y={caseTop + 8} scale={1.0} swing={Math.sin(g * 0.16) * 9} />
          </Svg></Layer>
        </Camera>
      </div>
      {/* SWITZERLAND */}
      <div style={{position: 'absolute', inset: 0, clipPath: `polygon(0 0, ${top}px 0, ${bot}px ${H}px, 0 ${H}px)`}}>
        <div style={{position: 'absolute', inset: 0, transform: `translateX(${-270 - 200 * p}px)`}}>
          <Camera cx={540} cy={960} z={shake}>
            <SwissOutside g={g} terminal="none" />
            <Layer depth={1}><Svg>
              <ellipse cx={425} cy={1522} rx={120} ry={18} fill="#7F9AB5" opacity={0.6} /><ellipse cx={655} cy={1532} rx={110} ry={18} fill="#7F9AB5" opacity={0.6} />
              <Person who="jason" x={662 + jx} y={1520} scale={0.93} turn={turnJ} smile={keys(t, [[0, 0.1], [60, 0.05], [84, -0.3]])} worry={keys(t, [[0, 0.35], [62, 0.35], [88, 0.95]])}
                gx={turnJ * 6} open={blink(g) * keys(t, [[0, 1], [84, 1], [90, 1.2]])} cold={0.85} hunch={1} handL={[36, -606]} handR={[-40, -648]} bendL={1} bendR={-1} dim={0.08} dimTo="#33537A" />
              <Person who="chloe" x={418 + cx} y={1530} scale={0.95} turn={mix(-0.1, 0.55, chLook)} gx={mix(1, 5, chLook)} gy={mix(6, 0, chLook)} raise={shock} open={1 + 0.4 * shock} angry={keys(t, [[40, 0], [54, 0.55]])}
                smile={-0.35} talk={Math.max(talk('s1a', g), talk('s1b', g))} cold={0.85} hunch={0.8} handL={[62, -640]} handR={[-46, -560]} itemL={<Phone rot={-10} />} dim={0.05} dimTo="#33537A" />
              <Breath g={g} x={690} y={690} dir={1} /><Breath g={g} x={350} y={742} dir={-1} seed={20} />
            </Svg></Layer>
          </Camera>
          <SnowFront g={g} />
        </div>
      </div>
      {p < 0.98 ? <Svg><path d={`M ${top} 0 L ${bot} ${H}`} stroke={C.white} strokeWidth={14} /></Svg> : null}
      <div style={{opacity: 1 - prog(t, T1.push - 2, 8)}}>
        <PanelLabel x={52} w={480} top="SWITZERLAND" bottom="THE COUPLE" accent="#9CCBEA" />
        <PanelLabel x={562} w={466} top="SPAIN" bottom="THEIR LUGGAGE" accent={C.amber} />
      </div>
    </AbsoluteFill>
  );
};
