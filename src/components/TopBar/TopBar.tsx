"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { SectionId, SectionRef } from "@/lib/sections";
import { ContactIcon, ExperienceIcon, SkillsIcon, WorkIcon } from "./NavIcons";
import styles from "./TopBar.module.css";

const SECTION_ICONS: Partial<Record<SectionId, typeof ExperienceIcon>> = {
  experience: ExperienceIcon,
  skills: SkillsIcon,
};

export function TopBar({
  name,
  sections,
  home,
  current,
}: {
  name: string;
  sections: SectionRef[];
  home: boolean;
  current?: "work" | "skills" | "contact";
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
            entry.isIntersecting
              ? entry.intersectionRatio * entry.boundingClientRect.height
              : 0,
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
        <nav className={styles.nav} aria-label="Main">
          <Link
            className={styles.link}
            href="/work"
            aria-label="Work"
            aria-current={current === "work" ? "page" : undefined}
          >
            <span className={styles.linkLabel}>Work</span>
            <WorkIcon className={styles.linkIcon} />
          </Link>
          {sections.map((section) => {
            const Icon = SECTION_ICONS[section.id];
            return (
              <a
                key={section.id}
                className={styles.link}
                href={home ? `#${section.id}` : `/#${section.id}`}
                aria-label={section.name}
                aria-current={active === section.id ? "true" : undefined}
              >
                <span className={styles.linkLabel}>{section.name}</span>
                {Icon ? <Icon className={styles.linkIcon} /> : null}
              </a>
            );
          })}
          <Link
            className={styles.link}
            href="/skills"
            aria-label="Skills"
            aria-current={current === "skills" ? "page" : undefined}
          >
            <span className={styles.linkLabel}>Skills</span>
            <SkillsIcon className={styles.linkIcon} />
          </Link>
          <Link
            className={styles.link}
            href="/contact"
            aria-label="Contact"
            aria-current={current === "contact" ? "page" : undefined}
          >
            <span className={styles.linkLabel}>Contact</span>
            <ContactIcon className={styles.linkIcon} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
