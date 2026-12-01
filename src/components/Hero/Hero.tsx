import { existsSync } from "node:fs";
import { join } from "node:path";
import { site } from "@/content/site";
import { HeroDetection } from "./HeroDetection";
import { ProfilePhoto } from "./ProfilePhoto";
import styles from "./Hero.module.css";

export function Hero() {
  const photo =
    site.photo && existsSync(join(process.cwd(), "public", site.photo.src))
      ? site.photo
      : null;

  return (
    <section
      id="top"
      data-hero=""
      className={styles.hero}
      aria-labelledby="hero-title"
    >
      <div className={`${styles.inner} container`}>
        <p className={`mono ${styles.status}`} data-detect="status">
          <span className={styles.dot} aria-hidden="true" />
          {site.status}
        </p>
        <p className={`mono ${styles.role}`} data-detect="role">
          {site.hero.roleLine}
        </p>
        <div className={styles.nameRow}>
          <h1 id="hero-title" className={styles.name} data-detect="name">
            {site.name}
          </h1>
          {photo ? <ProfilePhoto src={photo.src} alt={photo.alt} /> : null}
        </div>
        <p className={styles.headline} data-detect="headline">
          {site.hero.headline}
        </p>
        <p className={styles.intro} data-detect="intro">
          {site.hero.intro}
        </p>
        <div className={styles.actions} data-detect="button">
          <a className={styles.primary} href="#work">
            See my work
          </a>
          <a className={styles.secondary} href="/contact">
            Get in touch
          </a>
          <a
            className={styles.secondary}
            href={site.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </a>
        </div>
      </div>
      <HeroDetection />
    </section>
  );
}
