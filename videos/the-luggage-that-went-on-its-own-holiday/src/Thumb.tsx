import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, H} from './config/theme';
import {Camera, Layer} from './components/Camera';
import {Person} from './components/characters/Couple';
import {Conveyor} from './components/environment/Conveyor';
import {SnowFront, SwissOutside} from './components/environment/Swiss';
import {SpainHall} from './components/environment/Spain';
import {Breath} from './components/environment/Weather';
import {Phone} from './components/props/Phone';
import {Suitcase} from './components/props/Suitcase';
import {Svg} from './scenes/S1';

export const Thumb: React.FC = () => (
  <AbsoluteFill>
    <div style={{position: 'absolute', inset: 0, transform: 'translateX(270px)'}}>
      <Camera cx={540} cy={960} z={1}><SpainHall g={40} /><Layer><Svg><Conveyor top={1420} tone="spain" x={-400} w={1900} h={200} /><Suitcase x={556} y={1414} scale={1.32} swing={8} /></Svg></Layer></Camera>
    </div>
    <div style={{position: 'absolute', inset: 0, clipPath: `polygon(0 0, 560px 0, 520px ${H}px, 0 ${H}px)`}}>
      <div style={{position: 'absolute', inset: 0, transform: 'translateX(-270px)'}}>
        <Camera cx={540} cy={960} z={1}><SwissOutside g={20} terminal="none" /><Layer><Svg>
          <Person who="jason" x={668} y={1890} scale={1.12} turn={-0.6} gx={-5} smile={-0.35} worry={0.95} cold={0.95} hunch={1} handL={[36, -606]} handR={[-40, -648]} dim={0.06} dimTo="#33537A" />
          <Person who="chloe" x={408} y={1930} scale={1.14} turn={0.15} gx={0} gy={2} raise={1} open={1.4} smile={-0.4} talk={0.85} cold={0.95} hunch={0.8} handL={[62, -640]} handR={[-46, -560]} itemL={<Phone rot={-10} />} dim={0.04} dimTo="#33537A" />
          <Breath g={22} x={330} y={900} dir={-1} />
        </Svg></Layer></Camera>
        <SnowFront g={12} amount={1.5} />
      </div>
    </div>
    <Svg><path d={`M 560 0 L 520 ${H}`} stroke={C.white} strokeWidth={16} /></Svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(12,20,34,0.94) 0%, rgba(12,20,34,0.84) 25%, rgba(12,20,34,0) 36%)'}} />
    <div style={{position: 'absolute', left: 60, right: 60, top: 236, textAlign: 'center', fontFamily: FONT.display, fontWeight: 900, fontSize: 122, whiteSpace: 'nowrap', lineHeight: 1.0, letterSpacing: '-0.035em', color: C.white}}>OUR LUGGAGE<br />WENT TO <span style={{color: C.amber}}>SPAIN.</span></div>
  </AbsoluteFill>
);
