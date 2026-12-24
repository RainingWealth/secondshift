import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from './config/theme';
import {Captions} from './components/Captions';
import {Grain, SafeZones, Vignette} from './components/Overlays';
import {SceneWindow} from './lib/scene';
import {SCENE, segEnd, TL} from './lib/timeline';
import {useCurrentFrame} from 'remotion';
import {at} from './lib/act';

/** No caption over the six black frames, or over the wordless look on his face after her question. */
const StoryCaptions: React.FC = () => {
  const g = useCurrentFrame();
  const k = g - at('a2', 'accident');
  // Headlights and flash (k < 3): no grey strip, navy words on the white. Black frames: nothing.
  return <Captions hidden={(k >= 3 && k < 9) || (g >= segEnd('t3') + 3 && g < SCENE.covers.start)} band={!(k >= -5 && k < 3)} ink={k >= 0 && k < 3} />;
};
import {DisputeScene} from './scenes/Dispute';
import {AccidentScene} from './scenes/Accident';
import {AftermathScene} from './scenes/Aftermath';
import {BillsScene} from './scenes/Bills';
import {TurnScene} from './scenes/Turn';
import {CoversScene} from './scenes/Covers';
import {ActionScene} from './scenes/Action';
import {AudioLayer} from './lib/audio';

export type VideoProps = {debug: boolean; audio: boolean};
const SCENE_LAYOUTS: Record<string, React.ComponentType> = {
  dispute: DisputeScene, accident: AccidentScene, aftermath: AftermathScene, bills: BillsScene,
  turn: TurnScene, covers: CoversScene, action: ActionScene,
};

export const Video: React.FC<VideoProps> = ({debug, audio}) => (
  <AbsoluteFill style={{background: C.navy}}>
    {TL.scenes.map((scene) => {
      const Scene = SCENE_LAYOUTS[scene.id];
      return <SceneWindow key={scene.id} id={scene.id}><Scene /></SceneWindow>;
    })}
    <StoryCaptions />
    <Vignette strength={0.2} />
    <Grain opacity={0.045} />
    {debug ? <SafeZones /> : null}
    {audio ? <AudioLayer /> : null}
  </AbsoluteFill>
);
