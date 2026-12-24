import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from './config/theme';
import {Captions} from './components/Captions';
import {Grain, SafeZones, Vignette} from './components/Overlays';
import {SceneWindow} from './lib/scene';
import {TL} from './lib/timeline';
import {DisruptionScene} from './scenes/Disruption';
import {HouseholdScene} from './scenes/Household';
import {BillsScene} from './scenes/Bills';
import {InterruptionScene} from './scenes/Interruption';
import {AssumptionScene} from './scenes/Assumption';
import {ReframeScene} from './scenes/Reframe';
import {DistinctionScene} from './scenes/Distinction';
import {ActionScene} from './scenes/Action';
import {AudioLayer} from './lib/audio';

export type VideoProps = {debug: boolean; audio: boolean};
const SCENE_LAYOUTS: Record<string, React.ComponentType> = {
  disruption: DisruptionScene, household: HouseholdScene, bills: BillsScene, interruption: InterruptionScene,
  assumption: AssumptionScene, reframe: ReframeScene, distinction: DistinctionScene, action: ActionScene,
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
