"use client";

import styles from "./Layout.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.headerTitle}>Dashboard</div>
      <div className={styles.headerRight}>
        <span className={styles.badge}>
          <span className={styles.badgeDot} />
          Live EU data
        </span>
        <span>account@demo.eu</span>
      </div>
    </header>
  );
}
