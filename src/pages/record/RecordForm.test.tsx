// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { RecordForm } from './RecordForm';

describe('RecordForm', () => {
  it('還沒選天氣時不能送出', () => {
    render(<RecordForm onSave={vi.fn()} />);
    expect(screen.getByRole('button', { name: '放進小島' })).toBeDisabled();
  });

  it('選了天氣會預告小島長出什麼', () => {
    render(<RecordForm onSave={vi.fn()} />);
    fireEvent.click(screen.getByRole('radio', { name: /下雨/ }));
    expect(screen.getByRole('radio', { name: /下雨/ })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByText('下雨的日子，雨停後小島會長出一朵小蘑菇。')).toBeInTheDocument();
  });

  it('送出時把天氣和留言交給 onSave', async () => {
    const onSave = vi.fn().mockResolvedValue(undefined);
    render(<RecordForm onSave={onSave} />);
    fireEvent.click(screen.getByRole('radio', { name: /晴朗/ }));
    fireEvent.change(screen.getByLabelText(/想留一句話嗎/), { target: { value: '湯很好喝' } });
    fireEvent.click(screen.getByRole('button', { name: '放進小島' }));
    await waitFor(() => expect(onSave).toHaveBeenCalledWith({ mood: 'sun', note: '湯很好喝' }));
  });

  it('今天記過了：帶入原本的內容，按鈕改成更新', () => {
    render(<RecordForm initial={{ mood: 'storm', note: '塞車' }} onSave={vi.fn()} />);
    expect(screen.getByRole('radio', { name: /打雷/ })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByLabelText(/想留一句話嗎/)).toHaveValue('塞車');
    expect(screen.getByRole('button', { name: '更新今天的天氣' })).toBeEnabled();
  });

  it('方向鍵可以切換天氣（鍵盤操作）', () => {
    render(<RecordForm initial={{ mood: 'sun' }} onSave={vi.fn()} />);
    fireEvent.keyDown(screen.getByRole('radiogroup'), { key: 'ArrowRight' });
    expect(screen.getByRole('radio', { name: /多雲/ })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('radio', { name: /多雲/ })).toHaveFocus();
    fireEvent.keyDown(screen.getByRole('radiogroup'), { key: 'ArrowLeft' });
    fireEvent.keyDown(screen.getByRole('radiogroup'), { key: 'ArrowLeft' });
    expect(screen.getByRole('radio', { name: /打雷/ })).toHaveAttribute('aria-checked', 'true');
  });

  it('存檔失敗時用溫和的語氣提示，可以再試一次', async () => {
    const onSave = vi.fn().mockRejectedValue(new Error('磁碟已滿'));
    render(<RecordForm initial={{ mood: 'cloud' }} onSave={onSave} />);
    fireEvent.click(screen.getByRole('button', { name: '更新今天的天氣' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('再試一次就好');
    expect(screen.getByRole('button', { name: '更新今天的天氣' })).toBeEnabled();
  });

  it('留言字數提示', () => {
    render(<RecordForm onSave={vi.fn()} />);
    fireEvent.change(screen.getByLabelText(/想留一句話嗎/), { target: { value: '你好' } });
    expect(screen.getByText('還可以寫 198 字')).toBeInTheDocument();
  });
});
