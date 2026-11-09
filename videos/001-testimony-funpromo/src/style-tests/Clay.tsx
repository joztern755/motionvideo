import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, CHAT, SANS, SERIF, EMOJI, SAFE, b, useSpring} from '../shared';

// STYLE 2 — Soft 3D Clay: puffy matte bubbles with soft shadows, bouncy springs, floating clay spheres.
const clayShadow = (tint = 'rgba(184,135,58,.22)') =>
  `0 34px 60px rgba(34,32,27,.20), 0 10px 18px rgba(34,32,27,.10), inset 0 -14px 24px ${tint}, inset 0 10px 18px rgba(255,255,255,.95)`;

const Sphere: React.FC<{x: number; y: number; r: number; color: string; hi: string; delay: number}> = ({x, y, r, color, hi, delay}) => {
  const frame = useCurrentFrame();
  const s = useSpring(delay, {damping: 9, stiffness: 120});
  const bob = Math.sin((frame + delay * 7) / 14) * 14;
  return (
    <div
      style={{
        position: 'absolute', left: x, top: y + bob, width: r, height: r, borderRadius: r,
        background: `radial-gradient(circle at 32% 28%, ${hi} 0%, ${color} 55%, rgba(0,0,0,.25) 120%)`,
        boxShadow: '0 40px 50px rgba(34,32,27,.22)',
        transform: `scale(${s})`,
      }}
    />
  );
};

const Bubble: React.FC<{start: number; text: string; dark?: boolean; maxW?: number}> = ({start, text, dark, maxW = 760}) => {
  const frame = useCurrentFrame();
  const s = useSpring(start, {damping: 8, stiffness: 150});
  const floatY = Math.sin((frame - start) / 16) * 4;
  return (
    <div
      style={{
        alignSelf: 'flex-start', maxWidth: maxW,
        background: dark ? C.ink : C.cream, color: dark ? C.cream : C.ink,
        padding: '34px 44px', borderRadius: 64,
        fontFamily: `${SANS}, ${EMOJI}`, fontWeight: 600, fontSize: 48, lineHeight: 1.2,
        boxShadow: dark ? '0 34px 60px rgba(34,32,27,.30), inset 0 -14px 24px rgba(0,0,0,.45), inset 0 10px 18px rgba(255,255,255,.18)' : clayShadow(),
        opacity: s > 0.01 ? 1 : 0,
        transform: `translateY(${(1 - s) * 120 + floatY}px) scale(${0.7 + 0.3 * s}) rotate(${(1 - s) * -6}deg)`,
        transformOrigin: 'left bottom',
      }}
    >
      {text}
    </div>
  );
};

export const Clay: React.FC = () => {
  const frame = useCurrentFrame();
  const react = useSpring(b(3), {damping: 6, stiffness: 200});
  const card = useSpring(b(4), {damping: 10, stiffness: 120});
  return (
    <AbsoluteFill style={{background: `radial-gradient(120% 80% at 50% 30%, ${C.paper} 0%, ${C.sand} 70%)`, overflow: 'hidden'}}>
      <Sphere x={760} y={150} r={260} color={C.gold} hi={C.goldSoft} delay={0} />
      <Sphere x={-80} y={980} r={200} color={C.red} hi="#FF6B7F" delay={6} />
      <Sphere x={820} y={1560} r={150} color={C.cream} hi="#FFFFFF" delay={10} />
      <Sphere x={600} y={1700} r={90} color={C.gold} hi={C.goldSoft} delay={14} />

      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 10, width: SAFE.right - SAFE.left, display: 'flex', flexDirection: 'column', gap: 30}}>
        <div style={{alignSelf: 'flex-start', background: C.cream, color: C.ink, fontFamily: `${SANS}, ${EMOJI}`, fontWeight: 800, fontSize: 32, padding: '16px 30px', borderRadius: 40, boxShadow: clayShadow()}}>{CHAT.group}</div>
        <Bubble start={6} text={CHAT.a} />
        <Bubble start={b(1)} text={CHAT.bLine} dark />
        <div style={{position: 'relative', alignSelf: 'flex-start'}}>
          <Bubble start={b(2)} text={CHAT.c} maxW={720} />
          <div style={{position: 'absolute', right: -30, bottom: -40, width: 110, height: 110, borderRadius: 110, background: `radial-gradient(circle at 32% 28%, ${C.goldSoft}, ${C.gold})`, boxShadow: '0 20px 30px rgba(34,32,27,.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 56, fontFamily: EMOJI, transform: `scale(${react}) rotate(${(1 - react) * 40}deg)`}}>🙌</div>
        </div>
      </div>

      {/* quote on a clay card */}
      <div
        style={{
          position: 'absolute', left: SAFE.left, top: 1040, width: 860, padding: '44px 50px', borderRadius: 60,
          background: C.cream, boxShadow: clayShadow('rgba(234,0,41,.10)'),
          opacity: card > 0.01 ? 1 : 0,
          transform: `translateY(${(1 - card) * 160 + Math.sin(frame / 18) * 3}px) scale(${0.85 + 0.15 * card})`,
        }}
      >
        <div style={{fontFamily: SERIF, fontSize: 88, lineHeight: 1.02, color: C.ink}}>{CHAT.quote}</div>
        <div style={{marginTop: 18, fontFamily: SANS, fontWeight: 700, fontSize: 28, letterSpacing: 4, textTransform: 'uppercase', color: C.gold}}>{CHAT.credit}</div>
      </div>
    </AbsoluteFill>
  );
};
