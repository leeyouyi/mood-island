import styles from './UpdateToast.module.css';

interface Props {
  needRefresh: boolean;
  offlineReady: boolean;
  onUpdate: () => void;
  onClose: () => void;
}

/** 純展示：不碰 service worker，測試直接餵 props */
export function UpdateToast({ needRefresh, offlineReady, onUpdate, onClose }: Props) {
  if (!needRefresh && !offlineReady) return null;
  return (
    <div role="status" className={styles.toast}>
      <p className={styles.text}>
        {needRefresh ? '小島有新的樣子了，要更新嗎？' : '小島已經準備好，沒有網路也能使用。'}
      </p>
      <div className={styles.actions}>
        {needRefresh && (
          <button type="button" className={styles.primary} onClick={onUpdate}>
            更新
          </button>
        )}
        <button type="button" className={styles.secondary} onClick={onClose}>
          {needRefresh ? '等一下' : '好'}
        </button>
      </div>
    </div>
  );
}
