import { useId, useState, type CSSProperties, type FormEvent, type KeyboardEvent } from 'react';
import { MOOD_META, MOOD_TYPES, type MoodEntry, type MoodType } from '../../features/mood/types';
import { MoodIcon } from '../../features/mood/MoodIcon';
import { NOTE_MAX_LENGTH } from '../../db/moodRepo';
import styles from './RecordPage.module.css';

export interface RecordFormValue {
  mood: MoodType;
  note: string;
}

interface Props {
  /** 今天已經記過就帶入，讓使用者「改一下」 */
  initial?: Pick<MoodEntry, 'mood' | 'note'> | null;
  onSave: (value: RecordFormValue) => Promise<void>;
}

/** 純表單：不碰資料庫和路由，測試時直接餵 onSave */
export function RecordForm({ initial, onSave }: Props) {
  const [mood, setMood] = useState<MoodType | null>(initial?.mood ?? null);
  const [note, setNote] = useState(initial?.note ?? '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const noteId = useId();
  const counterId = useId();
  const legendId = useId();

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!mood || saving) return;
    setSaving(true);
    setError(null);
    try {
      await onSave({ mood, note });
    } catch (err) {
      // 錯誤訊息用安慰的語氣，不責怪使用者
      setError(err instanceof Error ? `沒有存成功，再試一次就好：${err.message}` : '沒有存成功，再試一次就好。');
      setSaving(false);
    }
  };

  // radiogroup 的方向鍵切換（WAI-ARIA 建議做法）
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const idx = mood ? MOOD_TYPES.indexOf(mood) : -1;
    const next = MOOD_TYPES[(idx + step + MOOD_TYPES.length) % MOOD_TYPES.length];
    if (!next) return;
    setMood(next);
    const el = e.currentTarget.querySelector<HTMLElement>(`[data-mood="${next}"]`);
    el?.focus();
  };

  const remaining = NOTE_MAX_LENGTH - note.trim().length;

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <div className={styles.group}>
        <h2 id={legendId} className={styles.label}>選一個最接近的天氣</h2>
        <div role="radiogroup" aria-labelledby={legendId} className={styles.moods} onKeyDown={onKeyDown}>
          {MOOD_TYPES.map((m, i) => {
            const meta = MOOD_META[m];
            const checked = mood === m;
            // 沒選時讓第一個可以 Tab 進來，選了就只有被選的那個
            const tabbable = checked || (mood === null && i === 0);
            return (
              <button
                key={m}
                type="button"
                role="radio"
                aria-checked={checked}
                tabIndex={tabbable ? 0 : -1}
                data-mood={m}
                className={checked ? `${styles.mood} ${styles.moodChecked}` : styles.mood}
                style={{ '--mood-color': meta.color } as CSSProperties}
                onClick={() => setMood(m)}
              >
                <span className={styles.moodIcon}>
                  <MoodIcon mood={m} />
                </span>
                <span className={styles.moodLabel}>{meta.label}</span>
                <span className={styles.moodSub}>{meta.sub}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.group}>
        <label htmlFor={noteId} className={styles.label}>
          想留一句話嗎？<span className={styles.optional}>（不寫也可以）</span>
        </label>
        <textarea
          id={noteId}
          className={styles.note}
          value={note}
          rows={3}
          maxLength={NOTE_MAX_LENGTH}
          placeholder="例如：午餐的湯很好喝"
          aria-describedby={counterId}
          onChange={(e) => setNote(e.target.value)}
        />
        <p id={counterId} className={styles.counter}>還可以寫 {remaining} 字</p>
      </div>

      <p className={styles.preview} aria-live="polite">
        {mood ? MOOD_META[mood].grow : '每一種天氣，都會讓小島長出不一樣的東西。'}
      </p>

      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}

      <button type="submit" className={styles.submit} disabled={!mood || saving}>
        {saving ? '放進去中…' : initial ? '更新今天的天氣' : '放進小島'}
      </button>
    </form>
  );
}
