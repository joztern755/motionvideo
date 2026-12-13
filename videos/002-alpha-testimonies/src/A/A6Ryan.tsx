import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Scene} from '../lib/data';
import {ease, lerp, prog, spr} from '../lib/anim';
import {useWords} from '../lib/ui';
import {GRAD_TEXT, NAVY_BG, smoothPath, THREAD_COLORS} from './threads';

// Wow moment: the cord coils and a 3D extruded "14" (their table number) spins in.
export const A6Ryan: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const words = useWords(s);
  const spin = spr(f, 6, 14, 90, 1.1);
  const rotY = lerp(-110, -24, spin) + prog(f, 30, s.dur, ease.inOut) * 34;
  const rotX = lerp(18, 6, spin);
  const dive = prog(f, s.dur - 10, s.dur, ease.expoIn);
  const coil = 1 - prog(f, 0, 16, ease.expoOut);
  const flash = Math.max(0, 1 - Math.abs(f - 12) / 6);
  const marker = prog(f, words[7].start, words[7].start + 12, ease.expoOut);
  const ox = 655;
  const oy = 800;
  const LAYERS = 22;

  // spiralling strands that feed the number
  const spiral = THREAD_COLORS.map((c, j) => {
    const pts: [number, number][] = [];
    for (let i = 0; i <= 50; i++) {
      const a = i * 0.32 + f * 0.25 + (j * Math.PI * 2) / 7;
      const rr = (60 + i * 18) * coil;
      pts.push([540 + Math.cos(a) * rr, 800 + Math.sin(a) * rr * 0.8]);
    }
    return <path key={j} d={smoothPath(pts)} stroke={c} strokeWidth={3} fill="none" opacity={coil} />;
  });

  return (
    <AbsoluteFill style={{background: NAVY_BG, overflow: 'hidden'}}>
      <AbsoluteFill style={{transformOrigin: `${ox}px ${oy}px`, transform: `scale(${1 + dive * 14})`}}>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          {spiral}
        </svg>
        <AbsoluteFill style={{perspective: 1600}}>
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 380,
              width: 1080,
              height: 800,
              transformStyle: 'preserve-3d',
              transform: `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${0.6 + 0.4 * Math.min(1, spin)})`,
              opacity: Math.min(1, spin * 2.5),
            }}
          >
            {Array.from({length: LAYERS}).map((_, i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  inset: 0,
                  textAlign: 'center',
                  fontFamily: 'Inter Tight',
                  fontWeight: 900,
                  fontSize: 640,
                  lineHeight: '800px',
                  letterSpacing: -40,
                  transform: `translateZ(${-i * 7}px)`,
                  color: i === 0 ? undefined : `rgb(${30 + i * 2},${24 + i},${60 + i * 2})`,
                  ...(i === 0 ? {...GRAD_TEXT, filter: 'drop-shadow(0 0 30px rgba(255,180,200,0.55))'} : {}),
                }}
              >
                14
              </div>
            ))}
          </div>
        </AbsoluteFill>
        <div style={{position: 'absolute', left: 96, top: 1190, fontFamily: 'Inter Tight', fontWeight: 600, fontSize: 28, letterSpacing: '0.42em', color: '#B79BEA', opacity: prog(f, 0, 10)}}>RYAN</div>
        <div style={{position: 'absolute', left: 96, top: 1240, width: 880, fontFamily: 'Inter Tight', fontWeight: 500, fontSize: 52, lineHeight: 1.22}}>
          {words.slice(0, 7).map((w) => {
            const on = f >= w.start;
            return (
              <span key={w.i} style={{display: 'inline-block', marginRight: 14, color: on ? '#ffffff' : 'rgba(233,236,255,0.22)', textShadow: on ? '0 0 18px rgba(247,200,115,0.5)' : 'none'}}>
                {w.i === 0 ? '“' : ''}
                {w.w}
              </span>
            );
          })}
        </div>
        <div style={{position: 'absolute', left: 88, top: 1380, fontFamily: 'Fraunces', fontStyle: 'italic', fontWeight: 600, fontSize: 112, color: '#fff', lineHeight: 1}}>
          <div style={{position: 'absolute', left: -10, top: 62, height: 48, width: 650 * marker, background: 'linear-gradient(90deg,#FF7A9A,#F7C873)', opacity: 0.85, borderRadius: 6}} />
          <span style={{position: 'relative', opacity: prog(f, words[7].start - 2, words[7].start + 4)}}>at least once.”</span>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#fff', opacity: flash * 0.5, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};
