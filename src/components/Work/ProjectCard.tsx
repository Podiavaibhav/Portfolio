import type { Project } from "@/content/schema";
import { HighlightTarget } from "@/components/Skills/HighlightTarget";
import { ProjectLinks } from "./ProjectLinks";
import styles from "./ProjectCard.module.css";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <HighlightTarget slug={project.slug} id={project.slug} className={styles.card}>
      {project.image ? (
        <img
          className={styles.image}
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          loading="lazy"
          decoding="async"
        />
      ) : null}
      <h3 className={styles.title}>{project.title}</h3>
      <ul className={styles.stack}>
        {project.stack.map((technology) => (
          <li key={technology} className={`mono ${styles.chip}`}>
            {technology}
          </li>
        ))}
      </ul>
      {project.blurb ? <p className={styles.blurb}>{project.blurb}</p> : null}
      <ul className={styles.bullets}>
        {project.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      <ProjectLinks links={project.links} />
    </HighlightTarget>
  );
}
