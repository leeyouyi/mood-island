import { MOOD_META, type MoodEntry } from '../../features/mood/types';
import { MoodIcon } from '../../features/mood/MoodIcon';
import { formatDayLabel } from '../../features/calendar/calendar';
import styles from './ReviewPage.module.css';

interface Props {
  date: string;
  entry: MoodEntry | undefined;
}

export function DayDetailCard({ date, entry }: Props) {
  const meta = entry ? MOOD_META[entry.mood] : null;
  return (
    <section className={styles.detail} aria-live="polite" aria-labelledby="day-detail-title">
      <div className={styles.detailHead}>
        {entry && meta && (
          <span style={{ color: meta.color }}>
            <MoodIcon mood={entry.mood} size={32} />
          </span>
        )}
        <h2 id="day-detail-title" className={styles.detailTitle}>
          {formatDayLabel(date)}
          {meta ? `・${meta.label}` : ''}
        </h2>
      </div>
      <p className={styles.detailBody}>
        {!entry ? '這天沒有留下紀錄，休息也是很好的事。' : entry.note ?? '這天沒有留言，只留下了天氣。'}
      </p>
    </section>
  );
}
