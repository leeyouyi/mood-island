import { useLiveQuery } from 'dexie-react-hooks';
import { moodRepo } from '../../db/repo';
import { toLocalDateKey } from '../../lib/date';
import type { MoodEntry } from './types';

/** undefined 代表還在讀取中；資料庫一變動就自動重新渲染 */
export function useAllEntries(): MoodEntry[] | undefined {
  return useLiveQuery(() => moodRepo.getAll(), []);
}

/** undefined：讀取中；null：今天還沒記錄 */
export function useTodayEntry(): MoodEntry | null | undefined {
  const today = toLocalDateKey();
  return useLiveQuery(async () => (await moodRepo.get(today)) ?? null, [today]);
}

/** 某個月的紀錄（'YYYY-MM'）；undefined 代表讀取中 */
export function useMonthEntries(ym: string): MoodEntry[] | undefined {
  return useLiveQuery(() => moodRepo.getByMonth(ym), [ym]);
}
