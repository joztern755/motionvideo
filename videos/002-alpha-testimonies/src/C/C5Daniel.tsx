import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Scene} from '../lib/data';
import {ease, prog} from '../lib/anim';
import {useWords} from '../lib/ui';
import {BG, Bokeh, Caption, sans, specText, SPEC_GRAD} from './prism';

/** Drop under gravity from above to y, with one damped bounce. */
const drop = (f: number, at: number, y: number, from = -500, dur = 8) => {
  const k = f - at;
  if (k < 0) return from;
  if (k < dur) return from + (y - from) * (k / dur) ** 2;
  return y - Math.abs(Math.sin((k - dur) * 0.8)) * 22 * Math.exp(-(k - dur) / 3);
};

const Slab: React.FC<{x: number; y: number; w: number; h: number; children?: React.ReactNode; hot?: number}> = ({x, y, w, h, children, hot = 0}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      borderRadius: 28,
      background: 'linear-gradient(160deg, rgba(255,255,255,0.22), rgba(255,255,255,0.05) 45%, rgba(160,200,255,0.12))',
      backdropFilter: 'blur(18px) saturate(1.4)',
      WebkitBackdropFilter: 'blur(18px) saturate(1.4)',
      border: '1.5px solid rgba(255,255,255,0.45)',
      boxShadow: `0 30px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.6), 0 0 ${40 * hot}px rgba(255,211,110,${0.5 * hot})`,
      display: 'flex',
      alignItems: 'center',
      paddingLeft: 40,
      boxSizing: 'border-box',
      overflow: 'hidden',
    }}
  >
    {children}
  </div>
);

// Daniel 2: frosted glass slabs fall into a stack; the "foundation." slab slides in underneath and the stack settles onto it.
export const C5Daniel: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const w = useWords(s);
  const st = (i: number) => w[i].start;
  const fnd = st(5);
  const slideIn = prog(f, fnd - 3, fnd + 5, ease.expoOut);
  const settle = f >= fnd + 4 ? drop(f, fnd + 4, 40, 0, 4) : 0;
  const y1 = drop(f, st(0) - 4, 800) + settle;
  const y2 = drop(f, st(2) - 4, 960) + settle;
  const fx = 100 + (1 - slideIn) * -1100;
  const hit = Math.max(0, 1 - Math.abs(f - (fnd + 8)) / 6);
  const shake = f >= fnd + 6 && f < fnd + 14 ? Math.sin(f * 2.9) * 4 * (fnd + 14 - f) / 8 : 0;
  return (
    <AbsoluteFill style={{background: BG, overflow: 'hidden'}}>
      {/* colour behind the glass so the frost reads */}
      <div style={{position: 'absolute', left: 120, top: 760, width: 840, height: 640, background: SPEC_GRAD, filter: 'blur(90px)', opacity: 0.45, borderRadius: 300}} />
      <Bokeh n={10} seed={17} blur={20} opacity={0.4} />
      <AbsoluteFill style={{transform: `translate(${shake}px, ${shake * 0.5}px) scale(${f >= 45 ? 1.1 + (f - 45) * 0.0015 : 1 + f * 0.0012})`, transformOrigin: '50% 72%'}}>
        <Slab x={130} y={y1} w={780} h={140}>
          <div style={sans(72, 700)}>
            “I’ve <span style={{opacity: prog(f, st(1) - 1, st(1) + 5)}}>become</span>
          </div>
        </Slab>
        <Slab x={130} y={y2} w={780} h={140}>
          <div style={sans(72, 700)}>
            stronger{' '}
            <span style={{opacity: prog(f, st(3) - 1, st(3) + 5)}}>in</span> <span style={{opacity: prog(f, st(4) - 1, st(4) + 5)}}>my</span>
          </div>
        </Slab>
        <Slab x={fx + 30} y={1160} w={780} h={200} hot={hit}>
          <div style={{...sans(106, 800), ...specText(), paddingRight: 10}}>foundation.”</div>
        </Slab>
      </AbsoluteFill>
      <Caption text="Daniel — 04 / 05" />
    </AbsoluteFill>
  );
};
