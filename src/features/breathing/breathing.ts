export type BreathPhase = 'inhale' | 'exhale';

export const INHALE_MS = 4000;
export const EXHALE_MS = 6000;
export const CYCLE_MS = INHALE_MS + EXHALE_MS;
/** 一次練習 1 分鐘 = 6 個循環 */
export const SESSION_MS = 60_000;

export interface BreathState {
  phase: BreathPhase;
  /** 目前這個階段的進度 0~1 */
  progress: number;
  /** 這個階段還剩幾秒（無條件進位，顯示用） */
  secondsLeft: number;
  /** 整次練習還剩幾秒 */
  sessionSecondsLeft: number;
  done: boolean;
}

/** 純函式：只看經過了多少毫秒，就能算出現在該吸還是該吐 */
export function getBreathState(elapsedMs: number): BreathState {
  const elapsed = Math.max(0, elapsedMs);
  if (elapsed >= SESSION_MS) {
    return { phase: 'exhale', progress: 1, secondsLeft: 0, sessionSecondsLeft: 0, done: true };
  }
  const t = elapsed % CYCLE_MS;
  const inhale = t < INHALE_MS;
  const phaseMs = inhale ? INHALE_MS : EXHALE_MS;
  const inPhase = inhale ? t : t - INHALE_MS;
  return {
    phase: inhale ? 'inhale' : 'exhale',
    progress: inPhase / phaseMs,
    secondsLeft: Math.ceil((phaseMs - inPhase) / 1000),
    sessionSecondsLeft: Math.ceil((SESSION_MS - elapsed) / 1000),
    done: false,
  };
}

/** 柔和的緩動，讓圓圈不會等速縮放 */
const easeInOut = (x: number) => 0.5 - Math.cos(Math.PI * x) / 2;

export const MIN_SCALE = 0.55;

/** 吸氣時從小變大，吐氣時從大變小 */
export function circleScale({ phase, progress }: Pick<BreathState, 'phase' | 'progress'>): number {
  const e = easeInOut(progress);
  const k = phase === 'inhale' ? e : 1 - e;
  return MIN_SCALE + (1 - MIN_SCALE) * k;
}
