import { circleScale, type BreathState } from '../../features/breathing/breathing';
import type { BreathStatus } from '../../features/breathing/useBreathing';
import styles from './BreathePage.module.css';

interface Props {
  status: BreathStatus;
  state: BreathState;
  reducedMotion: boolean;
}

const PHASE_LABEL = { inhale: '吸氣', exhale: '吐氣' } as const;

export function BreathingCircle({ status, state, reducedMotion }: Props) {
  const running = status === 'running';
  // 減少動態效果時圓圈不縮放，只換文字和顏色深淺
  const scale = running && !reducedMotion ? circleScale(state) : 0.8;
  const label = running ? PHASE_LABEL[state.phase] : status === 'done' ? '做得很好' : '準備好了嗎';

  return (
    <div className={styles.stage}>
      <div
        className={styles.circle}
        data-phase={running ? state.phase : undefined}
        style={{ transform: `scale(${scale})` }}
        aria-hidden="true"
      />
      <div className={styles.center}>
        <p className={styles.phase}>{label}</p>
        {running && <p className={styles.seconds}>{state.secondsLeft}</p>}
      </div>
      {/* 螢幕閱讀器只在換階段時讀出，不會每秒都念 */}
      <p className="visually-hidden" aria-live="assertive">
        {running ? PHASE_LABEL[state.phase] : ''}
      </p>
    </div>
  );
}
