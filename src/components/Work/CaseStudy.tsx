import type { Project } from "@/content/schema";
import { HighlightTarget } from "@/components/Skills/HighlightTarget";
import { ProjectLinks } from "./ProjectLinks";
import { QaDemo } from "./QaDemo";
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
        <ProjectLinks links={project.links} />
      </div>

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

      {[project.image, ...(project.images ?? [])]
        .filter((image): image is NonNullable<typeof image> => Boolean(image))
        .map((image) => (
          <figure key={image.src} className={styles.figure}>
            <img
              className={styles.image}
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
            />
            <figcaption className={`mono ${styles.figcaption}`}>
              {image.caption}{" "}
              <a
                className={styles.fullSize}
                href={image.src}
                target="_blank"
                rel="noopener noreferrer"
              >
                full size
              </a>
            </figcaption>
          </figure>
        ))}

      {project.slug === "annotation-qa" ? (
        <QaDemo mapResults={project.mapResults} />
      ) : null}
      {project.slug === "ecommerce-warehouse" ? (
        <QueryPlanDemo rows={project.benchmark ?? []} />
      ) : null}
    </HighlightTarget>
  );
}
