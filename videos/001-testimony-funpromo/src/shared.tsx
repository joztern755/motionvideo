import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig, Easing, staticFile, delayRender, continueRender} from 'remotion';

// Fonts served locally (Google Fonts files, Kingdomcity's site fonts)
export const SERIF = 'Instrument Serif';
export const SANS = 'Hanken Grotesk';
const faces: [string, string, string, string][] = [
  [SERIF, 'fonts/InstrumentSerif-Regular.woff2', 'normal', '400'],
  [SERIF, 'fonts/InstrumentSerif-Italic.woff2', 'italic', '400'],
  [SANS, 'fonts/HankenGrotesk-var.woff2', 'normal', '100 900'],
];
if (typeof document !== 'undefined') {
  const h = delayRender('local fonts');
  Promise.all(
    faces.map(([fam, file, style, weight]) => {
      const f = new FontFace(fam, `url(${staticFile(file)}) format('woff2')`, {style, weight});
      (document.fonts as any).add(f);
      return f.load();
    }),
  ).then(() => continueRender(h)).catch((e) => { console.error(e); continueRender(h); });
}
export const EMOJI = '"Noto Color Emoji"';

// Kingdomcity palette (pulled from kingdomcity.com CSS)
export const C = {
  cream: '#FCF9F1',
  paper: '#F4EEE1',
  sand: '#EAE1CF',
  ink: '#22201B',
  black: '#0A0A0A',
  gold: '#B8873A',
  goldSoft: '#E4C77E',
  muted: '#6F6558',
  red: '#EA0029', // Alpha red, accent only
};

// 9:16 safe zones (1080x1920): top 14%, bottom 20%, right 12%
export const SAFE = {top: 269, bottom: 1920 - 384, left: 72, right: 1080 - 130};

// Music: ~86 BPM -> one beat = 20.9 frames @30fps. Cuts on 2-beat (half-bar) grid.
export const BEAT = 30 * 60 / 86;
export const b = (n: number) => Math.round(n * BEAT);

// The same test copy for every style
export const CHAT = {
  group: 'Alpha Sunday 🍝',
  a: 'ok honest review of Alpha 👀',
  bLine: 'very relatable tbh',
  c: 'it answers the questions people carry in their hearts',
  quote: 'Alpha really answers those questions.',
  credit: '— someone in our Alpha group',
};

export const useSpring = (start: number, cfg: {damping?: number; stiffness?: number; mass?: number} = {}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - start, fps, config: {damping: 14, stiffness: 180, mass: 1, ...cfg}});
};

export const ease = (frame: number, start: number, dur: number, from = 0, to = 1) =>
  interpolate(frame, [start, start + dur], [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.exp),
  });

// Line wipes up from behind a mask
export const MaskLine: React.FC<{start: number; children: React.ReactNode; dur?: number; style?: React.CSSProperties}> = ({
  start,
  children,
  dur = 18,
  style,
}) => {
  const frame = useCurrentFrame();
  const y = ease(frame, start, dur, 110, 0);
  return (
    <div style={{overflow: 'hidden', paddingBottom: 8, ...style}}>
      <div style={{transform: `translateY(${y}%)`}}>{children}</div>
    </div>
  );
};

// Film / paper grain overlay
export const Grain: React.FC<{opacity?: number; seed?: number}> = ({opacity = 0.12, seed}) => {
  const frame = useCurrentFrame();
  const s = seed ?? frame % 6;
  return (
    <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, opacity, mixBlendMode: 'multiply', pointerEvents: 'none'}}>
      <filter id={`g${s}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={s} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#g${s})`} />
    </svg>
  );
};

export const TypingDots: React.FC<{color: string; size?: number; frame: number}> = ({color, size = 16, frame}) => (
  <div style={{display: 'flex', gap: size * 0.6}}>
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        style={{
          width: size,
          height: size,
          borderRadius: size,
          background: color,
          opacity: 0.35 + 0.65 * Math.max(0, Math.sin((frame - i * 4) / 4)),
        }}
      />
    ))}
  </div>
);
