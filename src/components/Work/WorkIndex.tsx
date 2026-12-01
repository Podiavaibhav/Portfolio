"use client";

import { useState } from "react";
import styles from "./WorkIndex.module.css";

export type WorkEntry = {
  slug: string;
  title: string;
  domain: string;
  blurb: string;
  stack: string[];
};

export function WorkIndex({ projects }: { projects: WorkEntry[] }) {
  const domains = [...new Set(projects.map((project) => project.domain))];
  const tabs = ["All", ...domains];
  const [active, setActive] = useState("All");
  const shown = active === "All" ? projects : projects.filter((project) => project.domain === active);

  return (
    <div className={styles.index}>
      <div className={styles.tabs} role="group" aria-label="Filter projects by domain">
        {tabs.map((tab) => {
          const count =
            tab === "All"
              ? projects.length
              : projects.filter((project) => project.domain === tab).length;
          return (
            <button
              key={tab}
              type="button"
              className={styles.tab}
              aria-pressed={active === tab}
              onClick={() => setActive(tab)}
            >
              <span className={styles.tabLabel}>{tab}</span>
              <span className={`mono ${styles.tabCount}`}>{String(count).padStart(2, "0")}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.grid}>
        {shown.map((project) => {
          const index = projects.findIndex((entry) => entry.slug === project.slug) + 1;
          return (
            <a key={project.slug} className={styles.card} href={`/work/${project.slug}`}>
              <div className={styles.cardTop}>
                <span className={`mono ${styles.number}`}>{String(index).padStart(2, "0")}</span>
                <span className={`mono ${styles.domain}`}>{project.domain}</span>
              </div>
              <h2 className={styles.title}>{project.title}</h2>
              {project.blurb ? <p className={styles.blurb}>{project.blurb}</p> : null}
              <ul className={styles.stack}>
                {project.stack.map((technology) => (
                  <li key={technology} className={`mono ${styles.chip}`}>
                    {technology}
                  </li>
                ))}
              </ul>
              <span className={`mono ${styles.more}`}>See details</span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
