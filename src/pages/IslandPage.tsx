import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useIsland } from '../features/island/useIsland';
import { IslandScene } from '../features/island/IslandScene';
import { useTodayEntry } from '../features/mood/hooks';
import { moodRepo } from '../db/repo';
import { seedDemo } from '../db/seedDemo';
import { GreetingHeader } from './island/GreetingHeader';
import { TodayPromptCard } from './island/TodayPromptCard';
import styles from './island/IslandPage.module.css';

export function IslandPage() {
  const items = useIsland();
  const today = useTodayEntry();
  const [seeding, setSeeding] = useState(false);
  // 從記錄頁存檔回來時，溫柔地告訴使用者小島有變化
  const justSaved = (useLocation().state as { justSaved?: boolean } | null)?.justSaved === true;

  const loadDemo = async () => {
    setSeeding(true);
    try {
      await seedDemo(moodRepo);
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className={styles.page}>
      <GreetingHeader />

      {justSaved && (
        <p role="status" className={styles.saved}>
          收到了，小島長出了新東西。
        </p>
      )}

      <div className={styles.islandWrap}>
        <IslandScene items={items ?? []} />
        {items && (
          <p className={styles.badge}>
            {items.length > 0 ? `小島已經長出 ${items.length} 樣東西` : '小島還空空的，記下第一天吧'}
          </p>
        )}
      </div>

      <TodayPromptCard entry={today} />

      {import.meta.env.DEV && items?.length === 0 && (
        <button type="button" className={styles.devButton} onClick={loadDemo} disabled={seeding}>
          {seeding ? '載入中…' : '（開發用）載入示範資料'}
        </button>
      )}
    </div>
  );
}
