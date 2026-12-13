import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Scene} from '../lib/data';
import {ease, lerp, prog, rand} from '../lib/anim';
import {useWords} from '../lib/ui';
import {BG, Caption, sans, specText, SPECTRUM} from './prism';

/** Streaks of light racing across the frame at three depths. */
const Streaks: React.FC<{f: number; speed?: number}> = ({f, speed = 1}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    {Array.from({length: 34}).map((_, i) => {
      const depth = rand(i, 9);
      const y = rand(i, 3) * 1920;
      const len = 200 + depth * 700;
      const v = (14 + depth * 46) * speed;
      const x = 1300 - ((f * v + rand(i, 5) * 3000) % 3000);
      const c = i % 4 === 0 ? SPECTRUM[i % 6] : '#ffffff';
      return (
        <div
          key={i}
          style={{position: 'absolute', left: x, top: y, width: len, height: 1 + depth * 3, background: `linear-gradient(90deg, transparent, ${c})`, opacity: 0.15 + depth * 0.45, filter: `blur(${(1 - depth) * 3}px)`}}
        />
      );
    })}
  </AbsoluteFill>
);

// Leonard: words ride in on beams of light; "faith" lands huge in spectrum; camera pushes in for "much better."
export const C3Leonard: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const w = useWords(s);
  const inP = prog(f, 0, 8, ease.out);
  const push = prog(f, 60, s.dur, ease.inOut);
  const ride = (i: number, text: string, style: React.CSSProperties) => {
    const p = prog(f, w[i].start - 2, w[i].start + 8, ease.expoOut);
    if (f < w[i].start - 2) return null;
    return (
      <span key={i} style={{position: 'relative', display: 'inline-block', marginRight: 20}}>
        <span style={{position: 'absolute', right: '100%', top: '46%', height: 4, width: 420 * (1 - p) + 20, background: 'linear-gradient(90deg, transparent, #fff)', opacity: 1 - p, filter: 'blur(1px)'}} />
        <span style={{display: 'inline-block', ...style, transform: `translateX(${(1 - p) * 360}px)`, opacity: Math.min(1, p * 1.6), filter: `blur(${(1 - p) * 8}px)`}}>{text}</span>
      </span>
    );
  };
  const faithP = prog(f, w[7].start - 1, w[7].start + 10, ease.expoOut);
  return (
    <AbsoluteFill style={{background: BG, overflow: 'hidden', filter: `blur(${(1 - inP) * 22}px)`}}>
      <Streaks f={f} speed={lerp(1, 1.8, push)} />
      <AbsoluteFill style={{transform: `scale(${lerp(1, 1.07, push)}) rotate(${lerp(0, -1.2, push)}deg)`, transformOrigin: '40% 55%'}}>
        <div style={{position: 'absolute', left: 80, top: 560, width: 900}}>
          <div style={{whiteSpace: 'nowrap'}}>
            {ride(0, '“Alpha', sans(70, 600))}
            {ride(1, 'really', sans(70, 600))}
            {ride(2, 'taught', sans(70, 600))}
            {ride(3, 'me', sans(70, 600))}
          </div>
          <div style={{whiteSpace: 'nowrap', marginTop: 6}}>
            {ride(4, 'how', sans(70, 600))}
            {ride(5, 'to', sans(70, 600))}
            {ride(6, 'communicate', sans(70, 600))}
          </div>
        </div>
        {f >= w[7].start - 1 ? (
          <div style={{position: 'absolute', left: 64, top: 760, ...sans(310, 800), ...specText(95), transform: `scale(${lerp(1.25, 1, faithP)})`, transformOrigin: '10% 60%', opacity: faithP, filter: `blur(${(1 - faithP) * 14}px)`, paddingRight: 30}}>
            faith
          </div>
        ) : null}
        <div style={{position: 'absolute', left: 80, top: 1130, whiteSpace: 'nowrap'}}>
          {ride(8, 'much', sans(116, 700))}
          {ride(9, 'better.”', sans(116, 700))}
        </div>
      </AbsoluteFill>
      <Caption text="Leonard — 02 / 05" />
    </AbsoluteFill>
  );
};
