import { site } from "@/content/site";
import { relatedSlugs } from "@/lib/highlight";
import { labelForSection } from "@/lib/sections";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import { SkillChip } from "./SkillChip";
import styles from "./Skills.module.css";

export function Skills() {
  const allSkills = site.skills.flatMap((group) => group.items);

  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-title">
      <Reveal>
        <div className="container">
          <SectionHeading
            id="skills-title"
            label={labelForSection("skills", site.visuals.length > 0)}
            title="Skills"
          />

          <div className={styles.groups}>
            {site.skills.map((group) => (
              <div key={group.group} className={styles.group}>
                <h3 className={`mono ${styles.groupTitle}`}>{group.group}</h3>
                <ul className={styles.items}>
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <SkillChip
                        name={item.name}
                        slugs={[...relatedSlugs(allSkills, item.name)]}
                        linked={Boolean(item.usedIn?.length)}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className={styles.note}>
            Skills that are linked have been used in the projects shown above.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
