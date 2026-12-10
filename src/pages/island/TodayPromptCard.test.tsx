// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { TodayPromptCard } from './TodayPromptCard';
import type { MoodEntry } from '../../features/mood/types';

const renderCard = (entry: MoodEntry | null | undefined) =>
  render(
    <MemoryRouter>
      <TodayPromptCard entry={entry} />
    </MemoryRouter>,
  );

describe('TodayPromptCard', () => {
  it('讀取中不顯示按鈕', () => {
    renderCard(undefined);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('今天還沒記錄：邀請記錄，連到 /record', () => {
    renderCard(null);
    expect(screen.getByRole('heading', { name: '今天心裡的天氣如何？' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '記錄今天' })).toHaveAttribute('href', '/record');
  });

  it('今天記過了：顯示天氣和留言，可以修改', () => {
    renderCard({
      id: '2026-12-10', date: '2026-12-10', mood: 'rain', note: '有點累',
      createdAt: 0, updatedAt: 0,
    });
    expect(screen.getByRole('heading', { name: '今天是下雨的一天' })).toBeInTheDocument();
    expect(screen.getByText('有點累')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '改一下' })).toBeInTheDocument();
  });

  it('今天記過但沒留言：改顯示小島會長出什麼', () => {
    renderCard({ id: '2026-12-10', date: '2026-12-10', mood: 'sun', createdAt: 0, updatedAt: 0 });
    expect(screen.getByText('晴朗的日子，小島會開出一朵向日葵。')).toBeInTheDocument();
  });
});
