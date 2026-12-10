import type { MoodEntry } from '../mood/types';
import { createRandom } from '../../lib/seededRandom';
import { GROWTH_RULES, ZONES, type IslandItemType } from './rules';

export interface IslandItem {
  id: string; // 跟著 entry.id（日期）
  type: IslandItemType;
  x: number; // 0~1
  y: number; // 0~1
  scale: number; // 0.85~1.15，讓同種東西看起來不會一模一樣
}

const round = (n: number) => Math.round(n * 1000) / 1000;

/**
 * 從心情紀錄推算小島上的東西。純函式：
 * - 同樣的紀錄永遠得到同樣的小島（位置用日期當 seed）
 * - 依日期排序，舊的先畫、新的疊在上面
 * - y 小的先畫，遠的在後面、近的在前面
 */
export function buildIsland(entries: readonly MoodEntry[]): IslandItem[] {
  return [...entries]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((e) => {
      const type = GROWTH_RULES[e.mood];
      const zone = ZONES[type];
      const rand = createRandom(`${e.date}:${type}`);
      return {
        id: e.id,
        type,
        x: round(zone.xMin + rand() * (zone.xMax - zone.xMin)),
        y: round(zone.yMin + rand() * (zone.yMax - zone.yMin)),
        scale: round(0.85 + rand() * 0.3),
      };
    })
    .sort((a, b) => a.y - b.y);
}

export function countByType(items: readonly IslandItem[]): Record<IslandItemType, number> {
  const out: Record<IslandItemType, number> = { sunflower: 0, grass: 0, mushroom: 0, shell: 0 };
  for (const it of items) out[it.type]++;
  return out;
}
