import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, SANS, SERIF, EMOJI, Grain, useSpring, ease} from './shared';

// ===== Clay × Collage kit =====
// Collage = the world (paper, real taped prints, torn scraps, marker, cut-out words) — animated on 3s (stop-motion).
// Clay = the conversation (puffy bubbles, cards, spheres) — smooth bouncy springs.

export const STEP = 3;
export const stepped = (f: number) => Math.floor(f / STEP) * STEP;

export const TORN =
  'polygon(0% 6%, 4% 0%, 12% 4%, 20% 0%, 31% 5%, 42% 1%, 55% 4%, 66% 0%, 78% 5%, 88% 1%, 96% 4%, 100% 0%, 99% 92%, 95% 100%, 84% 96%, 72% 100%, 60% 95%, 48% 100%, 36% 96%, 24% 100%, 13% 95%, 4% 100%, 0% 94%)';

export const clayShadow = (tint = 'rgba(184,135,58,.22)') =>
  `0 34px 60px rgba(34,32,27,.20), 0 10px 18px rgba(34,32,27,.10), inset 0 -14px 24px ${tint}, inset 0 10px 18px rgba(255,255,255,.95)`;
export const clayShadowDark =
  '0 34px 60px rgba(34,32,27,.30), inset 0 -14px 24px rgba(0,0,0,.45), inset 0 10px 18px rgba(255,255,255,.18)';

export const PaperBG: React.FC<{children?: React.ReactNode; tone?: string}> = ({children, tone = C.paper}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: tone, overflow: 'hidden'}}>
      {children}
      <Grain opacity={0.16} seed={Math.floor(frame / STEP) % 4} />
    </AbsoluteFill>
  );
};

export const Tape: React.FC<{style: React.CSSProperties}> = ({style}) => (
  <div style={{position: 'absolute', width: 170, height: 52, background: 'rgba(228,199,126,.78)', boxShadow: '0 2px 4px rgba(0,0,0,.08)', ...style}} />
);

// Real photo as a taped print — slams in on 3s
export const Print: React.FC<{src: string; x: number; y: number; w: number; rot: number; start: number; crop?: number}> = ({src, x, y, w, rot, start, crop}) => {
  const f = stepped(useCurrentFrame());
  const t = f - start;
  if (t < 0) return null;
  const scale = t < 3 ? 1.25 : t < 6 ? 0.96 : 1;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, padding: 18, paddingBottom: 56, background: '#fff', boxShadow: '0 18px 40px rgba(34,32,27,.25)', transform: `rotate(${rot + (t < 6 ? 3 : 0)}deg) scale(${scale})`}}>
      <div style={{width: '100%', height: crop ?? 'auto', overflow: 'hidden'}}>
        <Img src={staticFile(src)} style={{width: '100%', height: crop ? '100%' : 'auto', objectFit: 'cover', display: 'block', filter: 'sepia(.22) contrast(1.05) saturate(.95)'}} />
      </div>
      <Tape style={{top: -24, left: w / 2 - 85, transform: 'rotate(-4deg)'}} />
    </div>
  );
};

export const Scrap: React.FC<{x: number; y: number; w: number; h: number; rot: number; color?: string; start: number; from?: number}> = ({x, y, w, h, rot, color = C.gold, start, from = 500}) => {
  const f = stepped(useCurrentFrame());
  const t = f - start;
  const dy = t < 0 ? from : t < 3 ? from * 0.15 : 0;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: color, clipPath: TORN, transform: `rotate(${rot}deg) translateY(${dy}px)`}} />;
};

export const Sphere: React.FC<{x: number; y: number; r: number; tone: 'gold' | 'red' | 'cream'; delay: number}> = ({x, y, r, tone, delay}) => {
  const frame = useCurrentFrame();
  const s = useSpring(delay, {damping: 9, stiffness: 120});
  const bob = Math.sin((frame + delay * 7) / 14) * 14;
  const map = {gold: [C.goldSoft, C.gold], red: ['#FF6B7F', C.red], cream: ['#FFFFFF', C.cream]}[tone];
  return (
    <div style={{position: 'absolute', left: x, top: y + bob, width: r, height: r, borderRadius: r, background: `radial-gradient(circle at 32% 28%, ${map[0]} 0%, ${map[1]} 55%, rgba(0,0,0,.25) 120%)`, boxShadow: '0 40px 50px rgba(34,32,27,.22)', transform: `scale(${s})`}} />
  );
};

export const ChatHeader: React.FC<{text: string; start?: number}> = ({text, start = 0}) => {
  const s = useSpring(start, {damping: 12, stiffness: 160});
  return (
    <div style={{alignSelf: 'flex-start', background: C.cream, color: C.ink, fontFamily: `${SANS}, ${EMOJI}`, fontWeight: 800, fontSize: 32, padding: '16px 30px', borderRadius: 40, boxShadow: clayShadow(), transform: `scale(${0.6 + 0.4 * s})`, opacity: s > 0.01 ? 1 : 0, transformOrigin: 'left center'}}>
      {text}
    </div>
  );
};

