import { useState } from 'react';
import { useMonthEntries } from '../features/mood/hooks';
import { formatMonthTitle, shiftMonth, toMonthKey } from '../features/calendar/calendar';
import { toLocalDateKey } from '../lib/date';
import { MoodCalendar } from './review/MoodCalendar';
import { MoodSummary } from './review/MoodSummary';
import { DayDetailCard } from './review/DayDetailCard';
import styles from './review/ReviewPage.module.css';

export function ReviewPage({ now = new Date() }: { now?: Date }) {
  const today = toLocalDateKey(now);
  const thisMonth = toMonthKey(now);
  const [ym, setYm] = useState(thisMonth);
  const [selected, setSelected] = useState<string | null>(today);
  const entries = useMonthEntries(ym);

  const goMonth = (delta: number) => {
    const next = shiftMonth(ym, delta);
    setYm(next);
    // 回到本月就選今天，其他月份先不選
    setSelected(next === thisMonth ? today : null);
  };

  const selectedEntry = entries?.find((e) => e.date === selected);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>回顧</h1>
        <p className={styles.subtitle}>每一種天氣，都是小島的一部分。</p>
      </header>

      <div className={styles.switcher}>
        <button type="button" className={styles.arrow} onClick={() => goMonth(-1)} aria-label="上個月">
          ‹
        </button>
        <h2 className={styles.month} aria-live="polite">
          {formatMonthTitle(ym)}
        </h2>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => goMonth(1)}
          disabled={ym >= thisMonth}
          aria-label="下個月"
        >
          ›
        </button>
      </div>

      {entries === undefined ? (
        <div className={styles.loading} aria-busy="true" />
      ) : (
        <>
          <MoodSummary entries={entries} />
          <MoodCalendar ym={ym} entries={entries} selected={selected} today={today} onSelect={setSelected} />
          {selected ? (
            <DayDetailCard date={selected} entry={selectedEntry} />
          ) : (
            <p className={styles.hint}>點一天，看看那天留下的話。</p>
          )}
        </>
      )}
    </div>
  );
}
