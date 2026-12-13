import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Scene} from '../lib/data';
import {ease, lerp, prog, spr} from '../lib/anim';
import {NAVY_BG, Spark, threadPointAt, Threads, ThreadOpts} from './threads';

// Signature move: one thread draws itself across the dark, then six more snap in around it.
export const A1Hook: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const draw0 = prog(f, 0, 20, ease.expoOut);
  const reveal = [0, 1, 2, 3, 4, 5, 6].map((j) => {
    if (j === 3) return draw0;
    const order = Math.abs(j - 3); // center-out cascade
    return prog(f, 14 + order * 5, 30 + order * 5, ease.expoOut);
  });
  const ampIn = spr(f, 14, 9, 120);
  const o: ThreadOpts = {f, centerY: 1260, spread: 30, amp: 20 + 50 * ampIn, waveAmp: 90 * ampIn, speed: 1.3};
  const head = threadPointAt(3, o, Math.min(0.999, draw0));

  // camera: fast push-in with a settling roll; whip out at the end
  const push = lerp(1.0, 1.12, prog(f, 0, s.dur, ease.inOut));
  const roll = lerp(-2.2, 0, prog(f, 0, 40, ease.expoOut));
  const whip = prog(f, s.dur - 6, s.dur, ease.expoIn);

  const l1 = prog(f, 6, 24, ease.expoOut);
  const l2 = spr(f, 38, 10, 170);
  return (
    <AbsoluteFill style={{background: NAVY_BG, overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          transform: `translateX(${-1300 * whip}px) scale(${push}) rotate(${roll}deg) scaleX(${1 + whip * 0.25})`,
          filter: whip > 0 ? `blur(${whip * 18}px)` : undefined,
        }}
      >
        <Threads id="a1" {...o} reveal={reveal} />
        {draw0 < 1 && <Spark x={head[0]} y={head[1]} r={9} color="#F7C873" />}
        <div style={{position: 'absolute', left: 96, top: 560, width: 880}}>
          <div style={{overflow: 'hidden', height: 190}}>
            <div
              style={{
                fontFamily: 'Fraunces',
                fontStyle: 'italic',
                fontWeight: 300,
                fontSize: 168,
                lineHeight: '190px',
                color: '#fff',
                letterSpacing: -3,
                transform: `translateY(${(1 - l1) * 100}%)`,
              }}
            >
              7 people.
            </div>
          </div>
          <div
            style={{
              fontFamily: 'Inter Tight',
              fontWeight: 800,
              fontSize: 168,
              lineHeight: '180px',
              color: '#fff',
              letterSpacing: -6,
              transformOrigin: '0% 70%',
              transform: `scale(${0.4 + 0.6 * l2})`,
              opacity: Math.min(1, l2 * 2),
            }}
          >
            1 table.
          </div>
          <div
            style={{
              marginTop: 34,
              height: 3,
              width: 320 * prog(f, 50, 72, ease.expoOut),
              background: 'linear-gradient(90deg,#F7C873,#FF7A9A,#7FE3D6)',
              borderRadius: 2,
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
