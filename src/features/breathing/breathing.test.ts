import { CYCLE_MS, MIN_SCALE, SESSION_MS, circleScale, getBreathState } from './breathing';

describe('getBreathState', () => {
  it('一開始是吸氣，還剩 4 秒', () => {
    expect(getBreathState(0)).toMatchObject({ phase: 'inhale', progress: 0, secondsLeft: 4, sessionSecondsLeft: 60 });
  });

  it('4 秒後換吐氣，還剩 6 秒', () => {
    expect(getBreathState(4000)).toMatchObject({ phase: 'exhale', progress: 0, secondsLeft: 6 });
    expect(getBreathState(7000)).toMatchObject({ phase: 'exhale', progress: 0.5, secondsLeft: 3 });
  });

  it('每 10 秒循環一次', () => {
    expect(getBreathState(CYCLE_MS + 1000)).toMatchObject({ phase: 'inhale', secondsLeft: 3 });
  });

  it('滿 1 分鐘就結束', () => {
    expect(getBreathState(SESSION_MS - 1).done).toBe(false);
    expect(getBreathState(SESSION_MS)).toMatchObject({ done: true, sessionSecondsLeft: 0 });
  });

  it('負數當成 0（時鐘誤差也不會壞）', () => {
    expect(getBreathState(-50).phase).toBe('inhale');
  });
});

describe('circleScale', () => {
  it('吸氣從小變大，吐氣從大變小', () => {
    expect(circleScale({ phase: 'inhale', progress: 0 })).toBeCloseTo(MIN_SCALE);
    expect(circleScale({ phase: 'inhale', progress: 1 })).toBeCloseTo(1);
    expect(circleScale({ phase: 'exhale', progress: 0 })).toBeCloseTo(1);
    expect(circleScale({ phase: 'exhale', progress: 1 })).toBeCloseTo(MIN_SCALE);
  });
});
