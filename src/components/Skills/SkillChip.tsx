"use client";

import { useHighlight, type SkillEntry } from "./HighlightProvider";
import styles from "./SkillChip.module.css";

export function SkillChip({
  name,
  slugs,
  linked,
}: {
  name: string;
  slugs: string[];
  linked: boolean;
}) {
  const { pinnedName, preview, togglePin, clear } = useHighlight();

  if (!linked) {
    return <span className={`mono ${styles.chip}`}>{name}</span>;
  }

  const entry: SkillEntry = { name, slugs };

  return (
    <button
      type="button"
      className={`mono ${styles.chip} ${styles.linked}`}
      aria-pressed={pinnedName === name}
      onMouseEnter={() => preview(entry)}
      onMouseLeave={() => preview(null)}
      onFocus={() => preview(entry)}
      onBlur={() => preview(null)}
      onClick={() => togglePin(entry)}
      onKeyDown={(event) => {
        if (event.key === "Escape") clear();
      }}
    >
      {name}
    </button>
  );
}
