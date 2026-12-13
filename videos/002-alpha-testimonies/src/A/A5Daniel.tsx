import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Scene, voiceLevel} from '../lib/data';
import {ease, lerp, noise, prog} from '../lib/anim';
import {useWords} from '../lib/ui';
import {NAVY_BG, smoothPath, THREAD_COLORS} from './threads';

// Signature move: low-angle tilt-up as all seven threads braid into one cord; the word stamps down.
export const A5Daniel: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const words = useWords(s);
  const lvl = voiceLevel('A', s.id, f);
  const tighten = prog(f, 0, 34, ease.inOut);
  const snap = prog(f, s.dur - 4, s.dur, ease.expoIn);
  const width = lerp(420, 30, tighten) * (1 - snap);
  const tilt = lerp(38, 6, prog(f, 0, s.dur, ease.expoOut));
  const found = words[5];
  const slam = prog(f, found.start - 1, found.start + 5, ease.expoIn);
  const shakeAmt = f >= found.start + 4 && f < found.start + 12 ? (1 - (f - found.start - 4) / 8) * 14 : 0;
  const sx = noise(f * 1.7, 2) * shakeAmt;
  const sy = noise(f * 1.9, 5) * shakeAmt;

  const strands = THREAD_COLORS.map((c, j) => {
    const pts: [number, number][] = [];
    for (let i = 0; i <= 40; i++) {
      const y = 2000 - i * 26 * (0.35 + 0.65 * tighten);
      const x = 540 + Math.sin(y * 0.012 + f * 0.22 + (j * Math.PI * 2) / 7) * width * (0.55 + 0.45 * (i / 40)) + lvl * 10 * Math.sin(i + j);
      pts.push([x, y]);
    }
    return {c, d: smoothPath(pts)};
  });
  return (
    <AbsoluteFill style={{background: NAVY_BG, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
        <AbsoluteFill style={{perspective: 1100}}>
          <AbsoluteFill style={{transform: `rotateX(${tilt}deg) translateY(${lerp(120, 0, tighten)}px)`, transformOrigin: '50% 100%'}}>
            <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
              <defs>
                <filter id="a5b">
                  <feGaussianBlur stdDeviation={8} />
                </filter>
              </defs>
              <g filter="url(#a5b)" opacity={0.8}>
                {strands.map((s2, j) => (
                  <path key={j} d={s2.d} stroke={s2.c} strokeWidth={8} fill="none" />
                ))}
              </g>
              {strands.map((s2, j) => (
                <path key={j} d={s2.d} stroke={s2.c} strokeWidth={3 + tighten * 2} fill="none" strokeLinecap="round" />
              ))}
              {snap > 0 && <rect x={536} y={900} width={8} height={1020} fill="#fff" opacity={snap} />}
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
        <div style={{position: 'absolute', left: 96, top: 440, width: 880, fontFamily: 'Inter Tight', fontWeight: 400, fontSize: 56, color: '#e9ecff', perspective: 600}}>
          <div style={{fontFamily: 'Inter Tight', fontWeight: 600, fontSize: 28, letterSpacing: '0.42em', color: '#F7C873', marginBottom: 26, opacity: prog(f, 0, 10)}}>DANIEL</div>
          {words.slice(0, 5).map((w) => {
            const p = prog(f, w.start - 1, w.start + 8, ease.expoOut);
            return (
              <span key={w.i} style={{display: 'inline-block', marginRight: 15, transformOrigin: '50% 100%', transform: `rotateX(${(1 - p) * -90}deg)`, opacity: p}}>
                {w.i === 0 ? '“' : ''}
                {w.w}
              </span>
            );
          })}
        </div>
        <div
          style={{
            position: 'absolute',
            left: 0,
            width: 1080,
            top: 620,
            textAlign: 'center',
            fontFamily: 'Fraunces',
            fontWeight: 800,
            fontSize: 164,
            letterSpacing: -5,
            color: '#fff',
            transform: `scale(${lerp(2.2, 1, slam)})`,
            opacity: slam,
            textShadow: '0 10px 60px rgba(0,0,0,0.6)',
          }}
        >
          foundation.”
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
