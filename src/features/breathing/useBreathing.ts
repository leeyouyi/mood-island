import { useCallback, useEffect, useRef, useState } from 'react';
import { getBreathState, type BreathState } from './breathing';

export type BreathStatus = 'idle' | 'running' | 'done';

interface Options {
  now?: () => number;
  raf?: (cb: FrameRequestCallback) => number;
  caf?: (id: number) => void;
}

/**
 * 用 requestAnimationFrame 更新，但時間一律用「開始時間 − 現在」算：
 * 切到背景 rAF 會暫停，回來時直接跳到正確的階段，不會越跑越慢。
 */
export function useBreathing({
  now = () => performance.now(),
  raf = (cb) => requestAnimationFrame(cb),
  caf = (id) => cancelAnimationFrame(id),
}: Options = {}) {
  const [status, setStatus] = useState<BreathStatus>('idle');
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef(0);
  const frameRef = useRef<number | null>(null);
  // 讓 effect 用到最新的函式，又不必把它們放進相依陣列
  const fns = useRef({ now, raf, caf });
  fns.current = { now, raf, caf };

  const stopFrame = () => {
    if (frameRef.current !== null) fns.current.caf(frameRef.current);
    frameRef.current = null;
  };

  useEffect(() => {
    if (status !== 'running') return;
    const tick = () => {
      const e = fns.current.now() - startRef.current;
      setElapsed(e);
      if (getBreathState(e).done) {
        setStatus('done');
        return;
      }
      frameRef.current = fns.current.raf(tick);
    };
    frameRef.current = fns.current.raf(tick);
    return stopFrame;
  }, [status]);

  const start = useCallback(() => {
    startRef.current = fns.current.now();
    setElapsed(0);
    setStatus('running');
  }, []);

  const stop = useCallback(() => {
    stopFrame();
    setElapsed(0);
    setStatus('idle');
  }, []);

  const state: BreathState = getBreathState(elapsed);
  return { status, state, start, stop };
}

/** 跟著系統「減少動態效果」設定，設定改變時也會更新 */
export function usePrefersReducedMotion(): boolean {
  const query = '(prefers-reduced-motion: reduce)';
  const get = () => typeof window !== 'undefined' && !!window.matchMedia?.(query).matches;
  const [reduced, setReduced] = useState(get);
  useEffect(() => {
    const mql = window.matchMedia?.(query);
    if (!mql) return;
    const onChange = () => setReduced(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);
  return reduced;
}
