// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react';
import { UpdateToast } from './UpdateToast';

describe('UpdateToast', () => {
  it('沒事的時候不顯示', () => {
    const { container } = render(
      <UpdateToast needRefresh={false} offlineReady={false} onUpdate={vi.fn()} onClose={vi.fn()} />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('有新版本：可以更新，也可以等一下', () => {
    const onUpdate = vi.fn();
    const onClose = vi.fn();
    render(<UpdateToast needRefresh offlineReady={false} onUpdate={onUpdate} onClose={onClose} />);
    expect(screen.getByRole('status')).toHaveTextContent('小島有新的樣子了');
    fireEvent.click(screen.getByRole('button', { name: '更新' }));
    fireEvent.click(screen.getByRole('button', { name: '等一下' }));
    expect(onUpdate).toHaveBeenCalledOnce();
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('可以離線使用時只告知，不需要更新按鈕', () => {
    render(<UpdateToast needRefresh={false} offlineReady onUpdate={vi.fn()} onClose={vi.fn()} />);
    expect(screen.getByRole('status')).toHaveTextContent('沒有網路也能使用');
    expect(screen.queryByRole('button', { name: '更新' })).not.toBeInTheDocument();
  });
});
