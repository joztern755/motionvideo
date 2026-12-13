import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Scene} from '../lib/data';
import {ease, lerp, prog, spr} from '../lib/anim';
import {Logo, ONSCREEN_URL, QR} from '../lib/ui';
import {BG, Bokeh, dmono, Prism, sans, specText, SPEC_GRAD} from './prism';

// End card: a glass panel turns in from edge-on (match cut from the photo card), Connects. in spectrum, 2026 -> 2027, QR held still.
export const C8CTA: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const turn = prog(f, 0, 14, ease.expoOut);
  const settled = f >= 26;
  const conn = spr(f, 8, 13, 120);
  const roll = prog(f, 20, 34, ease.backOut);
  const qrIn = prog(f, 10, 26, ease.expoOut);
  return (
    <AbsoluteFill style={{background: BG, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 90, top: 420, width: 900, height: 1000, background: SPEC_GRAD, filter: 'blur(140px)', opacity: 0.28}} />
      <Bokeh n={10} seed={31} blur={26} opacity={0.3} />
      <Prism id="c8" cx={900} cy={1640} size={90} ry={f * 0.02} rx={0.3} beam={0} spectrum={0} glow={0.6} />
      <AbsoluteFill style={{perspective: 1800}}>
        <div
          style={{
            position: 'absolute',
            left: 90,
            top: 276,
            width: 900,
            height: 1250,
            borderRadius: 48,
            background: 'linear-gradient(160deg, rgba(255,255,255,0.14), rgba(255,255,255,0.03) 50%, rgba(160,200,255,0.08))',
            border: '1.5px solid rgba(255,255,255,0.35)',
            boxShadow: '0 50px 120px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.5)',
            backdropFilter: 'blur(16px)',
            transform: settled ? 'none' : `rotateY(${(1 - turn) * -86}deg)`,
          }}
        >
          <div style={{position: 'absolute', top: 54, left: 0, width: 900, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 40}}>
            <Logo name="kc-white" h={116} />
            <div style={{width: 1.5, height: 86, background: 'rgba(255,255,255,0.35)'}} />
            <Logo name="alpha" h={110} />
          </div>
          <div style={{position: 'absolute', top: 226, left: 0, width: 900, textAlign: 'center', ...sans(46, 500, '#e6e9f5'), opacity: prog(f, 4, 16)}}>Next year, Alpha comes to</div>
          <div style={{position: 'absolute', top: 280, left: 0, width: 900, textAlign: 'center'}}>
            <span style={{display: 'inline-block', ...sans(170, 800), ...specText(), transform: `scale(${lerp(0.8, 1, conn)})`, opacity: Math.min(1, conn * 2), paddingRight: 8}}>Connects.</span>
          </div>
          <div style={{position: 'absolute', top: 480, left: 0, width: 900, display: 'flex', justifyContent: 'center', ...sans(64, 700), letterSpacing: '0.04em'}}>
            <span>202</span>
            <span style={{display: 'inline-block', height: 68, overflow: 'hidden'}}>
              <span style={{display: 'block', transform: `translateY(${-roll * 68}px)`}}>
                <span style={{display: 'block', height: 68, opacity: 0.4}}>6</span>
                <span style={{display: 'block', height: 68, ...specText()}}>7</span>
              </span>
            </span>
          </div>
          <div style={{position: 'absolute', top: 596, left: 250, transform: settled ? 'none' : `translateY(${(1 - qrIn) * 70}px) scale(${lerp(0.9, 1, qrIn)})`, opacity: settled ? 1 : qrIn, borderRadius: 26, boxShadow: '0 0 60px rgba(122,215,255,0.3)'}}>
            <QR size={400} radius={26} pad={10} />
          </div>
          <div style={{position: 'absolute', top: 1030, left: 0, width: 900, textAlign: 'center', opacity: prog(f, 22, 34)}}>
            <div style={dmono(26, '#aab0c4')}>Scan to find out more</div>
            <div style={{...sans(46, 700), marginTop: 14}}>{ONSCREEN_URL}</div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
