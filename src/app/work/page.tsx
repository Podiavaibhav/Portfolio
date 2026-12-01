import type { Metadata } from "next";
import { site } from "@/content/site";
import { navSections } from "@/lib/sections";
import { TopBar } from "@/components/TopBar/TopBar";
import { WorkIndex } from "@/components/Work/WorkIndex";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: `Work | ${site.name}`,
  description:
    "Projects across machine learning, computer vision, data engineering and full-stack product engineering.",
};

export default function WorkPage() {
  const projects = site.projects.map((project) => ({
    slug: project.slug,
    title: project.title,
    domain: project.domain,
    blurb: project.blurb,
    stack: project.stack,
  }));
  const domains = new Set(projects.map((project) => project.domain));

  return (
    <>
      <TopBar
        name={site.name}
        sections={navSections(site.visuals.length > 0)}
        home={false}
        current="work"
      />
      <main id="content" className={styles.main} tabIndex={-1}>
        <div className="container">
          <header className={styles.header}>
            <p className={`mono ${styles.label}`}>
              {String(projects.length).padStart(2, "0")} projects /{" "}
              {String(domains.size).padStart(2, "0")} domains
            </p>
            <h1 className={styles.title}>Work</h1>
            <p className={styles.intro}>
              Research and product work, grouped by domain. Filter to a field, or
              open any project for the full case study.
            </p>
          </header>

          <WorkIndex projects={projects} />
        </div>
      </main>
    </>
  );
}
