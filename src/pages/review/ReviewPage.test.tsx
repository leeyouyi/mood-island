// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react';
import { MoodCalendar } from './MoodCalendar';
import { MoodSummary } from './MoodSummary';
import { DayDetailCard } from './DayDetailCard';
import type { MoodEntry, MoodType } from '../../features/mood/types';

const entry = (date: string, mood: MoodType, note?: string): MoodEntry => ({
  id: date, date, mood, ...(note ? { note } : {}), createdAt: 0, updatedAt: 0,
});

const entries = [entry('2026-12-01', 'sun', '準時下班'), entry('2026-12-02', 'rain'), entry('2026-12-08', 'sun')];

describe('MoodCalendar', () => {
  it('每天一個按鈕，標籤說出日期和天氣', () => {
    render(<MoodCalendar ym="2026-12" entries={entries} selected={null} today="2026-12-10" onSelect={vi.fn()} />);
    expect(screen.getByRole('button', { name: '12 月 1 日，晴朗' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '12 月 3 日，沒有紀錄' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '12 月 10 日，沒有紀錄，今天' })).toBeInTheDocument();
  });

  it('未來的日子不能點', () => {
    render(<MoodCalendar ym="2026-12" entries={entries} selected={null} today="2026-12-10" onSelect={vi.fn()} />);
    expect(screen.getByRole('button', { name: /12 月 11 日/ })).toBeDisabled();
  });

  it('點日期會選取，方向鍵可以移動', () => {
    const onSelect = vi.fn();
    render(<MoodCalendar ym="2026-12" entries={entries} selected="2026-12-02" today="2026-12-10" onSelect={onSelect} />);
    expect(screen.getByRole('button', { name: /12 月 2 日/ })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: /12 月 8 日/ }));
    expect(onSelect).toHaveBeenLastCalledWith('2026-12-08');
    fireEvent.keyDown(screen.getByRole('button', { name: /12 月 2 日/ }), { key: 'ArrowDown' });
    expect(onSelect).toHaveBeenLastCalledWith('2026-12-09');
  });

  it('方向鍵不會移到未來', () => {
    const onSelect = vi.fn();
    render(<MoodCalendar ym="2026-12" entries={entries} selected="2026-12-10" today="2026-12-10" onSelect={onSelect} />);
    fireEvent.keyDown(screen.getByRole('button', { name: /12 月 10 日/ }), { key: 'ArrowRight' });
    expect(onSelect).not.toHaveBeenCalled();
  });
});

describe('MoodSummary', () => {
  it('統計各種天氣', () => {
    render(<MoodSummary entries={entries} />);
    expect(screen.getByText('這個月記了 3 天')).toBeInTheDocument();
    expect(screen.getByText('晴朗 2 天')).toBeInTheDocument();
    expect(screen.getByText('打雷 0 天')).toBeInTheDocument();
  });

  it('沒有紀錄也溫和地說沒關係', () => {
    render(<MoodSummary entries={[]} />);
    expect(screen.getByText('這個月還沒有紀錄，沒關係')).toBeInTheDocument();
  });
});

describe('DayDetailCard', () => {
  it('顯示當天的天氣和留言', () => {
    render(<DayDetailCard date="2026-12-01" entry={entries[0]} />);
    expect(screen.getByRole('heading', { name: '12 月 1 日・晴朗' })).toBeInTheDocument();
    expect(screen.getByText('準時下班')).toBeInTheDocument();
  });

  it('沒留言、沒紀錄時的文案', () => {
    const { rerender } = render(<DayDetailCard date="2026-12-02" entry={entries[1]} />);
    expect(screen.getByText('這天沒有留言，只留下了天氣。')).toBeInTheDocument();
    rerender(<DayDetailCard date="2026-12-05" entry={undefined} />);
    expect(screen.getByText('這天沒有留下紀錄，休息也是很好的事。')).toBeInTheDocument();
  });
});
