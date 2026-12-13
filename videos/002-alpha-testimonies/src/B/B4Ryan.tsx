import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Scene} from '../lib/data';
import {ease, lerp, prog, spr} from '../lib/anim';
import {useWords} from '../lib/ui';
import {bigStyle, Chrome, fitSize, INK, mono, PAPER, Paper, RED, Rise, textW, useF} from './kit';

/** Red marker swipe behind a word; text flips to paper as the bar passes. */
const Marker: React.FC<{p: number; size: number; text: string; pad?: number}> = ({p, size, text, pad = 14}) => {
  const w = textW(text, size) + pad * 2;
  return (
    <div style={{position: 'relative', display: 'inline-block'}}>
      <div style={{position: 'absolute', left: -pad, top: size * 0.02, height: size * 0.86, width: w * p, background: RED}} />
      <div style={{position: 'relative', ...bigStyle(size, INK)}}>{text}</div>
      <div style={{position: 'absolute', left: 0, top: 0, ...bigStyle(size, PAPER), clipPath: `inset(0 ${100 - p * 100}% 0 0)`}}>{text}</div>
    </div>
  );
};

// Ryan 1: TRANSFORMATIONAL drops letter by letter up a vertical spine; a stacked sentence with OPEN marked; JESUS. marked huge.
export const B4Ryan: React.FC<{s: Scene}> = ({s}) => {
  const f = useF();
  const w = useWords(s);
  const st = (i: number) => w[i].start;
  const CUT1 = 55;
  const CUT2 = 112;
  const idx = 'RYAN — 03 / 05';

  if (f < CUT1) {
    const T = 'TRANSFORMATIONAL';
    const size = Math.min(150, 1110 / (textW(T, 100) / 100));
    let x = 0;
    const letters = [...T].map((c, i) => {
      const lx = x;
      x += textW(c, size) - 0.02 * size;
      const a = st(2) - 2 + i * 0.6;
      const sp = spr(f, a, 10, 260, 0.5);
      return (
        <span key={i} style={{position: 'absolute', left: lx, top: 0, ...bigStyle(size, INK), transform: `translateY(${(1 - sp) * -260}px) rotate(${(1 - Math.min(1, sp)) * -30}deg)`, opacity: f >= a ? 1 : 0}}>
          {c}
        </span>
      );
    });
    const tilt = prog(f, 0, CUT1, ease.inOut);
    return (
      <Paper>
        <Chrome gf={s.from + f} idx={idx} />
        <AbsoluteFill style={{transform: `rotate(${lerp(-1.5, 1, tilt)}deg) scale(${1.03})`}}>
          <div style={{position: 'absolute', left: 80, top: 400}}>
            {/* ghost type is on screen from the first frame (it carries the whip-in), and fills as he says it */}
            <div style={{position: 'relative'}}>
              <div style={{position: 'absolute', ...bigStyle(250, 'transparent'), WebkitTextStroke: '2px rgba(12,12,12,0.22)'}}>IT’S</div>
              <Rise p={prog(f, st(0) - 1, st(0) + 6)}>
                <div style={bigStyle(250)}>IT’S</div>
              </Rise>
            </div>
            <div style={{height: 10}} />
            <div style={{position: 'relative'}}>
              <div style={{position: 'absolute', ...bigStyle(250, 'transparent'), WebkitTextStroke: '2px rgba(227,18,11,0.3)'}}>SO</div>
              <Rise p={prog(f, st(1) - 1, st(1) + 6)}>
                <div style={bigStyle(250, RED)}>SO</div>
              </Rise>
            </div>
          </div>
          {/* vertical spine, reads bottom to top */}
          <div style={{position: 'absolute', left: 950 - size * 0.92, top: 1440, width: 1200, height: size, transform: 'rotate(-90deg)', transformOrigin: '0 0'}}>{letters}</div>
          <div style={{position: 'absolute', left: 80, top: 1000, ...mono(26, INK), opacity: prog(f, st(2) + 10, st(2) + 18)}}>
            ADJ. <span style={{color: RED}}>/</span> 16 LETTERS <span style={{color: RED}}>/</span> 1 WORD FOR IT
          </div>
        </AbsoluteFill>
      </Paper>
    );
  }

  if (f < CUT2) {
    const SZ = 168;
    const lines = [
      [{t: 'THAT', i: 3}, {t: 'PEOPLE', i: 4}],
      [{t: 'WOULD', i: 5}, {t: 'BE', i: 6}],
      [{t: 'MORE', i: 7}, {t: 'OPEN', i: 8}],
      [{t: 'TO', i: 9}, {t: 'LISTEN', i: 10}],
    ];
    const scroll = prog(f, CUT1, CUT2, ease.inOut);
    return (
      <Paper>
        <Chrome gf={s.from + f} idx={idx} />
        <AbsoluteFill style={{transform: `translateY(${lerp(30, -30, scroll)}px)`}}>
          <div style={{position: 'absolute', left: 80, top: 400}}>
            {lines.map((ln, li) => (
              <div key={li} style={{display: 'flex', gap: SZ * 0.2, height: SZ * 0.9}}>
                {ln.map((wd) => {
                  const p = prog(f, st(wd.i) - 1, st(wd.i) + 5);
                  return wd.t === 'OPEN' ? (
                    <div key={wd.t} style={{opacity: f >= st(8) - 1 ? 1 : 0, transform: `translateY(${(1 - p) * 40}px)`}}>
                      <Marker p={prog(f, st(8) + 2, st(8) + 10, ease.inOut)} size={SZ} text="OPEN" />
                    </div>
                  ) : (
                    <Rise key={wd.t} p={p}>
                      <div style={bigStyle(SZ)}>{wd.t}</div>
                    </Rise>
                  );
                })}
              </div>
            ))}
          </div>
        </AbsoluteFill>
      </Paper>
    );
  }

  const J = 'JESUS.”';
  const jsz = fitSize(J, 800, 360);
  const jp = spr(f, st(12) - 1, 11, 180);
  return (
    <Paper>
      <Chrome gf={s.from + f} idx={idx} />
      <AbsoluteFill style={{transform: `scale(${1 + (f - CUT2) * 0.002})`, transformOrigin: '50% 55%'}}>
        <div style={{position: 'absolute', left: 80, top: 560}}>
          <Rise p={prog(f, CUT2, CUT2 + 6)}>
            <div style={bigStyle(150, INK)}>ABOUT</div>
          </Rise>
        </div>
        <div style={{position: 'absolute', left: 88, top: 760, transform: `scale(${lerp(0.7, 1, jp)})`, transformOrigin: '0% 50%', opacity: f >= st(12) - 1 ? 1 : 0}}>
          <Marker p={prog(f, st(12) + 3, st(12) + 12, ease.inOut)} size={jsz} text={J} pad={16} />
        </div>
      </AbsoluteFill>
    </Paper>
  );
};
