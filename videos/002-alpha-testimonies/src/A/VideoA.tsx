import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {scene} from '../lib/data';
import {ease, prog} from '../lib/anim';
import {AudioMix, Sfx} from '../lib/AudioMix';
import {loadFonts} from '../lib/fonts';
import {Grain, Vignette} from '../lib/ui';
import {A1Hook} from './A1Hook';
import {A2Daniel} from './A2Daniel';
import {A3Leonard} from './A3Leonard';
import {A4Ryan} from './A4Ryan';
import {A5Daniel} from './A5Daniel';
import {A6Ryan} from './A6Ryan';
import {A7Photo} from './A7Photo';
import {A8CTA} from './A8CTA';
import {THREAD_COLORS} from './threads';

loadFonts();

const S = (id: string) => scene('A', id);

/** Transition A2 -> A3: a thick luminous thread sweeps up across the frame (foreground pass-by). */
const ThreadWipe: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const p = prog(f, at - 8, at + 7, ease.inOut);
  if (p <= 0 || p >= 1) return null;
  const y = 2300 - p * 2900;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: -100, top: y, width: 1280, height: 520, transform: 'rotate(-8deg)', background: `linear-gradient(180deg, transparent, ${THREAD_COLORS[2]}88 30%, #fff 50%, ${THREAD_COLORS[6]}88 70%, transparent)`, filter: 'blur(6px)'}} />
    </AbsoluteFill>
  );
};

/** Transition A4 -> A5: warm light-leak flash on the beat. */
const LightLeak: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const p = 1 - Math.min(1, Math.abs(f - at) / 8);
  if (p <= 0) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen', opacity: p}}>
      <AbsoluteFill style={{background: 'radial-gradient(60% 40% at 30% 40%, rgba(255,200,120,1), transparent 70%), radial-gradient(50% 50% at 75% 65%, rgba(255,110,150,0.9), transparent 70%)'}} />
      <AbsoluteFill style={{background: '#fff', opacity: p * p * 0.7}} />
    </AbsoluteFill>
  );
};

/** Slow drifting aurora light for depth across the whole film. */
const Aurora: React.FC = () => {
  const f = useCurrentFrame();
  const a = (k: number, sp: number) => Math.sin(f / sp + k);
  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        mixBlendMode: 'screen',
        opacity: 0.32,
        background: [
          `radial-gradient(38% 22% at ${30 + a(0, 70) * 12}% ${22 + a(1, 90) * 6}%, rgba(247,200,115,0.55), transparent 70%)`,
          `radial-gradient(42% 26% at ${72 + a(2, 80) * 10}% ${48 + a(3, 110) * 8}%, rgba(255,122,154,0.45), transparent 70%)`,
          `radial-gradient(50% 28% at ${40 + a(4, 95) * 14}% ${82 + a(5, 75) * 5}%, rgba(127,227,214,0.35), transparent 70%)`,
        ].join(','),
      }}
    />
  );
};

export const VideoA: React.FC = () => {
  const ids = ['hook', 'd1', 'le', 'r1', 'd2', 'r2', 'photo', 'cta'];
  const Comp = {hook: A1Hook, d1: A2Daniel, le: A3Leonard, r1: A4Ryan, d2: A5Daniel, r2: A6Ryan, photo: A7Photo, cta: A8CTA} as const;
  const sfx: Sfx[] = [
    {at: 0, name: 'shimmer', gain: 0.5},
    {at: 1, name: 'tick', gain: 0.35},
    {at: S('d1').from - 78, name: 'riser', gain: 0.45},
    {at: S('d1').from - 6, name: 'whoosh', gain: 0.55},
    {at: S('d1').voiceFrom! + Math.round(2.16 * 30) - 2, name: 'shimmer', gain: 0.35},
    {at: S('le').from - 8, name: 'swipe', gain: 0.5},
    {at: S('le').voiceFrom! + Math.round(2.7 * 30), name: 'boom', gain: 0.4},
    {at: S('r1').from - 10, name: 'whoosh', gain: 0.6},
    {at: S('r1').voiceFrom! + Math.round(1.12 * 30), name: 'shimmer', gain: 0.3},
    {at: S('d2').from - 6, name: 'flare', gain: 0.5},
    {at: S('d2').voiceFrom! + Math.round(1.64 * 30) + 2, name: 'boom', gain: 0.55},
    {at: S('r2').from - 3, name: 'snap', gain: 0.5},
    {at: S('r2').from + 6, name: 'whoosh', gain: 0.5},
    {at: S('r2').from + 14, name: 'boom', gain: 0.4},
    {at: S('photo').from - 10, name: 'flare', gain: 0.5},
    {at: S('cta').from - 8, name: 'swipe', gain: 0.45},
    {at: S('cta').from + 20, name: 'tick', gain: 0.4},
  ];
  return (
    <AbsoluteFill style={{background: '#03040a'}}>
      {ids.map((id) => {
        const s = S(id);
        const C = Comp[id as keyof typeof Comp];
        return (
          <Sequence key={id} from={s.from} durationInFrames={s.dur} name={id}>
            <C s={s} />
          </Sequence>
        );
      })}
      <Aurora />
      <ThreadWipe at={S('le').from} />
      <LightLeak at={S('d2').from} />
      <Vignette strength={0.5} />
      <Grain opacity={0.1} />
      <AudioMix k="A" sfx={sfx} musicGain={0.85} />
    </AbsoluteFill>
  );
};
