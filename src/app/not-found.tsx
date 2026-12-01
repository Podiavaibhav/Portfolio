import Link from "next/link";
import { site } from "@/content/site";
import { navSections } from "@/lib/sections";
import { TopBar } from "@/components/TopBar/TopBar";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <>
      <TopBar
        name={site.name}
        sections={navSections(site.visuals.length > 0)}
        home={false}
      />
      <main id="content" className={styles.main} tabIndex={-1}>
        <div className={`${styles.inner} container`}>
          <p className={`mono ${styles.code}`}>404 / page not found</p>
          <h1 className={styles.title}>This page does not exist.</h1>
          <p className={styles.body}>
            The address may be mistyped, or the page may have moved. Everything on
            the site is one of the four places below.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/">
              Back to home
            </Link>
            <Link className={styles.secondary} href="/work">
              Work
            </Link>
            <Link className={styles.secondary} href="/skills">
              Skills
            </Link>
            <Link className={styles.secondary} href="/contact">
              Contact
            </Link>
          </div>
          <p className={`mono ${styles.hint}`}>
            Project case studies live at /work/&lt;slug&gt;.
          </p>
        </div>
      </main>
    </>
  );
}
