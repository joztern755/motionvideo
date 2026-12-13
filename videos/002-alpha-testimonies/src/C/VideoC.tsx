import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {clip, FPS, scene} from '../lib/data';
import {ease, lerp, prog} from '../lib/anim';
import {AudioMix, Sfx} from '../lib/AudioMix';
import {loadFonts} from '../lib/fonts';
import {Grain, Vignette} from '../lib/ui';
import {C1Hook} from './C1Hook';
import {C2Daniel} from './C2Daniel';
import {C3Leonard} from './C3Leonard';
import {C4Ryan} from './C4Ryan';
import {C5Daniel} from './C5Daniel';
import {C6Ryan} from './C6Ryan';
import {C7Photo} from './C7Photo';
import {C8CTA} from './C8CTA';
import {Prism} from './prism';

loadFonts();

const S = (id: string) => scene('C', id);
const W = (id: string, i: number) => S(id).voiceFrom! + Math.round(clip(id).words[i][1] * FPS);

/** le -> r1: a huge out-of-focus prism passes through the foreground and hides the cut. */
const PrismPass: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  if (f < at - 10 || f > at + 8) return null;
  const p = prog(f, at - 10, at + 8, ease.inOut);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <AbsoluteFill style={{background: 'rgba(5,6,10,1)', opacity: 1 - Math.min(1, Math.abs(f - at) / 6)}} />
      <Prism id="pass" cx={lerp(1700, -600, p)} cy={980} size={1150} ry={0.6 + p * 0.8} rx={0.2} rz={-0.2} blur={10} glow={1.5} />
    </AbsoluteFill>
  );
};

/** r1 -> d2: the anamorphic flare opens into a band of light that fills the frame, then closes on the next scene. */
const FlareWipe: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  if (f < at - 10 || f > at + 9) return null;
  const h = f < at ? prog(f, at - 10, at, ease.expoIn) : 1 - prog(f, at, at + 9, ease.expoOut);
  const H = h * 2200;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: -100, top: 960 - H / 2, width: 1280, height: H, background: 'linear-gradient(180deg, rgba(122,215,255,0), rgba(190,235,255,0.9) 18%, #fff 50%, rgba(190,235,255,0.9) 82%, rgba(122,215,255,0))'}} />
    </AbsoluteFill>
  );
};

/** d2 -> r2: a frosted glass pane slides across; the cut happens behind the frost. */
const FrostSwipe: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  if (f < at - 11 || f > at + 11) return null;
  const p = prog(f, at - 11, at + 11, ease.inOut);
  const x = lerp(1100, -1700, p);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          left: x,
          top: -100,
          width: 1700,
          height: 2120,
          backdropFilter: 'blur(36px) brightness(1.15)',
          WebkitBackdropFilter: 'blur(36px) brightness(1.15)',
          background: 'linear-gradient(90deg, rgba(255,255,255,0.05), rgba(255,255,255,0.18) 20%, rgba(255,255,255,0.12) 80%, rgba(255,255,255,0.05))',
          borderLeft: '2px solid rgba(255,255,255,0.7)',
          borderRight: '2px solid rgba(255,255,255,0.4)',
        }}
      />
    </AbsoluteFill>
  );
};

export const VideoC: React.FC = () => {
  const ids = ['hook', 'd1', 'le', 'r1', 'd2', 'r2', 'photo', 'cta'];
  const Comp = {hook: C1Hook, d1: C2Daniel, le: C3Leonard, r1: C4Ryan, d2: C5Daniel, r2: C6Ryan, photo: C7Photo, cta: C8CTA} as const;
  const sfx: Sfx[] = [
    {at: 0, name: 'flare', gain: 0.45},
    {at: 7, name: 'shimmer', gain: 0.45},
    {at: 40, name: 'riser', gain: 0.35},
    {at: 62, name: 'whoosh', gain: 0.55},
    {at: W('d1', 4), name: 'shimmer', gain: 0.35},
    {at: S('le').from - 8, name: 'swipe', gain: 0.35},
    {at: W('le', 7), name: 'boom', gain: 0.4},
    {at: S('r1').from - 10, name: 'whoosh', gain: 0.6},
    {at: W('r1', 2), name: 'shimmer', gain: 0.35},
    {at: W('r1', 12), name: 'flare', gain: 0.5},
    {at: S('d2').from - 10, name: 'riser', gain: 0.3},
    {at: W('d2', 0) - 4 + 8, name: 'tick', gain: 0.35},
    {at: W('d2', 2) - 4 + 8, name: 'tick', gain: 0.35},
    {at: W('d2', 5) + 4, name: 'boom', gain: 0.5},
    {at: W('d2', 5) + 5, name: 'stamp', gain: 0.3},
    {at: S('r2').from - 10, name: 'swipe', gain: 0.5},
    {at: W('r2', 9), name: 'boom', gain: 0.5},
    {at: S('photo').from - 16, name: 'riser', gain: 0.35},
    {at: S('photo').from + 12, name: 'shimmer', gain: 0.4},
    {at: S('cta').from - 10, name: 'whoosh', gain: 0.45},
    {at: S('cta').from + 22, name: 'tick', gain: 0.4},
  ];
  return (
    <AbsoluteFill style={{background: '#0a0b0f'}}>
      {ids.map((id) => {
        const s = S(id);
        const C = Comp[id as keyof typeof Comp];
        return (
          <Sequence key={id} from={s.from} durationInFrames={s.dur} name={id}>
            <C s={s} />
          </Sequence>
        );
      })}
      <PrismPass at={S('r1').from} />
      <FlareWipe at={S('d2').from} />
      <FrostSwipe at={S('r2').from} />
      <Vignette strength={0.45} />
      <Grain opacity={0.07} />
      <AudioMix k="C" sfx={sfx} musicGain={0.85} />
    </AbsoluteFill>
  );
};
