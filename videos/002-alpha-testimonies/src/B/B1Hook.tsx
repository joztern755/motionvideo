import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Scene} from '../lib/data';
import {ease, prog} from '../lib/anim';
import {bigStyle, Chrome, INK, mono, Paper, RED, Rise, useF} from './kit';

// Hook: the question everyone has, typed live (with a real typo), struck out in red, then answered.
// Keystroke schedule: [frame, text-after-keystroke]. v1.1: normal reading pace for the 161-frame opening
// (v1 typed one key per frame and was too fast to read).
const KEYS: [number, string][] = (() => {
  const out: [number, string][] = [];
  const a = 'WHAT DO I EVEN SYA';
  const jit = [0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0]; // human rhythm, not a metronome
  for (let i = 1; i <= a.length; i++) out.push([1 + i * 2 + jit[i - 1], a.slice(0, i)]);
  out.push([45, 'WHAT DO I EVEN SY']);
  out.push([47, 'WHAT DO I EVEN S']);
  out.push([50, 'WHAT DO I EVEN SA']);
  out.push([52, 'WHAT DO I EVEN SAY']);
  out.push([54, 'WHAT DO I EVEN SAY?']);
  return out;
})();
export const STRIKE_AT = 64;
export const SHOT2_AT = 96;
export const L2_AT = [96, 104, 113, 119];
export const KEY_FRAMES = KEYS.map((k) => k[0]);

const typed = (f: number) => {
  let t = '';
  for (const [k, s] of KEYS) if (f >= k) t = s;
  return t;
};

export const B1Hook: React.FC<{s: Scene}> = ({s}) => {
  const f = useF();
  const t = typed(f);
  const lines = ['WHAT DO', 'I EVEN', 'SAY?'];
  // split typed text across the three display lines
  let rest = t;
  const shown = lines.map((l) => {
    const n = Math.min(l.length, rest.length);
    const part = rest.slice(0, n);
    rest = rest.slice(n).replace(/^ /, '');
    return part;
  });
  const lastIdx = shown.reduce((a, p, i) => (p.length ? i : a), 0);
  const idle = f < 3 || f > 54;
  const cursorOn = idle ? Math.floor(f / 8) % 2 === 0 : true;
  const strike = prog(f, STRIKE_AT, STRIKE_AT + 7, ease.expoOut);
  const note = prog(f, STRIKE_AT + 4, STRIKE_AT + 12, ease.out);
  const shot2 = f >= SHOT2_AT;
  const SZ = 230;
  const press = KEY_FRAMES.includes(f) ? 1 : 0;

  if (!shot2) {
    return (
      <Paper>
        <Chrome gf={s.from + f} />
        <div style={{position: 'absolute', left: 80, top: 410, ...mono(26, INK)}}>
          Q.01 <span style={{color: RED}}>—</span> THE QUESTION EVERYONE HAS
        </div>
        <div style={{position: 'absolute', left: 80, top: 470, transform: `translateY(${press * 2}px)`}}>
          {shown.map((p, i) => (
            <div key={i} style={{...bigStyle(SZ), height: SZ * 0.86, position: 'relative'}}>
              {p}
              {i === lastIdx && cursorOn ? (
                <span style={{display: 'inline-block', width: SZ * 0.09, height: SZ * 0.72, background: RED, marginLeft: SZ * 0.04, verticalAlign: 'top', marginTop: SZ * 0.06}} />
              ) : null}
              {i === 2 && strike > 0 ? (
                <div style={{position: 'absolute', left: -10, top: SZ * 0.38, height: SZ * 0.1, width: 470 * strike, background: RED}} />
              ) : null}
            </div>
          ))}
        </div>
        <div style={{position: 'absolute', left: 80, top: 1180, opacity: note, transform: `translateX(${(1 - note) * -30}px)`, ...mono(34, RED)}}>
          → LET THEM TELL YOU.
        </div>
      </Paper>
    );
  }

  const L2 = [
    {t: '7 PEOPLE.', at: L2_AT[0], c: INK},
    {t: '1 TABLE.', at: L2_AT[1], c: INK},
    {t: 'REAL', at: L2_AT[2], c: RED},
    {t: 'ANSWERS.', at: L2_AT[3], c: RED},
  ];
  const g = f - SHOT2_AT;
  return (
    <Paper>
      <Chrome gf={s.from + f} />
      <AbsoluteFill style={{transform: `scale(${1.04 - 0.04 * prog(g, 0, 50, ease.out)})`, transformOrigin: '20% 40%'}}>
        <div style={{position: 'absolute', left: 80, top: 420}}>
          {L2.map((l, i) => (
            <div key={i} style={{height: 172}}>
              <Rise p={prog(f, l.at, l.at + 7, ease.expoOut)}>
                <div style={bigStyle(200, l.c)}>{l.t}</div>
              </Rise>
            </div>
          ))}
        </div>
        <div style={{position: 'absolute', left: 80, top: 1150, ...mono(26, INK), opacity: prog(f, L2_AT[3] + 4, L2_AT[3] + 12)}}>
          5 VOICES <span style={{color: RED}}>/</span> IN THEIR OWN WORDS
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
