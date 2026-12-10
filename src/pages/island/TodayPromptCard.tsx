import { Link } from 'react-router-dom';
import { MOOD_META, type MoodEntry } from '../../features/mood/types';
import styles from './IslandPage.module.css';

interface Props {
  /** undefined：讀取中；null：今天還沒記錄 */
  entry: MoodEntry | null | undefined;
}

export function TodayPromptCard({ entry }: Props) {
  if (entry === undefined) {
    return <section className={styles.card} aria-busy="true" />;
  }

  if (entry === null) {
    return (
      <section className={styles.card} aria-labelledby="today-title">
        <div className={styles.cardText}>
          <h2 id="today-title" className={styles.cardTitle}>今天心裡的天氣如何？</h2>
          <p className={styles.cardBody}>花 30 秒記下來，小島會為你長出新東西。</p>
        </div>
        <Link to="/record" className={styles.primary}>記錄今天</Link>
      </section>
    );
  }

  const meta = MOOD_META[entry.mood];
  return (
    <section className={styles.card} aria-labelledby="today-title">
      <div className={styles.cardText}>
        <h2 id="today-title" className={styles.cardTitle}>今天是{meta.label}的一天</h2>
        <p className={styles.cardBody}>{entry.note ?? meta.grow}</p>
      </div>
      <Link to="/record" className={styles.secondary}>改一下</Link>
    </section>
  );
}
