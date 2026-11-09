import React from 'react';
import {C, SAFE, b} from '../shared';
import {PaperBG, Print, Scrap, Sphere, ChatHeader, ClayBubble, Typing, PaperWipe, Camera} from '../kit';

// S1 · 0.0–2.8s · Hook: motion + words from frame 1
export const S1_DUR = b(4);
export const S1Hook: React.FC = () => (
  <PaperBG>
    <Camera dur={S1_DUR} push={0.06}>
      <Scrap x={560} y={1330} w={560} h={380} rot={8} start={b(2)} />
      <Print src="Alpha-Group-4.jpg" x={430} y={980} w={560} rot={5} start={b(1)} />
      <Sphere x={790} y={170} r={220} tone="gold" delay={0} />
      <Sphere x={-70} y={1500} r={170} tone="red" delay={8} />
      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 20, width: SAFE.right - SAFE.left, display: 'flex', flexDirection: 'column', gap: 30}}>
        <ChatHeader text="Alpha Sunday 🍝" />
        <Typing start={0} end={4} />
        <ClayBubble start={4} text="ok honest review of Alpha 👀" size={66} maxW={800} />
      </div>
    </Camera>
    <PaperWipe at={S1_DUR - 9} color={C.gold} />
  </PaperBG>
);
