import type { Metadata } from "next";
import { site } from "@/content/site";
import { navSections } from "@/lib/sections";
import { linkedSkills, skillEntries } from "@/lib/skills";
import { TopBar } from "@/components/TopBar/TopBar";
import { HighlightProvider } from "@/components/Skills/HighlightProvider";
import { SkillsGrid } from "@/components/Skills/SkillsGrid";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: `Skills | ${site.name}`,
  description:
    "Tools and techniques across languages, applied AI, evaluation, computer vision, data engineering, back end and front end work.",
};

export default function SkillsPage() {
  return (
    <>
      <TopBar
        name={site.name}
        sections={navSections(site.visuals.length > 0)}
        home={false}
        current="skills"
      />
      <main id="content" className={styles.main} tabIndex={-1}>
        <div className="container">
          <header className={styles.header}>
            <p className={`mono ${styles.label}`}>
              {String(skillEntries.length).padStart(2, "0")} skills /{" "}
              {String(site.skills.length).padStart(2, "0")} groups /{" "}
              {String(linkedSkills.length).padStart(2, "0")} linked to work
            </p>
            <h1 className={styles.title}>Skills</h1>
            <p className={styles.intro}>
              Click a skill to see the case studies that were built with it. Skills
              without a link are coursework or tooling that does not have a published
              case study yet.
            </p>
          </header>

          <HighlightProvider>
            <SkillsGrid headingLevel={2} />
          </HighlightProvider>
        </div>
      </main>
    </>
  );
}
