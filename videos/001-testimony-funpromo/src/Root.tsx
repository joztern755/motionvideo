import React from 'react';
import {AbsoluteFill, Audio, Composition, staticFile} from 'remotion';
import {Flat} from './style-tests/Flat';
import {Clay} from './style-tests/Clay';
import {Collage} from './style-tests/Collage';
import {Doodle} from './style-tests/Doodle';
import {Main, TOTAL} from './Main';

const common = {durationInFrames: 120, fps: 30, width: 1080, height: 1920};
const withMusic = (C: React.FC) => () => (
  <AbsoluteFill>
    <C />
    <Audio src={staticFile('music-1.mp3')} />
  </AbsoluteFill>
);

export const Root: React.FC = () => (
  <>
    <Composition id="Style1-Flat" component={withMusic(Flat)} {...common} />
    <Composition id="Style2-Clay" component={withMusic(Clay)} {...common} />
    <Composition id="Style3-Collage" component={withMusic(Collage)} {...common} />
    <Composition id="Testimony-FunPromo" component={Main} durationInFrames={TOTAL} fps={30} width={1080} height={1920} defaultProps={{music: 'music-30s.mp3'}} />
    <Composition id="Style4-Doodle" component={withMusic(Doodle)} {...common} />
  </>
);
