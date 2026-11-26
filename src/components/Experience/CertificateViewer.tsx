"use client";

import { useEffect, useState } from "react";
import styles from "./Experience.module.css";

type Props = {
  src: string;
  alt: string;
};

export function CertificateViewer({ src, alt }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={`mono ${styles.certificateButton}`}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
      >
        View certificate
      </button>
      {open ? (
        <div
          className={styles.certificateOverlay}
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
        >
          <div
            className={styles.certificateDialog}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.certificateBar}>
              <span className="mono">{alt}</span>
              <button
                type="button"
                className={`mono ${styles.certificateClose}`}
                onClick={() => setOpen(false)}
              >
                Close
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} />
          </div>
        </div>
      ) : null}
    </>
  );
}
