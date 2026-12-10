import { useNavigate } from 'react-router-dom';
import { useTodayEntry } from '../features/mood/hooks';
import { moodRepo } from '../db/repo';
import { toLocalDateKey } from '../lib/date';
import { RecordForm, type RecordFormValue } from './record/RecordForm';
import styles from './record/RecordPage.module.css';

export function RecordPage() {
  const today = useTodayEntry();
  const navigate = useNavigate();

  const save = async ({ mood, note }: RecordFormValue) => {
    // 存檔當下再取一次日期，跨過午夜也會記在正確的那天
    await moodRepo.upsert({ date: toLocalDateKey(), mood, note });
    navigate('/', { state: { justSaved: true } });
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>今天心裡的天氣</h1>
        <p className={styles.subtitle}>沒有對錯，選最接近現在的就好。</p>
      </header>
      {/* 讀取完才渲染表單，讓「改一下」能帶入今天的紀錄 */}
      {today === undefined ? (
        <div className={styles.loading} aria-busy="true" />
      ) : (
        <RecordForm key={today?.updatedAt ?? 'new'} initial={today} onSave={save} />
      )}
    </div>
  );
}
