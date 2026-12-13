import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Scene, voiceLevel} from '../lib/data';
import {ease, lerp, prog} from '../lib/anim';
import {useWords} from '../lib/ui';
import {GRAD_TEXT, IDX, NAVY_BG, Threads} from './threads';

// Signature move: rack focus on a receding depth grid, then the camera dives through the "a" of "faith".
const Grid: React.FC<{f: number; blur: number}> = ({f, blur}) => {
  const vy = 930;
  const lines = [];
  for (let i = -12; i <= 12; i++) {
    lines.push(<line key={'v' + i} x1={540 + i * 26} y1={vy} x2={540 + i * 260} y2={1920} stroke="#7FE3D6" strokeOpacity={0.16} strokeWidth={1.2} />);
  }
  for (let k = 0; k < 16; k++) {
    const z = ((k + (f * 0.06) % 1) / 16) ** 2.2;
    const y = vy + z * 1000;
    lines.push(<line key={'h' + k} x1={-200} y1={y} x2={1280} y2={y} stroke="#8FC7E8" strokeOpacity={0.05 + z * 0.22} strokeWidth={1 + z * 1.5} />);
  }
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, filter: `blur(${blur}px)`}}>
      <defs>
        <linearGradient id="a3fade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0.45" stopColor="#000" stopOpacity="1" />
          <stop offset="0.62" stopColor="#000" stopOpacity="0" />
        </linearGradient>
      </defs>
      {lines}
      <rect x={0} y={0} width={1080} height={1920} fill="url(#a3fade)" opacity={0} />
    </svg>
  );
};

export const A3Leonard: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const words = useWords(s);
  const lvl = voiceLevel('A', s.id, f);
  const focus = prog(f, 0, 22, ease.inOut);
  const typed = words.slice(0, 7); // "Alpha really taught me how to communicate"
  const faith = words[7];
  const fP = prog(f, faith.start - 2, faith.start + 10, ease.expoOut);
  const better = prog(f, words[8].start, words[8].start + 14, ease.backOut);
  const dive = prog(f, s.dur - 11, s.dur, ease.expoIn);
  // typewriter: each word types out over its own spoken duration
  const typedText = typed
    .map((w) => {
      const n = Math.round(w.w.length * Math.min(1, Math.max(0, (f - w.start + 1) / Math.max(3, (w.end - w.start) * 0.7))));
      return w.w.slice(0, n);
    })
    .filter((t) => t.length)
    .join(' ');
  const caret = Math.floor(f / 8) % 2 === 0 && f < faith.start + 6;
  // origin of the dive = bowl of the "a" in "faith"
  const ox = 452;
  const oy = 1110;
  // second camera set-up: a hard cut in tighter and lower as "faith" approaches
  const cut = f >= 62;
  const cam = cut ? `translate(0px, ${20 - (f - 62) * 0.3}px) scale(${1.06 + (f - 62) * 0.0004})` : `translateY(${f * 0.5}px)`;
  return (
    <AbsoluteFill style={{background: NAVY_BG, overflow: 'hidden'}}>
     <AbsoluteFill style={{transform: cam, transformOrigin: '96px 1100px'}}>
      <AbsoluteFill style={{transformOrigin: `${ox}px ${oy}px`, transform: `scale(${1 + dive * 16})`}}>
        <Grid f={f} blur={lerp(10, 0, focus)} />
        <Threads id="a3" f={f + s.from} centerY={925} spread={6} amp={14} waveAmp={60} highlight={IDX.leonard} boost={[0, 0, 0, 220 * lvl, 0, 0, 0]} width={2} glow={1.2} />
        <div
          style={{
            position: 'absolute',
            left: 96,
            top: 420,
            width: 860,
            fontFamily: 'Inter Tight',
            fontWeight: 400,
            fontSize: 58,
            lineHeight: 1.18,
            color: '#e9ecff',
            filter: `blur(${lerp(6, 0, focus)}px)`,
          }}
        >
          <div style={{fontFamily: 'Inter Tight', fontWeight: 600, fontSize: 28, letterSpacing: '0.42em', color: '#FF7A9A', marginBottom: 28, opacity: prog(f, 0, 12)}}>LEONARD</div>
          “{typedText}
          {caret && <span style={{display: 'inline-block', width: 4, height: 58, background: '#FF7A9A', marginLeft: 6, verticalAlign: '-8px'}} />}
        </div>
        <div style={{position: 'absolute', left: 70, top: 930, width: 960, height: 400, overflow: 'hidden'}}>
          <div
            style={{
              fontFamily: 'Fraunces',
              fontStyle: 'italic',
              fontWeight: 400,
              fontSize: 330,
              lineHeight: '380px',
              letterSpacing: -8,
              transform: `translateY(${(1 - fP) * 105}%)`,
              ...GRAD_TEXT,
            }}
          >
            faith
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            left: 100,
            top: 1330,
            fontFamily: 'Inter Tight',
            fontWeight: 700,
            fontSize: 70,
            color: '#fff',
            letterSpacing: -1.5,
            transform: `translateX(${(1 - better) * 380}px)`,
            opacity: Math.min(1, better * 1.5),
          }}
        >
          much better.”
        </div>
      </AbsoluteFill>
      {/* the bowl of the "a" becomes the next scene's orb */}
      <div
        style={{
          position: 'absolute',
          left: ox - 1400 * dive,
          top: oy - 1400 * dive,
          width: 2800 * dive,
          height: 2800 * dive,
          borderRadius: '50%',
          background: 'radial-gradient(circle, #fff 0%, #ffe7b8 30%, #F7C873 52%, rgba(255,122,154,0.6) 70%, transparent 72%)',
          opacity: dive,
        }}
      />
     </AbsoluteFill>
    </AbsoluteFill>
  );
};
