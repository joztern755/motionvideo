import React from 'react';
import {C, SAFE, b} from '../shared';
import {PaperBG, CutWords, Camera, Scrap, Sphere} from '../kit';

// S6 · 23.9–25.3s · Line from Kingdomcity's Alpha page — hard cut on the downbeat
export const S6_DUR = b(36) - b(34);
export const S6Matters: React.FC = () => (
  <PaperBG tone={C.red}>
    <Camera dur={S6_DUR} push={0.08}>
      <Scrap x={-60} y={620} w={1200} h={640} rot={-3} color={C.paper} start={0} from={0} />
      <Sphere x={820} y={330} r={160} tone="gold" delay={0} />
      <div style={{position: 'absolute', left: SAFE.left, top: 720, width: 880}}>
        <CutWords text="Every question matters." start={0} size={150} every={2} inkEvery={2} />
      </div>
    </Camera>
  </PaperBG>
);
