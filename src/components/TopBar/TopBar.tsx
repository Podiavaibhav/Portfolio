"use client";

import { useEffect, useState } from "react";
import type { SectionRef } from "@/lib/sections";
import styles from "./TopBar.module.css";

export function TopBar({
  name,
  sections,
  home,
}: {
  name: string;
  sections: SectionRef[];
  home: boolean;
}) {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const active = home ? activeSection : null;

  useEffect(() => {
    if (!home) return;

    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);
    if (elements.length === 0) return;

    const areas = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          areas.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio * entry.boundingClientRect.height : 0,
          );
        }
        let best: string | null = null;
        let bestArea = 0;
        for (const [id, area] of areas) {
          if (area > bestArea) {
            bestArea = area;
            best = id;
          }
        }
        setActiveSection(bestArea > 0 ? best : null);
      },
      { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] },
    );

    for (const element of elements) observer.observe(element);
    return () => observer.disconnect();
  }, [home, sections]);

  return (
    <header className={styles.header}>
      <div className={`${styles.inner} container`}>
        <a className={styles.brand} href={home ? "#top" : "/"}>
          {name}
        </a>
        <div className={styles.navWrap}>
          <nav className={styles.nav} aria-label="Sections">
            {sections.map((section) => (
              <a
                key={section.id}
                className={styles.link}
                href={home ? `#${section.id}` : `/#${section.id}`}
                aria-current={active === section.id ? "true" : undefined}
              >
                {section.name}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
