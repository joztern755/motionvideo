import React from 'react';
import {Scene} from '../lib/data';
import {ease, lerp, prog, spr} from '../lib/anim';
import {Logo, ONSCREEN_URL, QR} from '../lib/ui';
import {bigStyle, Chrome, INK, mono, Paper, RED, textW, useF} from './kit';

// End card on paper: logos, CONNECTS letter by letter with a red square full stop, 2026 -> 2027 roll, QR held still.
export const B8CTA: React.FC<{s: Scene}> = ({s}) => {
  const f = useF();
  const word = 'CONNECTS';
  const SZ = 196;
  const dot = SZ * 0.15;
  const total = textW(word, SZ) + dot + SZ * 0.03;
  let x = (1080 - total) / 2;
  const letters = [...word].map((c, i) => {
    const lx = x;
    x += textW(c, SZ) - 0.02 * SZ;
    const p = prog(f, 6 + i * 1.5, 13 + i * 1.5, ease.expoOut);
    return (
      <div key={i} style={{position: 'absolute', left: lx, top: 0, overflow: 'hidden', height: SZ * 0.9}}>
        <div style={{...bigStyle(SZ, INK), transform: `translateY(${(1 - p) * 105}%)`}}>{c}</div>
      </div>
    );
  });
  const dp = spr(f, 20, 9, 260);
  const roll = prog(f, 22, 36, ease.backOut);
  const qrIn = prog(f, 10, 26, ease.expoOut);
  const qrSettled = f >= 26;
  const logos = prog(f, 0, 12, ease.expoOut);
  return (
    <Paper>
      <Chrome gf={s.from + f} />
      <div style={{position: 'absolute', top: 372, left: 0, width: 1080, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 44, opacity: logos, transform: `translateY(${(1 - logos) * -20}px)`}}>
        <Logo name="kc-black" h={112} />
        <div style={{width: 2, height: 90, background: INK, opacity: 0.4}} />
        <Logo name="alpha" h={108} />
      </div>
      <div style={{position: 'absolute', top: 528, left: 0, width: 1080, textAlign: 'center', ...mono(32, INK), opacity: prog(f, 4, 14)}}>
        NEXT YEAR, ALPHA COMES TO
      </div>
      <div style={{position: 'absolute', top: 580, left: 0, width: 1080, height: SZ}}>
        {letters}
        <div style={{position: 'absolute', left: x + SZ * 0.03, top: SZ * 0.86 - dot - SZ * 0.075, width: dot, height: dot, background: RED, transform: `scale(${dp})`}} />
      </div>
      <div style={{position: 'absolute', top: 780, left: 0, width: 1080, display: 'flex', justifyContent: 'center', ...bigStyle(104, RED), opacity: prog(f, 18, 24)}}>
        <span>202</span>
        <span style={{display: 'inline-block', height: 104 * 0.92, overflow: 'hidden'}}>
          <span style={{display: 'block', transform: `translateY(${-roll * 50}%)`}}>
            <span style={{display: 'block', height: 104 * 0.92, color: INK, opacity: 0.35}}>6</span>
            <span style={{display: 'block', height: 104 * 0.92}}>7</span>
          </span>
        </span>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 930,
          left: (1080 - 400) / 2,
          transform: qrSettled ? 'none' : `translateY(${(1 - qrIn) * 80}px) scale(${lerp(0.9, 1, qrIn)})`,
          opacity: qrSettled ? 1 : qrIn,
          border: `4px solid ${INK}`,
          borderRadius: 22,
        }}
      >
        <QR size={400} radius={18} pad={10} />
      </div>
      <div style={{position: 'absolute', top: 1364, left: 0, width: 1080, textAlign: 'center', opacity: prog(f, 22, 34)}}>
        <div style={{...mono(28, INK)}}>
          <span style={{color: RED}}>■</span> SCAN TO FIND OUT MORE
        </div>
        <div style={{...mono(42, INK), letterSpacing: '0.02em', marginTop: 12}}>{ONSCREEN_URL}</div>
      </div>
    </Paper>
  );
};
