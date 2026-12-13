import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Scene} from '../lib/data';
import {ease, lerp, prog, spr} from '../lib/anim';
import {useWords} from '../lib/ui';
import {bigStyle, Chrome, fitSize, INK, mono, PAPER, Paper, RED, useF} from './kit';

type R = [number, number, number, number];
const L1: R[] = [[80, 380, 870, 1080], [80, 1460, 870, 0], [515, 1460, 435, 0], [515, 1460, 435, 0]];
const L2: R[] = [[80, 380, 870, 534], [80, 926, 870, 534], [515, 1460, 435, 0], [515, 1460, 435, 0]];
const L3: R[] = [[80, 380, 429, 534], [521, 380, 429, 534], [80, 926, 429, 534], [521, 926, 429, 534]];
const L4: R[] = [[0, 0, 1080, 1920], [540, 960, 0, 0], [540, 960, 0, 0], [540, 960, 0, 0]];

const mix = (a: R, b: R, t: number): R => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t), lerp(a[3], b[3], t)];

// Ryan 2: the frame splits 1 -> 2 -> 4 panels on the beat, word by word, then collapses into one red panel: ONCE.
export const B6Ryan: React.FC<{s: Scene}> = ({s}) => {
  const f = useF();
  const w = useWords(s);
  const st = (i: number) => w[i].start;
  const t2 = prog(f, st(1) - 2, st(1) + 6, ease.expoOut);
  const t3 = prog(f, st(3) - 2, st(3) + 6, ease.expoOut);
  const t4 = prog(f, st(7) - 2, st(7) + 7, ease.snap);
  const rects = [0, 1, 2, 3].map((i) => {
    let r = mix(L1[i], L2[i], t2);
    r = mix(r, L3[i], t3);
    r = mix(r, L4[i], t4);
    return r;
  });
  const stage = f < st(1) - 2 ? 1 : f < st(3) - 2 ? 2 : f < st(7) - 2 ? 3 : 4;
  const colors = [stage === 4 ? RED : INK, RED, PAPER, INK];
  const fg = [PAPER, PAPER, INK, PAPER];
  const word = (t: string, at: number, maxW: number, col: string, cap = 260) => {
    const p = spr(f, at - 1, 12, 220);
    return (
      <div style={{...bigStyle(fitSize(t, maxW, cap), col), transform: `translateY(${(1 - p) * 40}px)`, opacity: f >= at - 1 ? 1 : 0}}>{t}</div>
    );
  };
  const content = (i: number, r: R) => {
    const inner = r[2] - 60;
    if (stage === 1 && i === 0) return word('EVERYONE', st(0), inner, fg[0]);
    if (stage === 2) {
      if (i === 0) return word('EVERYONE', -99, inner, fg[0], 200);
      if (i === 1)
        return (
          <div style={{display: 'flex', gap: 30}}>
            {word('SHOULD', st(1), 420, fg[1], 200)}
            {word('HAVE', st(2), 330, fg[1], 200)}
          </div>
        );
    }
    if (stage === 3) {
      const W3 = [
        ['AT', st(3)],
        ['LEAST', st(4)],
        ['GONE', st(5)],
        ['THROUGH', st(6)],
      ] as const;
      return word(W3[i][0], W3[i][1], 370, fg[i], 200);
    }
    return null;
  };
  const once = st(9);
  const op = spr(f, once - 1, 10, 160);
  return (
    <Paper>
      <Chrome gf={s.from + f} idx={stage < 4 ? 'RYAN — 05 / 05' : undefined} />
      {rects.map((r, i) =>
        r[2] > 1 && r[3] > 1 ? (
          <div key={i} style={{position: 'absolute', left: r[0], top: r[1], width: r[2], height: r[3], background: colors[i], border: i === 2 ? `3px solid ${INK}` : 'none', boxSizing: 'border-box', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            {content(i, r)}
          </div>
        ) : null,
      )}
      {stage === 4 ? (
        <>
          <Chrome gf={s.from + f} red />
          <div style={{position: 'absolute', left: 80, top: 560, display: 'flex', gap: 34}}>
            <div style={{...bigStyle(170, PAPER), opacity: f >= st(7) - 1 ? 1 : 0}}>AT</div>
            <div style={{...bigStyle(170, PAPER), opacity: f >= st(8) - 1 ? 1 : 0}}>LEAST</div>
          </div>
          <div style={{position: 'absolute', left: 74, top: 740, ...bigStyle(fitSize('ONCE.”', 870, 400), PAPER), transform: `scale(${lerp(1.35, 1, op)})`, transformOrigin: '0% 50%', opacity: f >= once - 1 ? 1 : 0}}>
            ONCE.”
          </div>
          <div style={{position: 'absolute', left: 80, top: 1200, ...mono(28, PAPER), opacity: prog(f, once + 6, once + 12)}}>
            — RYAN
          </div>
        </>
      ) : null}
    </Paper>
  );
};
