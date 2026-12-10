// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react';
import { useBreathing } from './useBreathing';

/** 手動控制的時鐘和 rAF，測試不用真的等 1 分鐘 */
function fakeClock() {
  let t = 1000;
  let cbs: FrameRequestCallback[] = [];
  return {
    now: () => t,
    raf: (cb: FrameRequestCallback) => cbs.push(cb),
    caf: () => { cbs = []; },
    advance(ms: number) {
      t += ms;
      const run = cbs;
      cbs = [];
      run.forEach((cb) => cb(t));
    },
  };
}

describe('useBreathing', () => {
  it('開始後依經過時間切換吸氣、吐氣', () => {
    const clock = fakeClock();
    const { result } = renderHook(() => useBreathing(clock));
    expect(result.current.status).toBe('idle');

    act(() => result.current.start());
    act(() => clock.advance(1000));
    expect(result.current.status).toBe('running');
    expect(result.current.state).toMatchObject({ phase: 'inhale', secondsLeft: 3 });

    act(() => clock.advance(4000));
    expect(result.current.state.phase).toBe('exhale');
  });

  it('切到背景很久再回來，直接跳到正確時間（不會累積誤差）', () => {
    const clock = fakeClock();
    const { result } = renderHook(() => useBreathing(clock));
    act(() => result.current.start());
    act(() => clock.advance(37_000)); // 一次跳 37 秒
    expect(result.current.state).toMatchObject({ phase: 'exhale', sessionSecondsLeft: 23 });
  });

  it('滿 1 分鐘自動結束；可以停下來回到 idle', () => {
    const clock = fakeClock();
    const { result } = renderHook(() => useBreathing(clock));
    act(() => result.current.start());
    act(() => clock.advance(60_000));
    expect(result.current.status).toBe('done');

    act(() => result.current.start());
    act(() => clock.advance(500));
    act(() => result.current.stop());
    expect(result.current.status).toBe('idle');
  });
});
