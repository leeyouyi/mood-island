import { useRef, type KeyboardEvent } from 'react';
import { MOOD_META, type MoodEntry } from '../../features/mood/types';
import { buildMonthGrid, formatDayLabel } from '../../features/calendar/calendar';
import styles from './ReviewPage.module.css';

const WEEK = ['日', '一', '二', '三', '四', '五', '六'];

interface Props {
  ym: string;
  entries: readonly MoodEntry[];
  selected: string | null;
  today: string;
  onSelect: (date: string) => void;
}

/** 純展示：只吃這個月的紀錄，不碰資料庫 */
export function MoodCalendar({ ym, entries, selected, today, onSelect }: Props) {
  const byDate = new Map(entries.map((e) => [e.date, e]));
  const cells = buildMonthGrid(ym);
  const ref = useRef<HTMLDivElement>(null);

  // 方向鍵在日期間移動（左右一天、上下一週）
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const move: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    const step = move[e.key];
    if (step === undefined || !selected) return;
    const idx = cells.indexOf(selected);
    const next = cells[idx + step];
    if (!next || next > today) return;
    e.preventDefault();
    onSelect(next);
    ref.current?.querySelector<HTMLElement>(`[data-date="${next}"]`)?.focus();
  };

  return (
    <div className={styles.calendar}>
      <div className={styles.weekRow} aria-hidden="true">
        {WEEK.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>
      <div className={styles.days} ref={ref} onKeyDown={onKeyDown}>
        {cells.map((date, i) => {
          if (!date) return <span key={`blank-${i}`} className={styles.blank} />;
          const entry = byDate.get(date);
          const meta = entry ? MOOD_META[entry.mood] : null;
          const isFuture = date > today;
          const isSelected = date === selected;
          // 只有被選的那天可以 Tab 進來，其他用方向鍵
          const tabbable = isSelected || (!selected && date === today);
          const classes = [styles.day];
          if (isSelected) classes.push(styles.daySelected);
          if (date === today) classes.push(styles.dayToday);
          return (
            <button
              key={date}
              type="button"
              data-date={date}
              className={classes.join(' ')}
              disabled={isFuture}
              tabIndex={tabbable ? 0 : -1}
              aria-pressed={isSelected}
              aria-label={`${formatDayLabel(date)}，${meta ? meta.label : '沒有紀錄'}${date === today ? '，今天' : ''}`}
              onClick={() => onSelect(date)}
            >
              <span className={styles.dayNum}>{Number(date.slice(8))}</span>
              <span
                className={meta ? styles.dot : isFuture ? styles.dot : `${styles.dot} ${styles.dotEmpty}`}
                style={meta ? { background: meta.color } : undefined}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
