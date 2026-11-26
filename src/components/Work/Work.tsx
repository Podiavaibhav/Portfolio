import { site } from "@/content/site";
import { labelForSection } from "@/lib/sections";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import { CaseStudy } from "./CaseStudy";
import { ProjectCard } from "./ProjectCard";
import styles from "./Work.module.css";

export function Work() {
  const hasVisuals = site.visuals.length > 0;
  const featured = site.projects.filter((project) => project.featured);
  const more = site.projects.filter((project) => !project.featured);

  return (
    <section id="work" className={styles.section} aria-labelledby="work-title">
      <Reveal>
        <div className="container">
          <SectionHeading
            id="work-title"
            label={labelForSection("work", hasVisuals)}
            title="Work"
          />

          <div className={styles.featured}>
            {featured.map((project) => (
              <CaseStudy key={project.slug} project={project} />
            ))}
          </div>

          {more.length > 0 ? (
            <div className={styles.more}>
              <p className={`mono ${styles.moreLabel}`}>More projects</p>
              <div className={styles.grid}>
                {more.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </Reveal>
    </section>
  );
}
