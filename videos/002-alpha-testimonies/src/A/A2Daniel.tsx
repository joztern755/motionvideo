import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Scene, voiceLevel} from '../lib/data';
import {ease, lerp, prog} from '../lib/anim';
import {useWords} from '../lib/ui';
import {Dust, GRAD_TEXT, IDX, NAVY_BG, Threads} from './threads';

// Signature move: slow 3D orbit around the thread field; Daniel's own thread pulses with his voice.
export const A2Daniel: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const words = useWords(s);
  const lvl = voiceLevel('A', s.id, f);
  const enter = prog(f, 0, 7, ease.expoOut);
  const orbit = lerp(-18, 10, prog(f, 0, s.dur, ease.inOut));
  const boost = [0, 0, 0, 0, 0, 160 * lvl, 0];
  const word = (i: number) => prog(f, words[i].start - 2, words[i].start + 8, ease.expoOut);
  const sweep = prog(f, words[4].start, words[4].start + 30, ease.inOut);

  const small = (i: number) => {
    const p = word(i);
    return (
      <span key={i} style={{display: 'inline-block', marginRight: 16, opacity: p, filter: `blur(${(1 - p) * 14}px)`, transform: `translateY(${(1 - p) * 24}px)`}}>
        {words[i].w}
      </span>
    );
  };
  const big = (i: number, text: string) => {
    const p = word(i);
    return (
      <span
        style={{
          display: 'inline-block',
          opacity: p,
          filter: `blur(${(1 - p) * 22}px)`,
          transform: `translateY(${(1 - p) * 40}px) scale(${0.92 + 0.08 * p})`,
          ...GRAD_TEXT,
          backgroundSize: '220% 100%',
          backgroundPosition: `${100 - sweep * 100}% 0`,
          paddingRight: 18,
        }}
      >
        {text}
      </span>
    );
  };
  return (
    <AbsoluteFill style={{background: NAVY_BG, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translateX(${(1 - enter) * 1300}px) scaleX(${1 + (1 - enter) * 0.25})`, filter: enter < 1 ? `blur(${(1 - enter) * 18}px)` : undefined}}>
        <Dust f={f} depth={0.6} n={50} dx={orbit * 6} />
        <AbsoluteFill style={{perspective: 1400}}>
          <AbsoluteFill style={{transform: `rotateY(${orbit}deg) rotateX(14deg) translateZ(-40px)`, transformOrigin: '50% 66%'}}>
            <Threads id="a2" f={f + s.from} centerY={1300} spread={34} amp={55} waveAmp={110} highlight={IDX.daniel} boost={boost} width={2.4} />
          </AbsoluteFill>
        </AbsoluteFill>
        <Dust f={f} depth={2.2} n={14} seed={4} dx={orbit * 6} color="#ffe6c4" />
        <div style={{position: 'absolute', left: 96, top: 470, display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{width: 80 * prog(f, 2, 18), height: 2, background: '#F7C873'}} />
          <div style={{fontFamily: 'Inter Tight', fontWeight: 600, fontSize: 28, letterSpacing: '0.42em', color: '#F7C873', opacity: prog(f, 4, 16)}}>DANIEL</div>
        </div>
        <div style={{position: 'absolute', left: 92, top: 540, width: 880, fontFamily: 'Inter Tight', fontWeight: 300, fontSize: 62, color: '#e9ecff', lineHeight: 1.15}}>
          <span style={{opacity: word(0)}}>“</span>
          {[0, 1, 2, 3].map(small)}
        </div>
        <div style={{position: 'absolute', left: 80, top: 640, width: 940, fontFamily: 'Fraunces', fontStyle: 'italic', fontWeight: 600, fontSize: 236, lineHeight: 0.92, letterSpacing: -6}}>
          {big(4, 'real')}
          <br />
          {big(5, 'life.”')}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
