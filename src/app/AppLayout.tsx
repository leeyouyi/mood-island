import { Outlet } from 'react-router-dom';
import { BottomNav } from '../components/ui/BottomNav';
import { PwaPrompt } from '../features/pwa/PwaPrompt';
import styles from './AppLayout.module.css';

export function AppLayout() {
  return (
    <div className={styles.shell}>
      <main className={styles.main}>
        <Outlet />
      </main>
      <BottomNav />
      <PwaPrompt />
    </div>
  );
}
