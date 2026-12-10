const pad = (n: number) => String(n).padStart(2, '0');

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const MONTH_RE = /^(\d{4})-(\d{2})$/;

/** 以「本地時間」取得 'YYYY-MM-DD'，避免 toISOString() 在台灣早上 8 點前變成前一天 */
export function toLocalDateKey(d: Date = new Date()): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function isValidDateKey(key: string): boolean {
  const m = DATE_RE.exec(key);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(y, mo - 1, d);
  return date.getFullYear() === y && date.getMonth() === mo - 1 && date.getDate() === d;
}

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六'];

/** → '12 月 10 日・星期四' */
export function formatGreetingDate(d: Date): string {
  return `${d.getMonth() + 1} 月 ${d.getDate()} 日・星期${WEEKDAYS[d.getDay()]}`;
}

/** '2026-12' →['2026-12-01', '2026-12-31']（含頭含尾） */
export function monthRange(ym: string): [string, string] {
  const m = MONTH_RE.exec(ym);
  if (!m) throw new Error(`月份格式應為 YYYY-MM：${ym}`);
  const y = Number(m[1]);
  const mo = Number(m[2]);
  if (mo < 1 || mo > 12) throw new Error(`月份不正確：${ym}`);
  const last = new Date(y, mo, 0).getDate();
  return [`${ym}-01`, `${ym}-${pad(last)}`];
}
