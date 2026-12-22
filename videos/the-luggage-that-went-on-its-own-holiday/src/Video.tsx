import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from './config/theme';
import {Captions} from './components/Captions';
import {Grain, SafeZones, Vignette} from './components/Overlays';
import {SceneWindow} from './lib/scene';
import {Scene1} from './scenes/S1';
import {Scene2} from './scenes/S2';
import {Scene3} from './scenes/S3';
import {Scene4} from './scenes/S4';
import {Scene5} from './scenes/S5';
import {Scene6} from './scenes/S6';
import {Scene7} from './scenes/S7';
import {Scene8} from './scenes/S8';
import {AudioLayer} from './lib/audio';
export type VideoProps = {debug: boolean; audio: boolean};
export const Video: React.FC<VideoProps> = ({debug, audio}) => (
  <AbsoluteFill style={{background: C.navy}}>
    <SceneWindow id="S1"><Scene1 /></SceneWindow>
    <SceneWindow id="S2"><Scene2 /></SceneWindow>
    <SceneWindow id="S3" pre={8} enter="fade"><Scene3 /></SceneWindow>
    <SceneWindow id="S4"><Scene4 /></SceneWindow>
    <SceneWindow id="S5"><Scene5 /></SceneWindow>
    <SceneWindow id="S6"><Scene6 /></SceneWindow>
    <SceneWindow id="S7" pre={6} enter="fade"><Scene7 /></SceneWindow>
    <SceneWindow id="S8" pre={8} enter="fade"><Scene8 /></SceneWindow>
    <Captions />
    <Vignette strength={0.22} />
    <Grain opacity={0.045} />
    {audio ? <AudioLayer /> : null}
    {debug ? <SafeZones /> : null}
  </AbsoluteFill>
);
