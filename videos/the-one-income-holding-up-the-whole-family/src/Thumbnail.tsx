import React from 'react';
import {Canvas} from './components/Artwork';
import {BreakfastTop} from './components/Breakfast';
import {Opening} from './components/Opening';

export const Thumbnail: React.FC = () => <Canvas>
  <g transform="translate(540 1000) scale(1.08) translate(-540 -1000)"><BreakfastTop g={0} ring={1}/></g>
  <Opening/>
</Canvas>;
export default Thumbnail;
