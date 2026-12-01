"use client";

import { useEffect } from "react";
import Link from "next/link";
import { site } from "@/content/site";
import { navSections } from "@/lib/sections";
import { TopBar } from "@/components/TopBar/TopBar";
import styles from "./not-found.module.css";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <TopBar
        name={site.name}
        sections={navSections(site.visuals.length > 0)}
        home={false}
      />
      <main id="content" className={styles.main} tabIndex={-1}>
        <div className={`${styles.inner} container`}>
          <p className={`mono ${styles.code}`}>500 / unexpected error</p>
          <h1 className={styles.title}>Something broke on this page.</h1>
          <p className={styles.body}>
            The page hit an unexpected error while rendering. You can try loading it
            again, or continue from the home page.
          </p>
          <div className={styles.actions}>
            <button type="button" className={styles.primary} onClick={reset}>
              Try again
            </button>
            <Link className={styles.secondary} href="/">
              Home
            </Link>
            <Link className={styles.secondary} href="/work">
              Work
            </Link>
            <Link className={styles.secondary} href="/contact">
              Contact
            </Link>
          </div>
          {error.digest ? (
            <p className={`mono ${styles.hint}`}>Reference: {error.digest}</p>
          ) : null}
        </div>
      </main>
    </>
  );
}
