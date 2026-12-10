import { MOOD_TYPES, type MoodEntry, type MoodType } from '../mood/types';
import { monthRange, toLocalDateKey } from '../../lib/date';

const pad = (n: number) => String(n).padStart(2, '0');

/** Date → 'YYYY-MM'（本地時間） */
export function toMonthKey(d: Date = new Date()): string {
  return toLocalDateKey(d).slice(0, 7);
}

/** '2026-12' 往前或往後推 n 個月 */
export function shiftMonth(ym: string, delta: number): string {
  const [from] = monthRange(ym); // 順便檢查格式
  const [y, m] = from.split('-').map(Number) as [number, number];
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
}

/** '2026-12' → '2026 年 12 月' */
export function formatMonthTitle(ym: string): string {
  const [y, m] = ym.split('-').map(Number);
  return `${y} 年 ${m} 月`;
}

/** 'YYYY-MM-DD' → '12 月 3 日' */
export function formatDayLabel(date: string): string {
  const [, m, d] = date.split('-').map(Number);
  return `${m} 月 ${d} 日`;
}

/**
 * 月曆格子：星期日開頭，前面補 null 對齊星期，後面補 null 湊滿整週。
 * 回傳長度一定是 7 的倍數。
 */
export function buildMonthGrid(ym: string): (string | null)[] {
  const [first, last] = monthRange(ym);
  const [y, m] = first.split('-').map(Number) as [number, number];
  const lead = new Date(y, m - 1, 1).getDay();
  const days = Number(last.slice(8));
  const cells: (string | null)[] = Array.from({ length: lead }, () => null);
  for (let d = 1; d <= days; d++) cells.push(`${ym}-${pad(d)}`);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

/** 各種天氣各有幾天；四種都有 key，沒有就是 0 */
export function countMoods(entries: readonly MoodEntry[]): Record<MoodType, number> {
  const counts = Object.fromEntries(MOOD_TYPES.map((m) => [m, 0])) as Record<MoodType, number>;
  for (const e of entries) counts[e.mood] += 1;
  return counts;
}
