import React from 'react';
import {Composition, Still} from 'remotion';
import './fonts';
import {H, W} from './config/theme';
import {TL} from './lib/timeline';
import {AudioLayer} from './lib/audio';
import {Sheet} from './Sheet';
import {Thumb} from './Thumb';
import {Video, VideoProps} from './Video';
export const Root: React.FC = () => (
  <>
    <Composition id="Main" component={Video} durationInFrames={TL.totalFrames} fps={TL.fps} width={W} height={H} defaultProps={{debug: false, audio: true} satisfies VideoProps} />
    <Composition id="Mix" component={AudioLayer} durationInFrames={TL.totalFrames} fps={TL.fps} width={64} height={64} />
    <Still id="Thumb" component={Thumb} width={W} height={H} />
    <Still id="Sheet" component={Sheet} width={1920} height={1920} />
  </>
);
