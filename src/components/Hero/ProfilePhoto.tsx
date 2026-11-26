"use client";

import { useEffect, useState } from "react";
import styles from "./ProfilePhoto.module.css";

export function ProfilePhoto({ src, alt }: { src: string; alt: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={styles.thumb}
        onClick={() => setOpen(true)}
        aria-label="Show the full photo"
      >
        <img src={src} alt={alt} width={184} height={184} decoding="async" />
      </button>

      {open ? (
        <div className={styles.backdrop} onClick={() => setOpen(false)}>
          <div
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            onClick={(event) => event.stopPropagation()}
          >
            <img src={src} alt={alt} width={460} height={460} />
            <button
              type="button"
              className={`mono ${styles.close}`}
              onClick={() => setOpen(false)}
              autoFocus
            >
              Close
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
