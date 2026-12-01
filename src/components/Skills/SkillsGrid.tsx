import { site } from "@/content/site";
import { relatedSlugs } from "@/lib/highlight";
import { skillPath } from "@/lib/skills";
import { SkillChip } from "./SkillChip";
import styles from "./Skills.module.css";

export function SkillsGrid({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const allSkills = site.skills.flatMap((group) => group.items);
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <div className={styles.groups}>
      {site.skills.map((group, index) => (
        <section
          key={group.group}
          className={styles.group}
          aria-labelledby={`skills-group-${index}`}
        >
          <div className={styles.groupHead}>
            <Heading id={`skills-group-${index}`} className={styles.groupTitle}>
              {group.group}
            </Heading>
            <span className={`mono ${styles.groupIndex}`}>
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          {group.note ? <p className={styles.groupNote}>{group.note}</p> : null}
          <ul className={styles.items}>
            {group.items.map((item) => (
              <li key={item.name}>
                <SkillChip
                  name={item.name}
                  slugs={[...relatedSlugs(allSkills, item.name)]}
                  href={item.usedIn?.length ? skillPath(item.name) : null}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
