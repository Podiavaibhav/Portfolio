import Link from "next/link";
import { site } from "@/content/site";
import styles from "./Footer.module.css";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        <p className={`mono ${styles.line}`}>
          {site.name} / {year} / Built with Next.js.
        </p>
        <nav className={styles.nav} aria-label="Legal">
          <Link className={`mono ${styles.link}`} href="/legal">
            Legal and disclaimer
          </Link>
        </nav>
      </div>
    </footer>
  );
}
