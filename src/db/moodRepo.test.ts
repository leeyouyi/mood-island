import 'fake-indexeddb/auto';
import { IslandDB } from './index';
import { createMoodRepo, NOTE_MAX_LENGTH, type MoodRepo } from './moodRepo';
import type { MoodType } from '../features/mood/types';

let db: IslandDB;
let repo: MoodRepo;
let clock: number;

beforeEach(() => {
  db = new IslandDB(`test-${Math.random()}`); // 每個測試一個乾淨的資料庫
  clock = 1_000;
  repo = createMoodRepo(db, () => clock);
});

afterEach(async () => {
  await db.delete();
});

describe('moodRepo.upsert', () => {
  it('新增一筆紀錄，id 等於日期', async () => {
    const saved = await repo.upsert({ date: '2026-12-10', mood: 'sun', note: '夕陽很好看' });
    expect(saved).toEqual({
      id: '2026-12-10', date: '2026-12-10', mood: 'sun', note: '夕陽很好看',
      createdAt: 1_000, updatedAt: 1_000,
    });
    expect(await repo.get('2026-12-10')).toEqual(saved);
  });

  it('同一天再記一次會覆蓋，但保留 createdAt', async () => {
    await repo.upsert({ date: '2026-12-10', mood: 'rain' });
    clock = 5_000;
    const updated = await repo.upsert({ date: '2026-12-10', mood: 'sun' });

    expect(updated.mood).toBe('sun');
    expect(updated.createdAt).toBe(1_000);
    expect(updated.updatedAt).toBe(5_000);
    expect(await repo.getAll()).toHaveLength(1);
  });

  it('留言會去掉前後空白，空白留言不存', async () => {
    const a = await repo.upsert({ date: '2026-12-01', mood: 'sun', note: '  你好  ' });
    const b = await repo.upsert({ date: '2026-12-02', mood: 'sun', note: '   ' });
    expect(a.note).toBe('你好');
    expect(b).not.toHaveProperty('note');
  });

  it('覆蓋時沒給留言，舊留言會被清掉', async () => {
    await repo.upsert({ date: '2026-12-10', mood: 'rain', note: '原本的話' });
    const updated = await repo.upsert({ date: '2026-12-10', mood: 'cloud' });
    expect(updated).not.toHaveProperty('note');
  });

  it('擋掉不正確的日期', async () => {
    await expect(repo.upsert({ date: '2026-2-30', mood: 'sun' })).rejects.toThrow('日期格式');
    await expect(repo.upsert({ date: '2026-02-30', mood: 'sun' })).rejects.toThrow('日期格式');
  });

  it('擋掉未知的心情', async () => {
    await expect(repo.upsert({ date: '2026-12-10', mood: 'snow' as MoodType })).rejects.toThrow('未知的心情');
  });

  it(`留言超過 ${NOTE_MAX_LENGTH} 字會被擋下`, async () => {
    const long = '字'.repeat(NOTE_MAX_LENGTH + 1);
    await expect(repo.upsert({ date: '2026-12-10', mood: 'sun', note: long })).rejects.toThrow('最多');
    const ok = '字'.repeat(NOTE_MAX_LENGTH);
    await expect(repo.upsert({ date: '2026-12-10', mood: 'sun', note: ok })).resolves.toBeTruthy();
  });
});

describe('moodRepo 查詢', () => {
  beforeEach(async () => {
    await repo.upsert({ date: '2026-11-30', mood: 'cloud' });
    await repo.upsert({ date: '2026-12-10', mood: 'sun' });
    await repo.upsert({ date: '2026-12-01', mood: 'rain' });
    await repo.upsert({ date: '2026-12-31', mood: 'storm' });
    await repo.upsert({ date: '2027-01-01', mood: 'sun' });
  });

  it('getByMonth 只拿該月份，含 1 號和月底，依日期排序', async () => {
    const dec = await repo.getByMonth('2026-12');
    expect(dec.map((e) => e.date)).toEqual(['2026-12-01', '2026-12-10', '2026-12-31']);
  });

  it('getByMonth 沒資料的月份回傳空陣列', async () => {
    expect(await repo.getByMonth('2026-06')).toEqual([]);
  });

  it('getByMonth 擋掉錯誤的月份格式', async () => {
    await expect(repo.getByMonth('2026-13')).rejects.toThrow();
  });

  it('getAll 依日期排序', async () => {
    const all = await repo.getAll();
    expect(all.map((e) => e.date)).toEqual([
      '2026-11-30', '2026-12-01', '2026-12-10', '2026-12-31', '2027-01-01',
    ]);
  });

  it('remove 刪掉指定日期', async () => {
    await repo.remove('2026-12-10');
    expect(await repo.get('2026-12-10')).toBeUndefined();
    expect(await repo.getAll()).toHaveLength(4);
  });
});
