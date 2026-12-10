import { useBreathing, usePrefersReducedMotion } from '../features/breathing/useBreathing';
import { BreathingCircle } from './breathe/BreathingCircle';
import styles from './breathe/BreathePage.module.css';

export function BreathePage() {
  const { status, state, start, stop } = useBreathing();
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>呼吸角落</h1>
        <p className={styles.subtitle}>跟著圓圈，吸氣 4 秒、吐氣 6 秒，一分鐘就好。</p>
      </header>

      <BreathingCircle status={status} state={state} reducedMotion={reducedMotion} />

      <p className={styles.note} aria-live="polite">
        {status === 'running' && `還有 ${state.sessionSecondsLeft} 秒`}
        {status === 'done' && '現在的你，有比一分鐘前放鬆一點嗎？'}
        {status === 'idle' && '找個舒服的姿勢，肩膀放鬆。'}
      </p>

      {status === 'running' ? (
        <button type="button" className={styles.secondary} onClick={stop}>
          先停下來
        </button>
      ) : (
        <button type="button" className={styles.primary} onClick={start}>
          {status === 'done' ? '再來一次' : '開始'}
        </button>
      )}
    </div>
  );
}
