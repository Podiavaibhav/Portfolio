import Link from "next/link";
import { site } from "@/content/site";
import { labelForSection } from "@/lib/sections";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import { SkillsGrid } from "./SkillsGrid";
import styles from "./Skills.module.css";

export function Skills() {
  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-title">
      <Reveal>
        <div className="container">
          <SectionHeading
            id="skills-title"
            label={labelForSection("skills", site.visuals.length > 0)}
            title="Skills"
          />

          <SkillsGrid />

          <p className={styles.note}>
            Select a skill to see the projects it was used in.{" "}
            <Link className={styles.noteLink} href="/skills">
              All skills
            </Link>
            .
          </p>
        </div>
      </Reveal>
    </section>
  );
}
