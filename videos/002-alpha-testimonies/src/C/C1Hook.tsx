import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Scene} from '../lib/data';
import {ease, lerp, prog} from '../lib/anim';
import {BG, Bokeh, dmono, Prism, sans, Sweep} from './prism';

// Hook: a beam of white light hits a glass prism and splits into colour; "It started with a question."; then the camera dollies through the glass.
export const C1Hook: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const beam = prog(f, 0, 8, ease.out);
  const fan = prog(f, 7, 24, ease.expoOut);
  const dolly = prog(f, 46, s.dur, ease.expoIn);
  const size = 230 * Math.pow(16, dolly);
  const textOut = prog(f, 46, 58, ease.inOut);
  const dark = prog(f, s.dur - 7, s.dur, ease.inOut);
  return (
    <AbsoluteFill style={{background: BG, overflow: 'hidden'}}>
      <Bokeh n={12} seed={2} blur={22} opacity={0.35 * (1 - dolly)} />
      <Prism id="c1" cx={540} cy={lerp(820, 900, dolly)} size={size} ry={0.45 + f * 0.012} rx={0.16} beam={beam} spectrum={fan} glow={1.2} />
      <div style={{position: 'absolute', left: 80, top: 300, ...dmono(24), opacity: prog(f, 4, 14) * (1 - textOut)}}>
        Kingdomcity · Alpha · five voices
      </div>
      <div style={{position: 'absolute', left: 80, top: 1170, opacity: 1 - textOut, filter: `blur(${textOut * 16}px)`, transform: `translateY(${textOut * -30}px)`}}>
        <Sweep p={prog(f, 12, 30, ease.inOut)}>
          <div style={sans(92, 700)}>It started with</div>
        </Sweep>
        <br />
        <Sweep p={prog(f, 22, 40, ease.inOut)}>
          <div style={{...sans(92, 300), fontStyle: 'normal'}}>a question.</div>
        </Sweep>
      </div>
      <AbsoluteFill style={{background: '#000', opacity: dark}} />
    </AbsoluteFill>
  );
};
