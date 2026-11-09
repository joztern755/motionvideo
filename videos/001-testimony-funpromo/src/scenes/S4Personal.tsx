import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, SAFE, SERIF, b, MaskLine, useSpring} from '../shared';
import {PaperBG, Sphere, ClayBubble, Marker, Credit, PaperWipe, Camera, clayShadow} from '../kit';

// S4 · 14.0–19.5s · Testimony 3 (Speaker 3): quieter beat — God speaks to me personally
export const S4_DUR = b(28) - b(20);
export const S4Personal: React.FC = () => {
  const frame = useCurrentFrame();
  const card = useSpring(b(2), {damping: 11, stiffness: 110});
  return (
    <PaperBG tone={C.sand}>
      <Camera dur={S4_DUR} push={0.07}>
        <Sphere x={800} y={260} r={200} tone="gold" delay={0} />
        <Sphere x={-50} y={1560} r={140} tone="cream" delay={8} />
        <Sphere x={880} y={1500} r={90} tone="red" delay={14} />
        <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 20, display: 'flex', flexDirection: 'column'}}>
          <ClayBubble start={0} text="a really good reminder 🙏" />
        </div>
        <div
          style={{
            position: 'absolute', left: SAFE.left, top: 560, width: 878, padding: '56px 56px 48px', borderRadius: 64,
            background: C.cream, boxShadow: clayShadow('rgba(234,0,41,.10)'),
            opacity: card > 0.01 ? 1 : 0,
            transform: `translateY(${(1 - card) * 180 + Math.sin(frame / 18) * 3}px) scale(${0.85 + 0.15 * card})`,
          }}
        >
          {['God is constantly', 'trying to speak', 'to me personally.'].map((l, i) => (
            <MaskLine key={i} start={b(3) + i * 7} dur={18}>
              <div style={{position: 'relative', fontFamily: SERIF, fontSize: 112, lineHeight: 1.0, color: C.ink}}>
                {l}
                {i === 2 && <Marker start={b(6)} w={760} h={190} style={{left: -30, top: -40}} />}
              </div>
            </MaskLine>
          ))}
          <Credit start={b(7)} text="— someone in our Alpha group" color={C.gold} />
        </div>
      </Camera>
      <PaperWipe at={S4_DUR - 9} color={C.ink} />
    </PaperBG>
  );
};
