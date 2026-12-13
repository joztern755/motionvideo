import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {clip, FPS, TOTAL_FRAMES, video, VideoKey} from './data';

export type Sfx = {at: number; name: string; gain?: number};

/** Music starts exactly 4 beats into each track (an integer number of beats keeps the beat grid aligned),
 *  so each track's own written ending decays to silence by 0:30 instead of being cut off. */
export const MUSIC_OFFSET: Record<VideoKey, number> = {A: 80, B: 80, C: 80}; // all on track 3 (90 BPM): 4 beats = 80 frames

/** Music ducked under every voice clip, the five voice clips, and the per-video sound design. */
export const AudioMix: React.FC<{k: VideoKey; sfx: Sfx[]; musicGain?: number; duckTo?: number}> = ({
  k,
  sfx,
  musicGain = 0.9,
  duckTo = 0.3,
}) => {
  const v = video(k);
  const voiced = v.scenes.filter((s) => s.voiceFrom !== undefined);
  const duck = (f: number) => {
    let g = 1;
    for (const s of voiced) {
      const a = s.voiceFrom!;
      const b = a + Math.round(clip(s.id).dur * FPS);
      // 5-frame attack before the voice, 10-frame release after
      if (f >= a - 5 && f <= b + 10) {
        const inA = Math.min(1, (f - (a - 5)) / 5);
        const outR = f > b ? 1 - (f - b) / 10 : 1;
        g = Math.min(g, 1 - (1 - duckTo) * Math.max(0, Math.min(inA, outR)));
      }
    }
    return g;
  };
  return (
    <>
      <Audio src={staticFile(v.track.replace('music/', 'music/'))} volume={(f) => musicGain * duck(f)} startFrom={MUSIC_OFFSET[k]} endAt={MUSIC_OFFSET[k] + TOTAL_FRAMES} />
      {voiced.map((s) => (
        <Sequence key={s.id} from={s.voiceFrom!} durationInFrames={Math.round(clip(s.id).dur * FPS) + 2}>
          <Audio src={staticFile(clip(s.id).file)} volume={1} />
        </Sequence>
      ))}
      {sfx.map((x, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(x.at))} durationInFrames={90}>
          <Audio src={staticFile(`sfx/${x.name}.wav`)} volume={x.gain ?? 0.6} />
        </Sequence>
      ))}
    </>
  );
};
