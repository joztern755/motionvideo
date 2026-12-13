import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Scene, voiceLevel} from '../lib/data';
import {ease, lerp, prog, rand, spr} from '../lib/anim';
import {useWords} from '../lib/ui';
import {Dust, NAVY_BG, THREAD_COLORS} from './threads';

// Signature move: an orb with orbiting thread rings, 4-layer parallax, and a decoding hero word.
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+?/<>0123456789';
const Decode: React.FC<{text: string; f: number; start: number; per?: number}> = ({text, f, start, per = 1.1}) => (
  <>
    {text.split('').map((ch, i) => {
      const lock = start + i * per + 4;
      const shown = f >= lock ? ch : f >= start + i * per * 0.4 ? GLYPHS[Math.floor(rand(i * 7 + Math.floor(f / 2)) * GLYPHS.length)] : '';
      const fresh = f >= lock && f < lock + 4;
      return (
        <span key={i} style={{display: 'inline-block', minWidth: shown ? undefined : '0.55em', color: fresh ? '#F7C873' : undefined, opacity: shown ? 1 : 0}}>
          {shown || ch}
        </span>
      );
    })}
  </>
);

export const A4Ryan: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const words = useWords(s);
  const lvl = voiceLevel('A', s.id, f);
  const shrink = prog(f, 0, 14, ease.expoOut);
  const r = lerp(1500, 120, shrink) * (1 + lvl * 0.08);
  const drift = lerp(40, -40, prog(f, 0, s.dur, ease.inOut));
  const dolly = lerp(1, 1.07, prog(f, 0, s.dur, ease.inOut));
  const cx = 540;
  const cy = 700;
  // three camera set-ups (hard cuts on the beat) so no framing holds longer than 2s
  const shot = f < 55 ? 0 : f < 112 ? 1 : 2;
  const CAM = [
    {x: 0, y: 0, s: 1},
    {x: 170, y: -50, s: 1.35},
    {x: -190, y: -120, s: 0.78},
  ][shot];
  const local = shot === 0 ? f : shot === 1 ? f - 55 : f - 112;
  const jesus = words[12];
  const jP = spr(f, jesus.start - 1, 10, 150);
  const rings = [0, 1, 2].map((k) => {
    const tilt = [68, 74, 62][k];
    const rot = [0, 60, -40][k] + f * [0.9, -0.7, 0.5][k];
    const rr = [260, 330, 410][k];
    return (
      <div
        key={k}
        style={{
          position: 'absolute',
          left: cx - rr,
          top: cy - rr,
          width: rr * 2,
          height: rr * 2,
          borderRadius: '50%',
          border: `${k === 0 ? 3 : 2}px solid ${THREAD_COLORS[[4, 6, 0][k]]}`,
          boxShadow: `0 0 24px ${THREAD_COLORS[[4, 6, 0][k]]}`,
          opacity: 0.75 * shrink,
          transform: `rotateZ(${rot}deg) rotateX(${tilt}deg)`,
        }}
      />
    );
  });
  return (
    <AbsoluteFill style={{background: NAVY_BG, overflow: 'hidden'}}>
      {/* layer 1: far stars */}
      <AbsoluteFill style={{transform: `translate(${drift * 0.3 + CAM.x * 0.3}px, ${CAM.y * 0.3}px)`}}>
        <Dust f={f} depth={0.5} n={70} seed={9 + shot} />
      </AbsoluteFill>
      {/* layer 2: orb + rings */}
      <AbsoluteFill style={{transform: `translate(${drift * 0.7 + CAM.x + (shot === 1 ? -local * 0.8 : shot === 2 ? local * 0.6 : 0)}px, ${CAM.y}px) scale(${dolly * CAM.s})`, transformOrigin: `${cx}px ${cy}px`, perspective: 1200}}>
        <div
          style={{
            position: 'absolute',
            left: cx - r * 3,
            top: cy - r * 3,
            width: r * 6,
            height: r * 6,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(247,200,115,0.35) 0%, rgba(255,122,154,0.12) 30%, transparent 60%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: cx - r,
            top: cy - r,
            width: r * 2,
            height: r * 2,
            borderRadius: '50%',
            background: 'radial-gradient(circle at 42% 38%, #ffffff 0%, #fff3d6 26%, #F7C873 55%, #FF7A9A 85%, #b05a8a 100%)',
            boxShadow: '0 0 120px rgba(247,200,115,0.7)',
          }}
        />
        {rings}
      </AbsoluteFill>
      {/* layer 3: near bokeh */}
      <AbsoluteFill style={{transform: `translateX(${drift * 1.8}px)`}}>
        <Dust f={f} depth={2.6} n={10} seed={13} color="#ffd9a8" />
      </AbsoluteFill>
      {/* layer 4: type */}
      <AbsoluteFill style={{transform: `translateX(${drift * 0.15}px)`}}>
        <div style={{position: 'absolute', left: 96, top: 1010, fontFamily: 'Inter Tight', fontWeight: 600, fontSize: 28, letterSpacing: '0.42em', color: '#B79BEA', opacity: prog(f, 6, 18)}}>RYAN</div>
        <div style={{position: 'absolute', left: 96, top: 1060, fontFamily: 'Inter Tight', fontWeight: 300, fontSize: 52, color: '#e9ecff', opacity: prog(f, words[0].start, words[0].start + 8)}}>
          “it's so
        </div>
        <div style={{position: 'absolute', left: 88, top: 1120, width: 940, fontFamily: 'Inter Tight', fontWeight: 800, fontSize: 98, letterSpacing: -3, color: '#fff', whiteSpace: 'nowrap'}}>
          <Decode text="transformational" f={f} start={words[2].start - 3} />
        </div>
        <div style={{position: 'absolute', left: 96, top: 1250, width: 860, fontFamily: 'Inter Tight', fontWeight: 300, fontSize: 48, lineHeight: 1.25, color: '#dfe4ff'}}>
          {words.slice(3, 12).map((w) => {
            const p = prog(f, w.start - 1, w.start + 9, ease.expoOut);
            return (
              <span key={w.i} style={{display: 'inline-block', marginRight: 13, opacity: p, transform: `translateY(${(1 - p) * 34}px)`}}>
                {w.w}
              </span>
            );
          })}
        </div>
        <div
          style={{
            position: 'absolute',
            left: 88,
            top: 1372,
            fontFamily: 'Fraunces',
            fontStyle: 'italic',
            fontWeight: 600,
            fontSize: 150,
            lineHeight: 1,
            color: '#fff6e6',
            transformOrigin: '0% 80%',
            transform: `scale(${0.5 + 0.5 * jP})`,
            opacity: Math.min(1, jP * 2),
            textShadow: `0 0 ${30 + 50 * jP}px rgba(247,200,115,0.85)`,
          }}
        >
          Jesus.”
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
