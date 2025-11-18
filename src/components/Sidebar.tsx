"use client";

import Link from "next/link";
import styles from "./Layout.module.css";

export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>EU Product Finder</div>

      <div>
        <div className={styles.navSectionTitle}>Overview</div>
        <ul className={styles.navList}>
          <li className={styles.navItem}>
            <Link href="/dashboard" className={styles.navLink}>
              Dashboard
            </Link>
          </li>
          <li className={styles.navItem}>
            <Link href="/products" className={styles.navLink}>
              Products
              <li>
  <a href="/my/products">My Products</a>
</li>

            </Link>
          </li>
        </ul>
      </div>

      <div>
        <div className={styles.navSectionTitle}>Account</div>
        <ul className={styles.navList}>
          <li className={styles.navItem}>
            <Link href="/auth/login" className={styles.navLink}>
              Login
            </Link>
          </li>
          <li className={styles.navItem}>
            <Link href="/auth/register" className={styles.navLink}>
              Register
            </Link>
          </li>
        </ul>
      </div>
    </aside>
  );
}
