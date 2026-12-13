import React from 'react';
import {Composition} from 'remotion';
import {VideoA} from './A/VideoA';
import {VideoB} from './B/VideoB';
import {VideoC} from './C/VideoC';
import {FPS, H, video, W} from './lib/data';

export const Root: React.FC = () => (
  <>
    <Composition id="A-SevenThreads" component={VideoA} durationInFrames={video('A').frames} fps={FPS} width={W} height={H} />
    <Composition id="B-TheWords" component={VideoB} durationInFrames={video('B').frames} fps={FPS} width={W} height={H} />
    <Composition id="C-Prism" component={VideoC} durationInFrames={video('C').frames} fps={FPS} width={W} height={H} />
  </>
);
