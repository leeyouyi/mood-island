import type { MoodType } from '../mood/types';

export type IslandItemType = 'sunflower' | 'grass' | 'mushroom' | 'shell';

export const GROWTH_RULES: Record<MoodType, IslandItemType> = {
  sun: 'sunflower',
  cloud: 'grass',
  rain: 'mushroom',
  storm: 'shell',
};

/** 每種東西可以出現的區域（0~1 的相對座標，對應 SVG 畫布） */
export interface Zone {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

export const ZONES: Record<IslandItemType, Zone> = {
  sunflower: { xMin: 0.25, xMax: 0.75, yMin: 0.58, yMax: 0.66 }, // 島上草地
  grass: { xMin: 0.22, xMax: 0.78, yMin: 0.6, yMax: 0.68 },
  mushroom: { xMin: 0.28, xMax: 0.72, yMin: 0.6, yMax: 0.67 },
  shell: { xMin: 0.18, xMax: 0.82, yMin: 0.7, yMax: 0.74 }, // 沙灘邊
};
