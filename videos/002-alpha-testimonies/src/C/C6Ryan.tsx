import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Scene} from '../lib/data';
import {ease, lerp, prog} from '../lib/anim';
import {useWords} from '../lib/ui';
import {BG, Caption, sans, SPECTRUM} from './prism';

// Ryan 2: six coloured beams converge on one point as he speaks; on "once" they recombine into white light that floods the frame.
export const C6Ryan: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const w = useWords(s);
  const st = (i: number) => w[i].start;
  const once = st(9);
  const conv = prog(f, 0, once, ease.inOut);
  const core = prog(f, once - 2, once + 6, ease.expoOut);
  const flood = prog(f, s.dur - 14, s.dur, ease.expoIn);
  const PX = 540;
  const PY = 640;
  const tilt = prog(f, 50, s.dur, ease.inOut);
  return (
    <AbsoluteFill style={{background: BG, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `rotate(${lerp(0, 2, tilt)}deg) scale(${lerp(1, 1.08, tilt)})`, transformOrigin: `${PX}px ${PY}px`}}>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <defs>
            <filter id="c6g" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="10" />
            </filter>
          </defs>
          {SPECTRUM.map((c, i) => {
            const side = i % 2 === 0 ? -1 : 1;
            const a0 = (side < 0 ? Math.PI : 0) + (i - 2.5) * lerp(0.28, 0.05, conv) * side;
            const sx = PX + Math.cos(a0) * 1400;
            const sy = PY + Math.sin(a0) * 1400;
            const ex = lerp(PX + Math.cos(a0) * 420, PX, conv);
            const ey = lerp(PY + Math.sin(a0) * 420, PY, conv);
            return (
              <g key={c} style={{mixBlendMode: 'screen'}}>
                <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={c} strokeWidth={26} opacity={0.45} filter="url(#c6g)" />
                <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={c} strokeWidth={5} strokeLinecap="round" />
              </g>
            );
          })}
        </svg>
        <div style={{position: 'absolute', left: PX - 260, top: PY - 260, width: 520, height: 520, borderRadius: 260, background: 'radial-gradient(circle, #fff 0%, rgba(255,255,255,0.6) 18%, rgba(200,230,255,0.15) 45%, transparent 70%)', opacity: 0.25 + core * 0.75, transform: `scale(${0.4 + core * 0.8})`}} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 80, top: 900}}>
        <div style={{display: 'flex', gap: 18}}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{...sans(66, 600), opacity: prog(f, st(i) - 1, st(i) + 6), filter: `blur(${(1 - prog(f, st(i) - 1, st(i) + 6)) * 8}px)`}}>
              {i === 0 ? '“everyone' : w[i].w}
            </div>
          ))}
        </div>
        <div style={{display: 'flex', gap: 18, marginTop: 6}}>
          {[3, 4, 5, 6].map((i) => (
            <div key={i} style={{...sans(66, 600), opacity: prog(f, st(i) - 1, st(i) + 6), filter: `blur(${(1 - prog(f, st(i) - 1, st(i) + 6)) * 8}px)`}}>
              {w[i].w}
            </div>
          ))}
        </div>
        <div style={{display: 'flex', gap: 26, marginTop: 14, alignItems: 'baseline'}}>
          <div style={{...sans(92, 600), opacity: prog(f, st(7) - 1, st(7) + 6)}}>at</div>
          <div style={{...sans(92, 600), opacity: prog(f, st(8) - 1, st(8) + 6)}}>least</div>
        </div>
        <div style={{marginTop: 4}}>
          <div style={{...sans(200, 800), display: 'inline-block', opacity: core, transform: `scale(${lerp(1.2, 1, core)})`, transformOrigin: '0 70%', textShadow: `0 0 ${50 * core}px rgba(255,255,255,0.6)`}}>once.”</div>
        </div>
      </div>
      <Caption text="Ryan — 05 / 05" />
      <AbsoluteFill style={{background: '#fff', opacity: flood}} />
      <div style={{position: 'absolute', left: PX - 100, top: PY - 100, width: 200, height: 200, borderRadius: 100, background: 'radial-gradient(circle, #fff 0%, #fff 45%, rgba(255,255,255,0.6) 62%, rgba(255,255,255,0) 72%)', transform: `scale(${flood * 26})`}} />
    </AbsoluteFill>
  );
};
