import { MOOD_META, MOOD_TYPES, type MoodEntry } from '../../features/mood/types';
import { countMoods } from '../../features/calendar/calendar';
import styles from './ReviewPage.module.css';

export function MoodSummary({ entries }: { entries: readonly MoodEntry[] }) {
  const counts = countMoods(entries);
  return (
    <section aria-label="這個月的天氣統計" className={styles.summary}>
      <p className={styles.summaryTitle}>
        {entries.length > 0 ? `這個月記了 ${entries.length} 天` : '這個月還沒有紀錄，沒關係'}
      </p>
      <ul className={styles.chips}>
        {MOOD_TYPES.map((m) => (
          <li key={m} className={styles.chip}>
            <span className={styles.dot} style={{ background: MOOD_META[m].color }} aria-hidden="true" />
            {MOOD_META[m].label} {counts[m]} 天
          </li>
        ))}
      </ul>
    </section>
  );
}
