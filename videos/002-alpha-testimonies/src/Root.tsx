import React from 'react';
import {Composition} from 'remotion';
import {VideoA} from './A/VideoA';
import {FPS, H, TOTAL_FRAMES, W} from './lib/data';

export const Root: React.FC = () => (
  <>
    <Composition id="A-SevenThreads" component={VideoA} durationInFrames={TOTAL_FRAMES} fps={FPS} width={W} height={H} />
  </>
);
