// HopeTex "One Dot" ad — timeline (30fps). Mirrors the 31.2s reel beat-for-beat.
export const FPS = 30;

const S = (sec: number) => Math.round(sec * FPS);

/** Scene boundaries in output frames [from, to). */
export const T = {
  hook: [S(0.0), S(3.0)],
  brand: [S(3.0), S(5.5)],
  wedo: [S(5.5), S(7.0)],
  formation: [S(7.0), S(10.0)],
  flip: [S(10.0), S(11.0)],
  compliant: [S(11.0), S(13.0)],
  penalties: [S(13.0), S(16.0)],
  banking: [S(16.0), S(19.0)],
  founders: [S(19.0), S(21.0)],
  growing: [S(21.0), S(23.0)],
  finale: [S(23.0), S(29.0)],
  endcard: [S(29.0), S(31.2)],
} as const;

export type SceneKey = keyof typeof T;
export const from = (k: SceneKey) => T[k][0];
export const to = (k: SceneKey) => T[k][1];
export const dur = (k: SceneKey) => T[k][1] - T[k][0];

export const TOTAL_FRAMES = S(31.2); // 936
