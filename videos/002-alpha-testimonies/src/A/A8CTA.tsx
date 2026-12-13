import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Scene} from '../lib/data';
import {ease, lerp, prog, spr} from '../lib/anim';
import {Logo, ONSCREEN_URL, QR} from '../lib/ui';
import {GRAD_TEXT, NAVY_BG, Threads} from './threads';

// End card: card-flip in, Connects. with a drawn underline, 2026 -> 2027 digit roll, QR held still >= 4s.
export const A8CTA: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const flipIn = prog(f, 0, 10, ease.expoOut);
  const head = prog(f, 4, 18, ease.expoOut);
  const conn = spr(f, 8, 12, 130);
  const under = prog(f, 16, 34, ease.inOut);
  const roll = prog(f, 20, 34, ease.backOut);
  const qrIn = prog(f, 10, 26, ease.expoOut);
  const qrSettled = f >= 26;
  return (
    <AbsoluteFill style={{background: NAVY_BG, overflow: 'hidden'}}>
      <Threads id="a8" f={f + s.from} centerY={1700} spread={18} amp={26} waveAmp={50} opacity={0.8} />
      <AbsoluteFill style={{perspective: 1800}}>
        <AbsoluteFill style={{transform: `rotateY(${(1 - flipIn) * -90}deg)`, transformOrigin: '50% 48%'}}>
          <div style={{position: 'absolute', top: 290, left: 0, width: 1080, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 44}}>
            <Logo name="kc-white" h={128} />
            <div style={{width: 2, height: 96, background: 'rgba(255,255,255,0.35)'}} />
            <Logo name="alpha" h={122} />
          </div>
          <div style={{position: 'absolute', top: 492, left: 0, width: 1080, textAlign: 'center', fontFamily: 'Inter Tight', fontWeight: 400, fontSize: 50, color: '#e9ecff', opacity: head, transform: `translateY(${(1 - head) * 20}px)`}}>
            Next year, Alpha comes to
          </div>
          <div style={{position: 'absolute', top: 548, left: 0, width: 1080, textAlign: 'center'}}>
            <span
              style={{
                display: 'inline-block',
                fontFamily: 'Fraunces',
                fontStyle: 'italic',
                fontWeight: 600,
                fontSize: 200,
                lineHeight: '230px',
                letterSpacing: -6,
                paddingRight: 16,
                ...GRAD_TEXT,
                transform: `scale(${0.7 + 0.3 * conn})`,
                opacity: Math.min(1, conn * 2),
              }}
            >
              Connects.
            </span>
            <div style={{margin: '0 auto', height: 5, width: 640 * under, background: 'linear-gradient(90deg,#F7C873,#FF7A9A,#7FE3D6)', borderRadius: 3}} />
          </div>
          <div style={{position: 'absolute', top: 820, left: 0, width: 1080, display: 'flex', justifyContent: 'center', fontFamily: 'Inter Tight', fontWeight: 800, fontSize: 72, color: '#fff', letterSpacing: 4}}>
            <span>202</span>
            <span style={{display: 'inline-block', height: 86, overflow: 'hidden', verticalAlign: 'top'}}>
              <span style={{display: 'block', transform: `translateY(${-roll * 86}px)`, lineHeight: '86px'}}>
                <span style={{display: 'block'}}>6</span>
                <span style={{display: 'block', ...GRAD_TEXT}}>7</span>
              </span>
            </span>
          </div>
          <div
            style={{
              position: 'absolute',
              top: 950,
              left: (1080 - 400) / 2,
              transform: qrSettled ? 'none' : `translateY(${(1 - qrIn) * 80}px) scale(${lerp(0.9, 1, qrIn)})`,
              opacity: qrSettled ? 1 : qrIn,
              boxShadow: '0 0 60px rgba(247,200,115,0.35)',
              borderRadius: 26,
            }}
          >
            <QR size={400} radius={26} pad={10} />
          </div>
          <div style={{position: 'absolute', top: 1376, left: 0, width: 1080, textAlign: 'center', opacity: prog(f, 22, 34)}}>
            <div style={{fontFamily: 'Inter Tight', fontWeight: 500, fontSize: 36, color: '#e9ecff'}}>Scan to find out more</div>
            <div style={{fontFamily: 'Inter Tight', fontWeight: 700, fontSize: 44, color: '#fff', marginTop: 10, letterSpacing: 0.5}}>{ONSCREEN_URL}</div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
