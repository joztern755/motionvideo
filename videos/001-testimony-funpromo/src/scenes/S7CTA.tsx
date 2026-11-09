import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {C, SAFE, SANS, SERIF, EMOJI, b, MaskLine, useSpring} from '../shared';
import {PaperBG, Sphere, ClayBubble, Typing, Camera, Scrap, clayShadow, stepped} from '../kit';

// S7 · 25.3–30.0s · CTA end card (held ≥ 4s): Join Alpha this Sunday · kingdomcity.com/alpha · logos
export const S7_DUR = 900 - b(36);

const Coin: React.FC<{src: string; start: number; size: number; pad?: number}> = ({src, start, size, pad = 18}) => {
  const s = useSpring(start, {damping: 9, stiffness: 140});
  return (
    <div style={{width: size, height: size, borderRadius: size, background: C.cream, boxShadow: clayShadow(), display: 'flex', alignItems: 'center', justifyContent: 'center', padding: pad, boxSizing: 'border-box', transform: `scale(${s})`}}>
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
    </div>
  );
};

export const S7CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const card = useSpring(b(2), {damping: 10, stiffness: 120});
  const f = stepped(frame);
  const urlOn = f >= b(4);
  return (
    <PaperBG>
      <Camera dur={S7_DUR} push={0.03}>
        <Scrap x={-100} y={500} w={1300} h={760} rot={-3} color={C.gold} start={b(2) - 3} from={900} />
        <Sphere x={820} y={250} r={180} tone="red" delay={4} />
        <Sphere x={-40} y={1440} r={120} tone="cream" delay={10} />
        <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 20, display: 'flex', flexDirection: 'column', gap: 24}}>
          <Typing start={0} end={6} />
          <ClayBubble start={6} text="see u sunday? 👀" size={48} />
        </div>
        {/* pinned CTA card */}
        <div
          style={{
            position: 'absolute', left: SAFE.left, top: 600, width: 878, padding: '48px 56px', borderRadius: 64, background: C.cream,
            boxShadow: clayShadow('rgba(234,0,41,.12)'), opacity: card > 0.01 ? 1 : 0,
            transform: `translateY(${(1 - card) * 200 + Math.sin(frame / 20) * 3}px) scale(${0.85 + 0.15 * card}) rotate(${(1 - card) * -4}deg)`,
          }}
        >
          <div style={{fontFamily: `${SANS}, ${EMOJI}`, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: C.red, textTransform: 'uppercase'}}>📌 Pinned</div>
          {['Join Alpha', 'this Sunday'].map((l, i) => (
            <MaskLine key={i} start={b(2) + 8 + i * 6} dur={16}>
              <div style={{fontFamily: SERIF, fontSize: 150, lineHeight: 0.98, color: C.ink}}>{l}</div>
            </MaskLine>
          ))}
        </div>
        {/* url as cut-out label */}
        <div style={{position: 'absolute', left: SAFE.left, top: 1150, opacity: urlOn ? 1 : 0, transform: `rotate(-2deg) scale(${urlOn && f - b(4) < 3 ? 1.2 : 1})`, transformOrigin: 'left center'}}>
          <div style={{background: C.ink, color: C.cream, fontFamily: SANS, fontWeight: 700, fontSize: 58, padding: '16px 30px', boxShadow: '0 8px 14px rgba(34,32,27,.2)'}}>kingdomcity.com/alpha</div>
        </div>
        {/* logos on clay coins */}
        <div style={{position: 'absolute', left: SAFE.left, top: 1300, display: 'flex', gap: 30, alignItems: 'center'}}>
          <Coin src="Kingdomcity-Logo-Black-Round-300px.png" start={b(5)} size={190} pad={14} />
          <Coin src="Alpha-Logo-Red-v2.png" start={b(5) + 4} size={190} pad={34} />
        </div>
      </Camera>
    </PaperBG>
  );
};
