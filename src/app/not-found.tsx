import Link from "next/link";
import { site } from "@/content/site";
import { pageSections } from "@/lib/sections";
import { TopBar } from "@/components/TopBar/TopBar";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <>
      <TopBar
        name={site.name}
        sections={pageSections(site.visuals.length > 0)}
        home={false}
      />
      <main id="content" className={styles.main}>
        <div className={`${styles.inner} container`}>
          <p className={`mono ${styles.code}`}>404 / NOT FOUND</p>
          <h1 className={styles.title}>This page is not part of the site.</h1>
          <p className={styles.body}>
            The link may be out of date. The work, experience and contact
            details all live on the home page.
          </p>
          <Link className={styles.link} href="/">
            Back to the home page
          </Link>
        </div>
      </main>
    </>
  );
}
