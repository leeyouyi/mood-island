import type { MoodRepo } from './moodRepo';
import type { MoodType } from '../features/mood/types';
import { toLocalDateKey } from '../lib/date';

const PATTERN: { mood: MoodType; note?: string }[] = [
  { mood: 'sun', note: '難得準時下班。' },
  { mood: 'cloud', note: '有點累，早點睡。' },
  { mood: 'sun', note: '和朋友吃了好吃的拉麵。' },
  { mood: 'storm', note: '會議被打斷好幾次，很煩。' },
  { mood: 'cloud' },
  { mood: 'sun', note: '週末去河濱散步。' },
  { mood: 'rain', note: '加班到很晚，但同事買了熱可可給我。' },
  { mood: 'cloud', note: '慢慢好一點了。' },
];

/** 開發用：塞入過去 N 天的示範資料（跳過今天，方便測試「今天還沒記錄」的狀態） */
export async function seedDemo(repo: MoodRepo, days = 23, today = new Date()): Promise<void> {
  for (let i = days; i >= 1; i--) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
    const p = PATTERN[i % PATTERN.length]!;
    await repo.upsert({ date: toLocalDateKey(d), mood: p.mood, note: p.note });
  }
}
