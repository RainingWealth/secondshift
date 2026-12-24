import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from './config/theme';
import {Captions} from './components/Captions';
import {Grain, SafeZones, Vignette} from './components/Overlays';
import {SceneWindow} from './lib/scene';
import {TL} from './lib/timeline';
import {HookScene} from './scenes/Hook';
import {BuiltScene} from './scenes/Built';
import {DependScene} from './scenes/Depend';
import {BuyerScene} from './scenes/Buyer';
import {TeamScene} from './scenes/Team';
import {PlanScene} from './scenes/Plan';
import {LessonScene} from './scenes/Lesson';
import {CtaScene} from './scenes/Cta';
import {AudioLayer} from './lib/audio';

export type VideoProps = {debug: boolean; audio: boolean};
const SCENE_LAYOUTS: Record<string, React.ComponentType> = {
  hook: HookScene, built: BuiltScene, depend: DependScene, buyer: BuyerScene,
  team: TeamScene, plan: PlanScene, lesson: LessonScene, cta: CtaScene,
};

export const Video: React.FC<VideoProps> = ({debug, audio}) => (
  <AbsoluteFill style={{background: C.navy}}>
    {TL.scenes.map((scene) => {
      const Scene = SCENE_LAYOUTS[scene.id];
      return <SceneWindow key={scene.id} id={scene.id}><Scene /></SceneWindow>;
    })}
    <Captions />
    <Vignette strength={0.2} />
    <Grain opacity={0.045} />
    {debug ? <SafeZones /> : null}
    {audio ? <AudioLayer /> : null}
  </AbsoluteFill>
);
