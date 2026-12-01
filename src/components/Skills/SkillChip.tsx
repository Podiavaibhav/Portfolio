"use client";

import Link from "next/link";
import { useHighlight, type SkillEntry } from "./HighlightProvider";
import styles from "./SkillChip.module.css";

export function SkillChip({
  name,
  slugs,
  href,
}: {
  name: string;
  slugs: string[];
  href: string | null;
}) {
  const { preview } = useHighlight();

  if (!href) {
    return <span className={styles.chip}>{name}</span>;
  }

  const entry: SkillEntry = { name, slugs };

  return (
    <Link
      href={href}
      className={`${styles.chip} ${styles.linked}`}
      onMouseEnter={() => preview(entry)}
      onMouseLeave={() => preview(null)}
      onFocus={() => preview(entry)}
      onBlur={() => preview(null)}
    >
      {name}
    </Link>
  );
}
