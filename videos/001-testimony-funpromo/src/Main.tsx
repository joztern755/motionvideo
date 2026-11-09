import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {S1Hook, S1_DUR} from './scenes/S1Hook';
import {S2Relatable, S2_DUR} from './scenes/S2Relatable';
import {S3BreakDown, S3_DUR} from './scenes/S3BreakDown';
import {S4Personal, S4_DUR} from './scenes/S4Personal';
import {S5Seasoned, S5_DUR} from './scenes/S5Seasoned';
import {S6Matters, S6_DUR} from './scenes/S6Matters';
import {S7CTA, S7_DUR} from './scenes/S7CTA';
import {GlobalWipe} from './kit';
import {C} from './shared';

export const SCENES = [
  {id: 'S1', C: S1Hook, d: S1_DUR},
  {id: 'S2', C: S2Relatable, d: S2_DUR},
  {id: 'S3', C: S3BreakDown, d: S3_DUR},
  {id: 'S4', C: S4Personal, d: S4_DUR},
  {id: 'S5', C: S5Seasoned, d: S5_DUR},
  {id: 'S6', C: S6Matters, d: S6_DUR},
  {id: 'S7', C: S7CTA, d: S7_DUR},
];
export const TOTAL = SCENES.reduce((a, s) => a + s.d, 0);

export const Main: React.FC<{music?: string}> = ({music = 'music-30s.mp3'}) => {
  let from = 0;
  return (
    <AbsoluteFill>
      {SCENES.map(({id, C, d}) => {
        const el = (
          <Sequence key={id} name={id} from={from} durationInFrames={d}>
            <C />
          </Sequence>
        );
        from += d;
        return el;
      })}
      <GlobalWipe
        cuts={(() => {
          const colors = [C.gold, C.ink, C.gold, C.ink, C.red, C.gold];
          let t = 0;
          return SCENES.slice(0, -1).map((s, i) => ({at: (t += s.d), color: colors[i]}));
        })()}
      />
      <Audio src={staticFile(music)} />
    </AbsoluteFill>
  );
};
