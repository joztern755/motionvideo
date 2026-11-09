import React from 'react';
import {C, SAFE, b} from '../shared';
import {PaperBG, Sphere, ClayBubble, Reaction, Print, CutWords, Credit, PaperWipe, Camera, Scrap} from '../kit';

// S3 · 8.4–14.0s · Testimony 2 (Speaker 4): simple topic, broken down, more to think about
export const S3_DUR = b(20) - b(12);
export const S3BreakDown: React.FC = () => (
  <PaperBG>
    <Camera dur={S3_DUR} push={0.05}>
      <Print src="Alpha-Group-2.jpg" x={420} y={640} w={580} rot={-5} start={b(1)} />
      <Scrap x={600} y={1460} w={480} h={300} rot={-7} start={b(3)} />
      <Sphere x={-60} y={1380} r={190} tone="red" delay={6} />
      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 20, width: 800, display: 'flex', flexDirection: 'column', gap: 28}}>
        <ClayBubble start={0} text="seems very simple at first…" maxW={640} />
        <ClayBubble start={b(2)} text="then they break it down 🤯" dark maxW={780}>
          <Reaction start={b(3)} emoji="🔥" />
        </ClayBubble>
      </div>
      <div style={{position: 'absolute', left: SAFE.left, top: 1150, width: 880}}>
        <CutWords text="It gives me more things to think about." start={b(5)} />
        <Credit start={b(7)} text="— someone in our Alpha group" />
      </div>
    </Camera>
    <PaperWipe at={S3_DUR - 9} color={C.gold} />
  </PaperBG>
);
