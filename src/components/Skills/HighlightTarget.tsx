"use client";

import type { ReactNode } from "react";
import { useHighlight } from "./HighlightProvider";
import styles from "./HighlightTarget.module.css";

export function HighlightTarget({
  slug,
  id,
  className,
  children,
}: {
  slug: string;
  id: string;
  className?: string;
  children: ReactNode;
}) {
  const { activeSlugs } = useHighlight();
  const state =
    activeSlugs === null ? "idle" : activeSlugs.has(slug) ? "on" : "off";

  return (
    <article
      id={id}
      data-state={state}
      className={`${styles.target}${className ? ` ${className}` : ""}`}
    >
      {children}
    </article>
  );
}
