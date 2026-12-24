import React from 'react';
import {Composition} from 'remotion';
import './fonts';
import {Video, VideoProps} from './Video';
import {TL} from './lib/timeline';
import {H, W} from './config/theme';
import {Thumbnail} from './Thumbnail';
import {CharacterSheet} from './CharacterSheet';

export const Root: React.FC = () => <>
  <Composition id="Main" component={Video} durationInFrames={TL.totalFrames} fps={TL.fps} width={W} height={H}
    defaultProps={{debug: false, audio: true} satisfies VideoProps} />
  <Composition id="Thumbnail" component={Thumbnail} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="CharacterSheet" component={CharacterSheet} durationInFrames={1} fps={30} width={1800} height={900} />
</>;
