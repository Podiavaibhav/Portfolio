import type { Project } from "@/content/schema";
import { HighlightTarget } from "@/components/Skills/HighlightTarget";
import { ProjectMotion } from "@/components/ProjectPage/ProjectMotion";
import { ProjectLinks } from "./ProjectLinks";
import { QueryPlanDemo } from "./QueryPlanDemo";
import { StatTile } from "./StatTile";
import styles from "./CaseStudy.module.css";

export function CaseStudy({ project }: { project: Project }) {
  return (
    <HighlightTarget
      slug={project.slug}
      id={project.slug}
      className={styles.caseStudy}
    >
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>{project.title}</h3>
          <ul className={styles.stack}>
            {project.stack.map((technology) => (
              <li key={technology} className={`mono ${styles.chip}`}>
                {technology}
              </li>
            ))}
          </ul>
        </div>
        <ProjectLinks links={project.links} slug={project.slug} />
      </div>

      <div className={styles.body}>
        <div className={styles.main}>
          {project.blurb ? <p className={styles.blurb}>{project.blurb}</p> : null}

          <ul className={styles.bullets}>
            {project.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>

          {project.stats.length > 0 ? (
            <div className={styles.stats}>
              {project.stats.map((stat) => (
                <StatTile key={stat.value} stat={stat} />
              ))}
            </div>
          ) : null}
        </div>

        <figure className={styles.motion}>
          <ProjectMotion variant={project.detail.motion} />
          <figcaption className={`mono ${styles.motionCaption}`}>
            {project.detail.motionCaption}
          </figcaption>
        </figure>
      </div>

      {project.slug === "ecommerce-warehouse" ? (
        <QueryPlanDemo rows={project.benchmark ?? []} />
      ) : null}
    </HighlightTarget>
  );
}
