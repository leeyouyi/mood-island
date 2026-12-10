// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { IslandScene, describeIsland } from './IslandScene';
import { buildIsland } from './buildIsland';
import type { MoodEntry, MoodType } from '../mood/types';

const entry = (date: string, mood: MoodType): MoodEntry => ({
  id: date, date, mood, createdAt: 0, updatedAt: 0,
});

describe('IslandScene', () => {
  it('空的小島只有樹，沒有長出的東西', () => {
    render(<IslandScene items={[]} />);
    expect(screen.getByRole('img', { name: '我的小島：還空空的，只有一棵樹' })).toBeInTheDocument();
    expect(screen.queryAllByTestId('island-item')).toHaveLength(0);
  });

  it('每筆紀錄畫出一個東西，並寫進無障礙描述', () => {
    const items = buildIsland([
      entry('2026-12-01', 'sun'),
      entry('2026-12-02', 'sun'),
      entry('2026-12-03', 'rain'),
    ]);
    render(<IslandScene items={items} />);

    const drawn = screen.getAllByTestId('island-item');
    expect(drawn).toHaveLength(3);
    expect(drawn.map((g) => g.getAttribute('data-type')).sort()).toEqual(['mushroom', 'sunflower', 'sunflower']);
    expect(screen.getByRole('img', { name: '我的小島：向日葵 2、小蘑菇 1' })).toBeInTheDocument();
  });

  it('describeIsland 只列出有的種類', () => {
    const items = buildIsland([entry('2026-12-04', 'storm')]);
    expect(describeIsland(items)).toBe('我的小島：貝殼 1');
  });
});
