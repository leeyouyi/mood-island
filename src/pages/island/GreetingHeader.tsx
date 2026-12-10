import { formatGreetingDate } from '../../lib/date';
import styles from './IslandPage.module.css';

export function GreetingHeader({ today = new Date() }: { today?: Date }) {
  return (
    <header className={styles.header}>
      <p className={styles.date}>{formatGreetingDate(today)}</p>
      <h1 className={styles.title}>歡迎回來，小島一直在</h1>
    </header>
  );
}
