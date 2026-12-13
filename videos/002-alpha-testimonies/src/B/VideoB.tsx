import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {clip, FPS, scene} from '../lib/data';
import {ease, prog, rand} from '../lib/anim';
import {AudioMix, Sfx} from '../lib/AudioMix';
import {loadFonts} from '../lib/fonts';
import {Grain} from '../lib/ui';
import {B1Hook, KEY_FRAMES} from './B1Hook';
import {B2Daniel} from './B2Daniel';
import {B3Leonard} from './B3Leonard';
import {B4Ryan} from './B4Ryan';
import {B5Daniel} from './B5Daniel';
import {B6Ryan} from './B6Ryan';
import {B7Photo} from './B7Photo';
import {B8CTA} from './B8CTA';
import {INK, OffCtx, PAPER, RED} from './kit';

loadFonts();

const S = (id: string) => scene('B', id);
const W = (id: string, i: number) => S(id).voiceFrom! + Math.round(clip(id).words[i][1] * FPS);

// Pre-roll (frames a scene mounts early for an overlapping transition)
const PRE: Record<string, number> = {le: 8, r1: 6};
const CUBE = 8;
const WHIP = 6;

/** Per-scene transition transforms (cube d1->le, vertical whip le->r1). */
const sceneStyle = (id: string, f: number, dur: number): React.CSSProperties => {
  const cube = (deg: number): React.CSSProperties => ({transform: `perspective(2600px) translateZ(-540px) rotateY(${deg}deg) translateZ(540px)`, backfaceVisibility: 'hidden'});
  if (id === 'd1' && f > dur - CUBE) return cube(-90 * prog(f, dur - CUBE, dur, ease.inOut));
  if (id === 'le' && f < 0) return cube(90 * (1 - prog(f, -CUBE, 0, ease.inOut)));
  if (id === 'le' && f > dur - WHIP) {
    const p = prog(f, dur - WHIP, dur, ease.inOut);
    return {transform: `translateY(${-p * 1920}px)`, filter: `blur(${p * 24}px)`};
  }
  if (id === 'r1' && f < 0) {
    const p = prog(f, -WHIP, 0, ease.inOut);
    return {transform: `translateY(${(1 - p) * 1920}px)`, filter: `blur(${(1 - p) * 24}px)`};
  }
  return {};
};

const Scened: React.FC<{id: string; pre: number; dur: number; children: React.ReactNode}> = ({id, pre, dur, children}) => {
  const f = useCurrentFrame() - pre;
  return (
    <OffCtx.Provider value={pre}>
      <AbsoluteFill style={sceneStyle(id, f, dur)}>{children}</AbsoluteFill>
    </OffCtx.Provider>
  );
};

/** hook -> d1: venetian blinds close and reopen on the beat. */
const Blinds: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  if (f < at - 9 || f > at + 9) return null;
  const N = 12;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {Array.from({length: N}).map((_, i) => {
        const d = i * 0.4;
        const close = prog(f, at - 8 + d, at - 3 + d, ease.inOut);
        const open = prog(f, at + d * 0.5, at + 6 + d * 0.5, ease.inOut);
        const h = (1920 / N) * (f < at ? close : 1 - open);
        return <div key={i} style={{position: 'absolute', left: 0, top: (1920 / N) * i, width: 1080, height: h + 1, background: INK}} />;
      })}
    </AbsoluteFill>
  );
};

/** r1 -> d2: ink bleeds out from the full stop of JESUS. with a ragged edge. */
const InkBleed: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  if (f < at - 12 || f >= at + 1) return null;
  const p = prog(f, at - 12, at, ease.expoIn);
  const r = 20 + p * 2300;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={1080} height={1920}>
        <defs>
          <filter id="bleed">
            <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={3} seed={7} />
            <feDisplacementMap in="SourceGraphic" scale={90} />
          </filter>
        </defs>
        <circle cx={900} cy={1000} r={r} fill={INK} filter="url(#bleed)" />
      </svg>
    </AbsoluteFill>
  );
};

/** d2 -> r2: a grid of paper cells flips on at random, then off to reveal the next scene. */
const GridDissolve: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  if (f < at - 10 || f > at + 10) return null;
  const C = 8;
  const R = 14;
  const cw = 1080 / C;
  const ch = 1920 / R;
  const cells = [];
  for (let j = 0; j < R; j++)
    for (let i = 0; i < C; i++) {
      const o = rand(i + j * C, 3) * 5;
      const on = prog(f, at - 10 + o, at - 6 + o, ease.out);
      const off = prog(f, at + o, at + 4 + o, ease.out);
      const sc = f < at ? on : 1 - off;
      if (sc > 0.01) cells.push(<div key={i + '-' + j} style={{position: 'absolute', left: i * cw, top: j * ch, width: cw + 1, height: ch + 1, background: PAPER, transform: `scale(${sc})`}} />);
    }
  return <AbsoluteFill style={{pointerEvents: 'none'}}>{cells}</AbsoluteFill>;
};

