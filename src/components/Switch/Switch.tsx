"use client";

import styles from "./Switch.module.css";

export function Switch({
  checked,
  onChange,
  offLabel,
  onLabel,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  offLabel: string;
  onLabel: string;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={styles.switch}
      onClick={() => onChange(!checked)}
    >
      <span className={`mono ${styles.label}`}>{offLabel}</span>
      <span className={styles.track} aria-hidden="true">
        <span className={styles.knob} data-on={checked} />
      </span>
      <span className={`mono ${styles.label}`}>{onLabel}</span>
    </button>
  );
}
