import { buildMonthGrid, countMoods, formatDayLabel, formatMonthTitle, shiftMonth, toMonthKey } from './calendar';
import type { MoodEntry, MoodType } from '../mood/types';

const entry = (date: string, mood: MoodType): MoodEntry => ({ id: date, date, mood, createdAt: 0, updatedAt: 0 });

describe('calendar', () => {
  it('toMonthKey 用本地時間', () => {
    expect(toMonthKey(new Date(2026, 11, 1, 0, 30))).toBe('2026-12');
  });

  it('shiftMonth 可以跨年', () => {
    expect(shiftMonth('2026-12', 1)).toBe('2027-01');
    expect(shiftMonth('2026-01', -1)).toBe('2025-12');
    expect(shiftMonth('2026-05', 0)).toBe('2026-05');
    expect(() => shiftMonth('2026-13', 1)).toThrow();
  });

  it('格式化標題與日期', () => {
    expect(formatMonthTitle('2026-12')).toBe('2026 年 12 月');
    expect(formatDayLabel('2026-12-03')).toBe('12 月 3 日');
  });

  it('buildMonthGrid：2026 年 12 月 1 日是星期二，前面補 2 格', () => {
    const grid = buildMonthGrid('2026-12');
    expect(grid.slice(0, 3)).toEqual([null, null, '2026-12-01']);
    expect(grid.filter(Boolean)).toHaveLength(31);
    expect(grid.length % 7).toBe(0);
    expect(grid).toHaveLength(35);
  });

  it('buildMonthGrid：2026 年 2 月剛好 4 週', () => {
    const grid = buildMonthGrid('2026-02'); // 2/1 是星期日
    expect(grid[0]).toBe('2026-02-01');
    expect(grid).toHaveLength(28);
  });

  it('countMoods 四種都有 key', () => {
    expect(countMoods([entry('2026-12-01', 'sun'), entry('2026-12-02', 'sun'), entry('2026-12-03', 'rain')])).toEqual({
      sun: 2, cloud: 0, rain: 1, storm: 0,
    });
  });
});
