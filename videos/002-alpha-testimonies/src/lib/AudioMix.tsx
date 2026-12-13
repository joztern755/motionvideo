import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {clip, FPS, video, VideoKey} from './data';

export type Sfx = {at: number; name: string; gain?: number};

/** Music starts exactly 4 beats into each track (an integer number of beats keeps the beat grid aligned),
 *  so each track's own written ending decays to silence by 0:30 instead of being cut off. */
// all on track 3 (90 BPM): A and C start 4 beats in (80 frames); B plays the whole track from 0
export const MUSIC_OFFSET: Record<VideoKey, number> = {A: 80, B: 0, C: 80};

/** Music ducked under every voice clip, the five voice clips, and the per-video sound design. */
/** Licensed transition SFX -> frames from file start to its peak, minus where the v1 synth peaked. */
const LICENSED: Record<string, number> = {whoosh: 14, swipe: 8, flare: 6};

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
      <Audio src={staticFile(v.track.replace('music/', 'music/'))} volume={(f) => musicGain * duck(f)} startFrom={MUSIC_OFFSET[k]} endAt={MUSIC_OFFSET[k] + v.frames} />
      {voiced.map((s) => (
        <Sequence key={s.id} from={s.voiceFrom!} durationInFrames={Math.round(clip(s.id).dur * FPS) + 2}>
          <Audio src={staticFile(clip(s.id).file)} volume={1} />
        </Sequence>
      ))}
      {sfx.map((x, i) => {
        // Transition sounds are licensed Epidemic Sound SFX, one download per video (public/sfx/licensed/<k>/).
        // LEAD shifts each file so its peak lands where the v1 synth sound peaked, keeping every cue time as written.
        const lic = LICENSED[x.name];
        const start = Math.round(x.at) - (lic ?? 0);
        const src = lic !== undefined ? `sfx/licensed/${k}/${x.name}.wav` : `sfx/${x.name}.wav`;
        return (
          <Sequence key={i} from={Math.max(0, start)} durationInFrames={90}>
            <Audio src={staticFile(src)} volume={x.gain ?? 0.6} startFrom={Math.max(0, -start)} />
          </Sequence>
        );
      })}
    </>
  );
};
