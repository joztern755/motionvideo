import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Scene} from '../lib/data';
import {ease, prog, spr} from '../lib/anim';
import {useWords} from '../lib/ui';
import {bigStyle, Chrome, GREY, INK, mono, PAPER, Paper, RED, textW, useF} from './kit';

/** A letter that falls under gravity and lands with a small bounce. */
const Brick: React.FC<{c: string; x: number; y: number; at: number; f: number; size: number}> = ({c, x, y, at, f, size}) => {
  const k = f - at;
  const FALL = 7;
  let dy: number;
  if (k < 0) dy = -1400;
  else if (k < FALL) dy = -1400 * (1 - (k / FALL) ** 2);
  else dy = -Math.abs(Math.sin((k - FALL) * 0.9)) * 26 * Math.exp(-(k - FALL) / 3);
  const squash = k >= FALL && k < FALL + 3 ? 1 - (FALL + 3 - k) * 0.03 : 1;
  return (
    <div style={{position: 'absolute', left: x, top: y + dy, ...bigStyle(size, PAPER), transform: `scaleY(${squash})`, transformOrigin: '50% 100%'}}>{c}</div>
  );
};

// Daniel 2 (inverted): I'VE BECOME STRONGER snaps in; cut tighter; FOUNDATION. is built letter by letter on a red slab.
export const B5Daniel: React.FC<{s: Scene}> = ({s}) => {
  const f = useF();
  const w = useWords(s);
  const st = (i: number) => w[i].start;
  const CUT = 50;
  const idx = 'DANIEL — 04 / 05';
  if (f < CUT) {
    const SZ = 210;
    const L = [
      {t: 'I’VE', i: 0},
      {t: 'BECOME', i: 1},
      {t: 'STRONGER', i: 2},
    ];
    return (
      <Paper inv>
        <Chrome gf={s.from + f} idx={idx} inv />
        <div style={{position: 'absolute', left: 80, top: 400}}>
          {L.map((l) => {
            const p = spr(f, st(l.i) - 1, 13, 200);
            return (
              <div key={l.t} style={{height: SZ * 0.88, ...bigStyle(SZ, PAPER), transform: `translateX(${(1 - p) * -120}px)`, opacity: f >= st(l.i) - 1 ? Math.min(1, p * 2) : 0}}>
                {l.t}
              </div>
            );
          })}
        </div>
        <div style={{position: 'absolute', left: 80, top: 1000, ...bigStyle(120, GREY), display: 'flex', gap: 30}}>
          <span style={{opacity: f >= st(3) - 1 ? 1 : 0}}>IN</span>
          <span style={{opacity: f >= st(4) - 1 ? 1 : 0}}>MY</span>
        </div>
      </Paper>
    );
  }
  const SZ = 270;
  const row1 = 'FOUN';
  const row2 = 'DATION.';
  const baseY = 1180;
  const r2y = baseY - SZ * 0.86;
  const r1y = r2y - SZ * 0.86;
  const lay = (t: string, y: number, at0: number, step: number) => {
    let x = 80;
    return [...t].map((c, i) => {
      const el = <Brick key={t + i} c={c} x={x} y={y} at={at0 + i * step} f={f} size={SZ} />;
      x += textW(c, SZ) - 0.02 * SZ;
      return el;
    });
  };
  const slab = prog(f, CUT, CUT + 5, ease.expoOut);
  const lastLand = CUT + 2 + 4 * 1.2 + 6 + 7;
  const shake = f >= CUT + 8 && f < lastLand + 6 ? Math.sin(f * 2.7) * 3 : 0;
  const tilt = prog(f, CUT, s.dur, ease.out);
  return (
    <Paper inv>
      <Chrome gf={s.from + f} idx={idx} inv />
      <AbsoluteFill style={{transform: `translate(${shake}px, ${tilt * -24}px) scale(${1.02 + tilt * 0.04})`, transformOrigin: '40% 70%'}}>
        <div style={{position: 'absolute', left: 80, top: 440, ...mono(30, PAPER)}}>
          “I’VE BECOME STRONGER IN MY
        </div>
        {lay(row2, r2y, CUT + 2, 1.2)}
        {lay(row1, r1y, CUT + 9, 1.4)}
        <div style={{position: 'absolute', left: 80, top: baseY + 8, height: 22, width: 870 * slab, background: RED}} />
        <div style={{position: 'absolute', left: 80, top: baseY + 50, ...mono(24, GREY), opacity: prog(f, CUT + 20, CUT + 26)}}>
          FIG. 04 — THE FOUNDATION
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
