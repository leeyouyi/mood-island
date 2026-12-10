import { formatGreetingDate, isValidDateKey, monthRange, toLocalDateKey } from './date';

describe('formatGreetingDate', () => {
  it('顯示月、日和星期', () => {
    expect(formatGreetingDate(new Date(2026, 11, 10))).toBe('12 月 10 日・星期四');
    expect(formatGreetingDate(new Date(2026, 11, 13))).toBe('12 月 13 日・星期日');
  });
});

describe('date utils', () => {
  it('toLocalDateKey 用本地時間，不受 UTC 影響', () => {
    expect(toLocalDateKey(new Date(2026, 11, 10, 0, 30))).toBe('2026-12-10');
    expect(toLocalDateKey(new Date(2026, 0, 5))).toBe('2026-01-05');
  });

  it('isValidDateKey 檢查格式和真實日期', () => {
    expect(isValidDateKey('2026-12-10')).toBe(true);
    expect(isValidDateKey('2028-02-29')).toBe(true);
    expect(isValidDateKey('2026-02-29')).toBe(false);
    expect(isValidDateKey('2026-12-1')).toBe(false);
    expect(isValidDateKey('abc')).toBe(false);
  });

  it('monthRange 算出每月第一天和最後一天', () => {
    expect(monthRange('2026-12')).toEqual(['2026-12-01', '2026-12-31']);
    expect(monthRange('2026-02')).toEqual(['2026-02-01', '2026-02-28']);
    expect(monthRange('2028-02')).toEqual(['2028-02-01', '2028-02-29']);
    expect(() => monthRange('2026-00')).toThrow();
  });
});
