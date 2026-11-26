"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./CopyEmail.module.css";

type CopyState = "idle" | "copied" | "error";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<CopyState>("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const copy = async () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(email);
      setState("copied");
      timerRef.current = window.setTimeout(() => setState("idle"), 2000);
    } catch {
      setState("error");
    }
  };

  const label =
    state === "copied"
      ? "Copied"
      : state === "error"
        ? "Select the email above to copy"
        : "Copy email";

  return (
    <>
      <button type="button" className={styles.button} onClick={() => void copy()}>
        {label}
      </button>
      <span className="visuallyHidden" role="status" aria-live="polite">
        {state === "copied"
          ? "Email copied to clipboard"
          : state === "error"
            ? "Copy unavailable. Select the email above to copy."
            : ""}
      </span>
    </>
  );
}
