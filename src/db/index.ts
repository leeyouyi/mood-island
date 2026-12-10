import Dexie, { type Table } from 'dexie';
import type { MoodEntry } from '../features/mood/types';

export class IslandDB extends Dexie {
  entries!: Table<MoodEntry, string>;

  constructor(name = 'mood-island') {
    super(name);
    this.version(1).stores({
      entries: 'id, date', // id 是主鍵，date 建索引方便查月份
    });
  }
}

export const db = new IslandDB();
