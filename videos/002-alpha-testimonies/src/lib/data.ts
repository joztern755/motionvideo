import raw from '../data/data.json';

export type Word = [string, number];
export type Clip = {id: string; speaker: string; file: string; words: Word[]; dur: number; env: number[]};
export type Scene = {
  id: string; start: number; end: number; from: number; to: number; dur: number;
  voiceStart?: number; voiceDur?: number; voiceFrom?: number;
};
export type VideoKey = 'A' | 'B' | 'C';
export type VideoData = {track: string; bpm: number; period: number; beats: number[]; total: number; frames: number; scenes: Scene[]};

export const DATA = raw as unknown as {
  fps: number; total: number; clips: Clip[];
  speakers: {name: string; wave: number[]}[];
  videos: Record<VideoKey, VideoData>;
};

export const FPS = 30;
export const W = 1080;
export const H = 1920;
/** A and C are 30s; B is 33.6s (whole of track 3). Use video(k).frames for a video's own length. */
export const TOTAL_FRAMES = 900;

// 9:16 safe zone (keep text and key UI inside): top 14%, bottom 20%, right 12%.
export const SAFE = {top: Math.round(H * 0.14), bottom: Math.round(H * 0.8), left: 80, right: Math.round(W * 0.88)};

export const clip = (id: string) => DATA.clips.find((c) => c.id === id)!;
export const video = (k: VideoKey) => DATA.videos[k];
export const scene = (k: VideoKey, id: string) => DATA.videos[k].scenes.find((s) => s.id === id)!;

/** Voice envelope (0..1) at a frame local to the scene. */
export const voiceLevel = (k: VideoKey, id: string, localFrame: number) => {
  const s = scene(k, id);
  const c = clip(id);
  if (s.voiceFrom === undefined) return 0;
  const i = localFrame - (s.voiceFrom - s.from);
  if (i < 0 || i >= c.env.length) return 0;
  return c.env[Math.floor(i)];
};

/** Beat times (seconds) for a video; pulse decays after each beat. */
export const beatPulse = (k: VideoKey, frame: number, decay = 6) => {
  const t = frame / FPS;
  const beats = DATA.videos[k].beats;
  let last = -10;
  for (const b of beats) {
    if (b <= t) last = b;
    else break;
  }
  const dt = (t - last) * FPS;
  return dt < 0 ? 0 : Math.exp(-dt / decay);
};