/** photo -> cta: a red panel slams up over everything, then carries on up and out. */
const RedCover: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  if (f < at - 9 || f > at + 10) return null;
  const inP = prog(f, at - 9, at - 2, ease.expoOut);
  const outP = prog(f, at - 1, at + 8, ease.inOut);
  const y = f < at - 1 ? (1 - inP) * 1980 : -outP * 1980;
  const rot = f < at - 1 ? (1 - inP) * -6 : 0;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: -100, top: y - 60, width: 1280, height: 2040, background: RED, transform: `rotate(${rot}deg)`}} />
    </AbsoluteFill>
  );
};

export const VideoB: React.FC = () => {
  const ids = ['hook', 'd1', 'le', 'r1', 'd2', 'r2', 'photo', 'cta'];
  const Comp = {hook: B1Hook, d1: B2Daniel, le: B3Leonard, r1: B4Ryan, d2: B5Daniel, r2: B6Ryan, photo: B7Photo, cta: B8CTA} as const;
  const sfx: Sfx[] = [
    ...KEY_FRAMES.map((k) => ({at: k, name: 'key', gain: 0.2})),
    {at: 34, name: 'snap', gain: 0.4},
    ...[45, 50, 58, 62].map((k) => ({at: k, name: 'tick', gain: 0.35})),
    {at: S('d1').from - 8, name: 'swipe', gain: 0.45},
    ...[0, 1, 2, 3].map((i) => ({at: W('d1', i) - 2, name: 'tick', gain: 0.3})),
    {at: W('d1', 4), name: 'stamp', gain: 0.6},
    {at: W('d1', 5), name: 'whoosh', gain: 0.35},
    {at: S('le').from - CUBE, name: 'swipe', gain: 0.5},
    {at: W('le', 7), name: 'boom', gain: 0.45},
    {at: S('r1').from - WHIP, name: 'whoosh', gain: 0.6},
    {at: W('r1', 2), name: 'shimmer', gain: 0.3},
    {at: W('r1', 8) + 2, name: 'swipe', gain: 0.35},
    {at: W('r1', 12) + 3, name: 'flare', gain: 0.4},
    {at: S('d2').from - 12, name: 'whoosh', gain: 0.4},
    ...[59, 63, 67, 70].map((k) => ({at: S('d2').from + k, name: 'stamp', gain: 0.28})),
    {at: S('r2').from - 10, name: 'tick', gain: 0.4},
    {at: W('r2', 1) - 2, name: 'snap', gain: 0.35},
    {at: W('r2', 3) - 2, name: 'snap', gain: 0.35},
    {at: W('r2', 7) - 2, name: 'swipe', gain: 0.4},
    {at: W('r2', 9), name: 'boom', gain: 0.55},
    {at: S('photo').from + 66 - 78, name: 'riser', gain: 0.4}, // 2.6s riser lands on the mosaic -> photo cut
    {at: S('photo').from + 44, name: 'shimmer', gain: 0.4},
    {at: S('cta').from - 9, name: 'swipe', gain: 0.5},
    {at: S('cta').from + 20, name: 'stamp', gain: 0.45},
    {at: S('cta').from + 22, name: 'tick', gain: 0.4},
  ];
  return (
    <AbsoluteFill style={{background: INK}}>
      {ids.map((id) => {
        const s = S(id);
        const pre = PRE[id] ?? 0;
        const C = Comp[id as keyof typeof Comp];
        return (
          <Sequence key={id} from={s.from - pre} durationInFrames={s.dur + pre} name={id}>
            <Scened id={id} pre={pre} dur={s.dur}>
              <C s={s} />
            </Scened>
          </Sequence>
        );
      })}
      <Blinds at={S('d1').from} />
      <InkBleed at={S('d2').from} />
      <GridDissolve at={S('r2').from} />
      <RedCover at={S('cta').from} />
      <Grain opacity={0.08} blend="multiply" />
      <AudioMix k="B" sfx={sfx} musicGain={0.85} />
    </AbsoluteFill>
  );
};
