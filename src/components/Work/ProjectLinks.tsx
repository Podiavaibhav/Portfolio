import type { Project } from "@/content/schema";
import styles from "./ProjectLinks.module.css";

export function ProjectLinks({ links }: { links: Project["links"] }) {
  const entries = [
    links.repo ? { href: links.repo, label: "Repo" } : null,
    links.live ? { href: links.live, label: "Live demo" } : null,
  ].filter((entry): entry is { href: string; label: string } => entry !== null);

  if (entries.length === 0) return null;

  return (
    <div className={styles.links}>
      {entries.map((entry) => (
        <a
          key={entry.label}
          className={`mono ${styles.link}`}
          href={entry.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {entry.label}
        </a>
      ))}
    </div>
  );
}