export const ClayBubble: React.FC<{start: number; text: string; dark?: boolean; maxW?: number; size?: number; children?: React.ReactNode}> = ({start, text, dark, maxW = 760, size = 50, children}) => {
  const frame = useCurrentFrame();
  const s = useSpring(start, {damping: 8, stiffness: 150});
  const floatY = Math.sin((frame - start) / 16) * 4;
  return (
    <div
      style={{
        position: 'relative', alignSelf: 'flex-start', maxWidth: maxW,
        background: dark ? C.ink : C.cream, color: dark ? C.cream : C.ink,
        padding: '34px 44px', borderRadius: 64,
        fontFamily: `${SANS}, ${EMOJI}`, fontWeight: 600, fontSize: size, lineHeight: 1.2,
        boxShadow: dark ? clayShadowDark : clayShadow(),
        opacity: s > 0.01 ? 1 : 0,
        transform: `translateY(${(1 - s) * 120 + floatY}px) scale(${0.7 + 0.3 * s}) rotate(${(1 - s) * -6}deg)`,
        transformOrigin: 'left bottom',
      }}
    >
      {text}
      {children}
    </div>
  );
};

export const Reaction: React.FC<{start: number; emoji: string; style?: React.CSSProperties}> = ({start, emoji, style}) => {
  const s = useSpring(start, {damping: 6, stiffness: 200});
  return (
    <div style={{position: 'absolute', right: -30, bottom: -40, width: 110, height: 110, borderRadius: 110, background: `radial-gradient(circle at 32% 28%, ${C.goldSoft}, ${C.gold})`, boxShadow: '0 20px 30px rgba(34,32,27,.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 56, fontFamily: EMOJI, transform: `scale(${s}) rotate(${(1 - s) * 40}deg)`, ...style}}>
      {emoji}
    </div>
  );
};

export const Typing: React.FC<{start: number; end: number}> = ({start, end}) => {
  const frame = useCurrentFrame();
  if (frame < start || frame >= end) return null;
  return (
    <div style={{alignSelf: 'flex-start', background: C.cream, borderRadius: 50, padding: '28px 36px', boxShadow: clayShadow(), display: 'flex', gap: 12}}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{width: 18, height: 18, borderRadius: 18, background: C.muted, opacity: 0.35 + 0.65 * Math.max(0, Math.sin((frame - i * 4) / 4))}} />
      ))}
    </div>
  );
};

// Cut-out word labels (collage) — appear one by one on 3s
export const CutWords: React.FC<{text: string; start: number; size?: number; every?: number; inkEvery?: number; style?: React.CSSProperties}> = ({text, start, size = 96, every = 3, inkEvery = 3, style}) => {
  const f = stepped(useCurrentFrame());
  const words = text.split(' ');
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', columnGap: 20, rowGap: 16, ...style}}>
      {words.map((w, i) => {
        const t = f - (start + i * every);
        const ink = i % inkEvery === 1;
        return (
          <span key={i} style={{fontFamily: SERIF, fontSize: size, lineHeight: 1, padding: '6px 16px', background: ink ? C.ink : C.cream, color: ink ? C.cream : C.ink, transform: `rotate(${(((i * 37) % 5) - 2) * 0.8}deg) scale(${t < 3 ? 1.2 : 1})`, opacity: t >= 0 ? 1 : 0, boxShadow: '0 6px 10px rgba(34,32,27,.15)'}}>
            {w}
          </span>
        );
      })}
    </div>
  );
};

export const Credit: React.FC<{start: number; text: string; color?: string}> = ({start, text, color = C.ink}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{marginTop: 18, fontFamily: SANS, fontWeight: 700, fontSize: 28, letterSpacing: 4, textTransform: 'uppercase', color, opacity: ease(frame, start, 10)}}>{text}</div>
  );
};

// Hand-drawn red marker loop
export const Marker: React.FC<{start: number; w: number; h: number; style?: React.CSSProperties; dur?: number}> = ({start, w, h, style, dur = 15}) => {
  const f = stepped(useCurrentFrame());
  const p = Math.min(1, Math.max(0, (f - start) / dur));
  return (
    <svg width={w} height={h} viewBox="0 0 780 260" preserveAspectRatio="none" style={{position: 'absolute', overflow: 'visible', pointerEvents: 'none', ...style}}>
      <path d="M40 140 C 30 40, 700 10, 740 110 C 770 200, 120 250, 60 170 C 40 140, 90 90, 160 80" fill="none" stroke={C.red} strokeWidth="9" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} vectorEffect="non-scaling-stroke" />
    </svg>
  );
};

// Torn-paper wipe through each cut (global, see Main.tsx). Per-scene calls are no-ops.
export const PaperWipe: React.FC<{at: number; color?: string}> = () => null;

export const GlobalWipe: React.FC<{cuts: {at: number; color: string}[]}> = ({cuts}) => {
  const f = stepped(useCurrentFrame());
  const c = cuts.find((k) => f >= k.at - 9 && f < k.at + 9);
  if (!c) return null;
  const t = f - (c.at - 9); // 0..17 on 3s
  const xs = [-1500, -1100, -500, -150, 150, 700, 1300];
  return <div style={{position: 'absolute', top: -150, left: xs[Math.min(6, Math.floor(t / 3))], width: 1500, height: 2300, background: c.color, clipPath: TORN, transform: 'rotate(4deg)'}} />;
};

// Slow camera drift for each scene (keeps every 2s "alive")
export const Camera: React.FC<{children: React.ReactNode; dur: number; push?: number; pan?: number}> = ({children, dur, push = 0.05, pan = 0}) => {
  const frame = useCurrentFrame();
  const p = Math.min(1, frame / dur);
  return <AbsoluteFill style={{transform: `scale(${1 + push * p}) translateY(${-pan * p}px)`, transformOrigin: '40% 40%'}}>{children}</AbsoluteFill>;
};
