import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { navSections } from "@/lib/sections";
import {
  experienceForSkill,
  linkedSkills,
  projectsForSkill,
  skillBySlug,
} from "@/lib/skills";
import { TopBar } from "@/components/TopBar/TopBar";
import styles from "./page.module.css";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return linkedSkills.map((skill) => ({ slug: skill.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const skill = skillBySlug(slug);
  if (!skill) return {};
  return {
    title: `${skill.name} | Skills | ${site.name}`,
    description: `${skill.name} in ${skill.group}: the projects and experience it was used in.`,
  };
}

export default async function SkillPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const skill = skillBySlug(slug);
  if (!skill) notFound();

  const projects = projectsForSkill(skill);
  const experience = experienceForSkill(skill);
  const position = linkedSkills.findIndex((entry) => entry.slug === skill.slug) + 1;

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
          <div className={styles.crumbs}>
            <Link className={`mono ${styles.back}`} href="/skills">
              All skills
            </Link>
            <span className={`mono ${styles.count}`}>
              {String(position).padStart(2, "0")} /{" "}
              {String(linkedSkills.length).padStart(2, "0")}
            </span>
          </div>

          <header className={styles.header}>
            <p className={`mono ${styles.label}`}>{skill.group} / skill</p>
            <h1 className={styles.title}>{skill.name}</h1>
            <p className={styles.intro}>
              {projects.length > 0
                ? `Used in ${projects.length === 1 ? "one project" : `${projects.length} projects`}${experience.length > 0 ? " and an internship" : ""} below.`
                : "Applied in the internship below."}
            </p>
          </header>

          {projects.length > 0 ? (
            <section className={styles.section} aria-labelledby="skill-projects">
              <h2 id="skill-projects" className={styles.sectionTitle}>
                Projects
              </h2>
              <div className={styles.grid}>
                {projects.map((project) => (
                  <Link
                    key={project.slug}
                    className={styles.card}
                    href={`/work/${project.slug}`}
                  >
                    <span className={`mono ${styles.cardDomain}`}>{project.domain}</span>
                    <h3 className={styles.cardTitle}>{project.title}</h3>
                    <p className={styles.cardBlurb}>{project.blurb}</p>
                    <ul className={styles.stack}>
                      {project.stack.map((technology) => (
                        <li key={technology} className={`mono ${styles.chip}`}>
                          {technology}
                        </li>
                      ))}
                    </ul>
                    <span className={`mono ${styles.more}`}>View case study</span>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          {experience.length > 0 ? (
            <section className={styles.section} aria-labelledby="skill-experience">
              <h2 id="skill-experience" className={styles.sectionTitle}>
                Experience
              </h2>
              <div className={styles.grid}>
                {experience.map((entry) => (
                  <Link
                    key={entry.slug}
                    className={styles.card}
                    href="/#experience"
                  >
                    <span className={`mono ${styles.cardDomain}`}>
                      {entry.ongoing ? "Ongoing" : "Internship"}
                    </span>
                    <h3 className={styles.cardTitle}>{entry.org}</h3>
                    <p className={`mono ${styles.cardRole}`}>{entry.role}</p>
                    <p className={styles.cardBlurb}>{entry.summary}</p>
                    <span className={`mono ${styles.more}`}>View experience</span>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          <p className={styles.footerNote}>
            <Link className={styles.footerLink} href="/skills">
              Back to all skills
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
