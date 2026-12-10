export type MoodType = 'sun' | 'cloud' | 'rain' | 'storm';

export const MOOD_TYPES: readonly MoodType[] = ['sun', 'cloud', 'rain', 'storm'];

/** 一天一筆紀錄，id 等於本地日期 'YYYY-MM-DD' */
export interface MoodEntry {
  id: string;
  date: string;
  mood: MoodType;
  note?: string;
  createdAt: number;
  updatedAt: number;
}

export interface MoodMeta {
  label: string;
  sub: string;
  color: string;
  grow: string;
}

export const MOOD_META: Record<MoodType, MoodMeta> = {
  sun: { label: '晴朗', sub: '輕鬆、開心', color: '#E0A92E', grow: '晴朗的日子，小島會開出一朵向日葵。' },
  cloud: { label: '多雲', sub: '普通、有點累', color: '#9AA8B2', grow: '多雲的日子，小島會多一片柔軟的草地。' },
  rain: { label: '下雨', sub: '難過、失落', color: '#3F6FA0', grow: '下雨的日子，雨停後小島會長出一朵小蘑菇。' },
  storm: { label: '打雷', sub: '生氣、煩躁', color: '#5B4C86', grow: '打雷之後，海邊會出現一顆發亮的貝殼。' },
};
