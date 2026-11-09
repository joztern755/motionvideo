import React from 'react';
import {C, SAFE, b} from '../shared';
import {PaperBG, Sphere, ChatHeader, ClayBubble, Typing, Reaction, Marker, CutWords, Credit, PaperWipe, Camera, Scrap} from '../kit';

// S2 · 2.8–8.4s · Testimony 1 (Speaker 2): relatable, answers the questions in our hearts
export const S2_DUR = b(12) - b(4);
export const S2Relatable: React.FC = () => (
  <PaperBG>
    <Camera dur={S2_DUR} push={0.04}>
      <Scrap x={-120} y={1000} w={1300} h={560} rot={-4} color={C.sand} start={b(6) - 3} from={700} />
      <Sphere x={850} y={1580} r={150} tone="cream" delay={10} />
      <Sphere x={880} y={300} r={120} tone="gold" delay={b(2)} />
      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 20, width: SAFE.right - SAFE.left, display: 'flex', flexDirection: 'column', gap: 28}}>
        <ChatHeader text="Alpha Sunday 🍝" />
        <ClayBubble start={0} text="very relatable tbh" dark />
        <Typing start={8} end={b(2)} />
        <ClayBubble start={b(2)} text="esp the street interviews 🎤" />
        <ClayBubble start={b(4)} text="questions people have in their hearts but don't know where to ask" maxW={730} size={46}>
          <Marker start={b(5)} w={880} h={380} style={{left: -60, top: -78}} />
          <Reaction start={b(5) + 6} emoji="🙌" />
        </ClayBubble>
      </div>
      <div style={{position: 'absolute', left: SAFE.left, top: 1110, width: 880}}>
        <CutWords text="Alpha really answers those questions." start={b(6)} />
        <Credit start={b(8)} text="— someone in our Alpha group" />
      </div>
    </Camera>
    <PaperWipe at={S2_DUR - 9} color={C.ink} />
  </PaperBG>
);
