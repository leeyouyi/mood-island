import type { IslandDB } from './index';
import { MOOD_TYPES, type MoodEntry, type MoodType } from '../features/mood/types';
import { isValidDateKey, monthRange } from '../lib/date';

export interface SaveMoodInput {
  date: string; // 'YYYY-MM-DD'
  mood: MoodType;
  note?: string;
}

export interface MoodRepo {
  /** 一天一筆：已經有就覆蓋（保留 createdAt），沒有就新增 */
  upsert(input: SaveMoodInput): Promise<MoodEntry>;
  get(date: string): Promise<MoodEntry | undefined>;
  getByMonth(ym: string): Promise<MoodEntry[]>;
  getAll(): Promise<MoodEntry[]>;
  remove(date: string): Promise<void>;
}

export const NOTE_MAX_LENGTH = 200;

/** 元件不直接碰 Dexie；之後要接後端，換掉這個實作就好 */
export function createMoodRepo(db: IslandDB, now: () => number = Date.now): MoodRepo {
  return {
    async upsert({ date, mood, note }) {
      if (!isValidDateKey(date)) throw new Error(`日期格式不正確：${date}`);
      if (!MOOD_TYPES.includes(mood)) throw new Error(`未知的心情：${mood}`);

      const trimmed = note?.trim();
      if (trimmed && trimmed.length > NOTE_MAX_LENGTH) {
        throw new Error(`留言最多 ${NOTE_MAX_LENGTH} 字`);
      }

      return db.transaction('rw', db.entries, async () => {
        const existing = await db.entries.get(date);
        const t = now();
        const entry: MoodEntry = {
          id: date,
          date,
          mood,
          ...(trimmed ? { note: trimmed } : {}),
          createdAt: existing?.createdAt ?? t,
          updatedAt: t,
        };
        await db.entries.put(entry);
        return entry;
      });
    },

    get(date) {
      return db.entries.get(date);
    },

    // async：格式錯誤時回傳 rejected Promise，而不是同步丟錯，呼叫端只要處理一種錯誤
    async getByMonth(ym) {
      const [from, to] = monthRange(ym);
      return db.entries.where('date').between(from, to, true, true).sortBy('date');
    },

    getAll() {
      return db.entries.orderBy('date').toArray();
    },

    async remove(date) {
      await db.entries.delete(date);
    },
  };
}
