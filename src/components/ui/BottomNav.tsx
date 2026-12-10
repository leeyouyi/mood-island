import { NavLink } from 'react-router-dom';
import type { ReactNode } from 'react';
import styles from './BottomNav.module.css';

const Icon = ({ children }: { children: ReactNode }) => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const ITEMS = [
  {
    to: '/',
    label: '小島',
    icon: (
      <Icon>
        <path d="M3 18c3-2 6-2 9 0s6 2 9 0" />
        <path d="M12 15V7" />
        <circle cx="12" cy="6" r="3" />
      </Icon>
    ),
  },
  { to: '/record', label: '記錄', icon: <Icon><path d="M12 5v14M5 12h14" /></Icon> },
  {
    to: '/review',
    label: '回顧',
    icon: (
      <Icon>
        <rect x="4" y="5" width="16" height="15" rx="3" />
        <path d="M4 10h16M9 3v4M15 3v4" />
      </Icon>
    ),
  },
  { to: '/breathe', label: '呼吸', icon: <Icon><path d="M4 9h11a3 3 0 1 0-3-3M4 15h14a3 3 0 1 1-3 3" /></Icon> },
];

export function BottomNav() {
  return (
    <nav className={styles.nav} aria-label="主選單">
      {ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
        >
          {item.icon}
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
