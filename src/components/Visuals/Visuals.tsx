import { site } from "@/content/site";
import { labelForSection } from "@/lib/sections";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import styles from "./Visuals.module.css";

export function Visuals() {
  if (site.visuals.length === 0) return null;

  return (
    <section id="visuals" className={styles.section} aria-labelledby="visuals-title">
      <Reveal>
        <div className="container">
          <SectionHeading
            id="visuals-title"
            label={labelForSection("visuals", true)}
            title="Visuals"
          />
          <div className={styles.grid}>
            {site.visuals.map((visual) => (
              <figure key={visual.src} className={styles.figure}>
                <img
                  className={styles.image}
                  src={visual.src}
                  alt={visual.alt}
                  width={visual.width}
                  height={visual.height}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className={styles.caption}>
                  <span className={styles.title}>{visual.title}</span>
                  <span className={`mono ${styles.tool}`}>{visual.tool}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
