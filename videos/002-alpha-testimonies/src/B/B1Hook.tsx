import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Scene} from '../lib/data';
import {ease, prog} from '../lib/anim';
import {bigStyle, Chrome, INK, mono, Paper, RED, Rise, useF} from './kit';

// Hook: the question everyone has, typed live (with a real typo), struck out in red, then answered.
// Keystroke schedule: [frame, text-after-keystroke]
const KEYS: [number, string][] = (() => {
  const out: [number, string][] = [];
  const a = 'WHAT DO I EVEN SYA';
  for (let i = 1; i <= a.length; i++) out.push([1 + i, a.slice(0, i)]);
  out.push([24, 'WHAT DO I EVEN SY']);
  out.push([26, 'WHAT DO I EVEN S']);
  out.push([29, 'WHAT DO I EVEN SA']);
  out.push([30, 'WHAT DO I EVEN SAY']);
  out.push([31, 'WHAT DO I EVEN SAY?']);
  return out;
})();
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
  const idle = f < 2 || f > 31;
  const cursorOn = idle ? Math.floor(f / 8) % 2 === 0 : true;
  const strike = prog(f, 34, 41, ease.expoOut);
  const note = prog(f, 38, 44, ease.out);
  const shot2 = f >= 45;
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
    {t: '7 PEOPLE.', at: 45, c: INK},
    {t: '1 TABLE.', at: 50, c: INK},
    {t: 'REAL', at: 58, c: RED},
    {t: 'ANSWERS.', at: 62, c: RED},
  ];
  const g = f - 45;
  return (
    <Paper>
      <Chrome gf={s.from + f} />
      <AbsoluteFill style={{transform: `scale(${1.04 - 0.04 * prog(g, 0, 30, ease.out)})`, transformOrigin: '20% 40%'}}>
        <div style={{position: 'absolute', left: 80, top: 420}}>
          {L2.map((l, i) => (
            <div key={i} style={{height: 172}}>
              <Rise p={prog(f, l.at, l.at + 7, ease.expoOut)}>
                <div style={bigStyle(200, l.c)}>{l.t}</div>
              </Rise>
            </div>
          ))}
        </div>
        <div style={{position: 'absolute', left: 80, top: 1150, ...mono(26, INK), opacity: prog(f, 62, 70)}}>
          5 VOICES <span style={{color: RED}}>/</span> IN THEIR OWN WORDS
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
