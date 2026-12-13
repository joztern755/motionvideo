import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Scene} from '../lib/data';
import {ease, prog, rand} from '../lib/anim';
import {useWords} from '../lib/ui';
import {bigStyle, Chrome, INK, mono, PAPER, Paper, RED, useF} from './kit';

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/** One split-flap tile: cycles random letters for a few frames, then lands on its letter. */
const Flap: React.FC<{ch: string; at: number; f: number; seed: number; w: number; h: number}> = ({ch, at, f, seed, w, h}) => {
  const SPIN = 7;
  const k = f - at;
  let shown = '';
  let flip = 0;
  if (k >= 0 && k < SPIN) {
    shown = ABC[Math.floor(rand(k + seed * 31, seed) * 26)];
    flip = 1 - (k % 1);
  } else if (k >= SPIN) {
    shown = ch;
  }
  const landing = k >= SPIN && k < SPIN + 3 ? 1 - (k - SPIN) / 3 : 0;
  return (
    <div style={{position: 'relative', width: w, height: h, background: INK, borderRadius: 10, overflow: 'hidden', boxShadow: '0 6px 0 rgba(0,0,0,0.18)'}}>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...bigStyle(h * 0.86, PAPER), lineHeight: 1, transform: `translateY(${landing * -8}px)`}}>
        {shown}
      </div>
      {/* hinge line + top flap shading */}
      <div style={{position: 'absolute', left: 0, right: 0, top: h / 2 - 1, height: 3, background: '#000'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: h / 2, background: `rgba(255,255,255,${0.05 + flip * (k >= 0 && k < SPIN ? 0.08 : 0)})`}} />
    </div>
  );
};

// Daniel 1: split-flap board spells his words as he says them; cut to REAL stamped in red and LIFE. stretch-wiped in.
export const B2Daniel: React.FC<{s: Scene}> = ({s}) => {
  const f = useF();
  const words = useWords(s);
  const at = (i: number) => words[i].start - 2;
  const rows = [
    {t: 'ALPHA', at: at(0)},
    {t: 'HAS', at: at(1)},
    {t: 'SHOWN', at: at(2)},
    {t: 'ME', at: at(3)},
  ];
  const CUT = 62;
  const TW = 150;
  const TH = 196;
  if (f < CUT) {
    const push = prog(f, 0, CUT, ease.inOut);
    return (
      <Paper>
        <Chrome gf={s.from + f} idx="DANIEL — 01 / 05" />
        <AbsoluteFill style={{transform: `scale(${1.06 - push * 0.06}) translateY(${push * -20}px)`, transformOrigin: '30% 50%'}}>
          <div style={{position: 'absolute', left: 80, top: 390, display: 'flex', flexDirection: 'column', gap: 14}}>
            {rows.map((r, ri) => (
              <div key={ri} style={{display: 'flex', gap: 10}}>
                {Array.from({length: 5}).map((_, ci) => (
                  <Flap key={ci} ch={r.t[ci] ?? ''} at={r.t[ci] ? r.at + ci : 9999} f={f} seed={ri * 7 + ci} w={TW} h={TH} />
                ))}
              </div>
            ))}
          </div>
          <div style={{position: 'absolute', left: 80, top: 1270, ...mono(26, INK)}}>
            <span style={{color: RED}}>●</span> LIVE — {words.filter((w) => f >= w.start).length}/6 WORDS
          </div>
        </AbsoluteFill>
      </Paper>
    );
  }
  const real = words[4].start;
  const life = words[5].start;
  const st = prog(f, real, real + 5, ease.backOut);
  const shake = f >= real + 4 && f < real + 9 ? Math.sin(f * 3.1) * (real + 9 - f) * 2.2 : 0;
  const lw = prog(f, life, life + 6, ease.expoOut);
  return (
    <Paper>
      <Chrome gf={s.from + f} idx="DANIEL — 01 / 05" />
      <AbsoluteFill style={{transform: `translate(${shake}px, ${shake * 0.6}px)`}}>
        <div style={{position: 'absolute', left: 80, top: 430, ...mono(30, INK)}}>“ALPHA HAS SHOWN ME</div>
        {/* registration mark that the stamp lands on */}
        <div style={{position: 'absolute', left: 80, top: 520, width: 60, height: 60, border: `3px solid ${RED}`, borderRadius: 30, opacity: 1 - st}} />
        <div
          style={{
            position: 'absolute',
            left: 70,
            top: 520,
            ...bigStyle(380, RED),
            transform: `rotate(-3deg) scale(${2.4 - 1.4 * st})`,
            transformOrigin: '20% 50%',
            opacity: f >= real ? 1 : 0,
          }}
        >
          REAL
        </div>
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 880,
            ...bigStyle(380, INK),
            transform: `scaleX(${lw}) skewX(${(1 - lw) * -24}deg)`,
            transformOrigin: '0% 50%',
            opacity: f >= life ? 1 : 0,
          }}
        >
          LIFE.”
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
