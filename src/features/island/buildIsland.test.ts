import { buildIsland, countByType } from './buildIsland';
import { ZONES } from './rules';
import type { MoodEntry, MoodType } from '../mood/types';

const entry = (date: string, mood: MoodType): MoodEntry => ({
  id: date, date, mood, createdAt: 0, updatedAt: 0,
});

describe('buildIsland', () => {
  it('沒有紀錄時，小島是空的', () => {
    expect(buildIsland([])).toEqual([]);
  });

  it('每種心情長出對應的東西', () => {
    const items = buildIsland([
      entry('2026-12-01', 'sun'),
      entry('2026-12-02', 'cloud'),
      entry('2026-12-03', 'rain'),
      entry('2026-12-04', 'storm'),
    ]);
    const byId = Object.fromEntries(items.map((i) => [i.id, i.type]));
    expect(byId).toEqual({
      '2026-12-01': 'sunflower',
      '2026-12-02': 'grass',
      '2026-12-03': 'mushroom',
      '2026-12-04': 'shell',
    });
  });

  it('同樣的紀錄，每次算出來的位置都一樣', () => {
    const list = [entry('2026-12-08', 'rain'), entry('2026-12-10', 'sun')];
    expect(buildIsland(list)).toEqual(buildIsland(list));
  });

  it('紀錄的順序不影響結果', () => {
    const a = entry('2026-12-08', 'rain');
    const b = entry('2026-12-10', 'sun');
    expect(buildIsland([a, b])).toEqual(buildIsland([b, a]));
  });

  it('不同日期的同種東西，位置不會重疊在同一點', () => {
    const items = buildIsland([entry('2026-12-01', 'sun'), entry('2026-12-02', 'sun')]);
    expect(items[0]!.x === items[1]!.x && items[0]!.y === items[1]!.y).toBe(false);
  });

  it('位置都落在該種類的區域內，大小在 0.85~1.15', () => {
    const moods: MoodType[] = ['sun', 'cloud', 'rain', 'storm'];
    const list = Array.from({ length: 120 }, (_, i) => {
      const d = new Date(2026, 0, 1 + i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      return entry(key, moods[i % 4]!);
    });
    for (const it of buildIsland(list)) {
      const z = ZONES[it.type];
      expect(it.x).toBeGreaterThanOrEqual(z.xMin);
      expect(it.x).toBeLessThanOrEqual(z.xMax);
      expect(it.y).toBeGreaterThanOrEqual(z.yMin);
      expect(it.y).toBeLessThanOrEqual(z.yMax);
      expect(it.scale).toBeGreaterThanOrEqual(0.85);
      expect(it.scale).toBeLessThanOrEqual(1.15);
    }
  });

  it('依 y 由遠到近排序，方便 SVG 依序畫出前後層次', () => {
    const items = buildIsland([
      entry('2026-12-01', 'storm'),
      entry('2026-12-02', 'sun'),
      entry('2026-12-03', 'cloud'),
    ]);
    const ys = items.map((i) => i.y);
    expect(ys).toEqual([...ys].sort((a, b) => a - b));
  });

  it('不會改動傳進來的陣列', () => {
    const list = [entry('2026-12-10', 'sun'), entry('2026-12-01', 'rain')];
    const copy = structuredClone(list);
    buildIsland(list);
    expect(list).toEqual(copy);
  });

  it('countByType 統計每種東西的數量', () => {
    const items = buildIsland([
      entry('2026-12-01', 'sun'),
      entry('2026-12-02', 'sun'),
      entry('2026-12-03', 'rain'),
    ]);
    expect(countByType(items)).toEqual({ sunflower: 2, grass: 0, mushroom: 1, shell: 0 });
  });
});
