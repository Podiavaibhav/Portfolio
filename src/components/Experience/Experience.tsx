import { existsSync } from "node:fs";
import { join } from "node:path";
import { site } from "@/content/site";
import { labelForSection } from "@/lib/sections";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import { HighlightTarget } from "@/components/Skills/HighlightTarget";
import { CertificateViewer } from "./CertificateViewer";
import styles from "./Experience.module.css";

export function Experience() {
  const education = site.education;

  return (
    <section
      id="experience"
      className={styles.section}
      aria-labelledby="experience-title"
    >
      <Reveal>
        <div className="container">
          <SectionHeading
            id="experience-title"
            label={labelForSection("experience", site.visuals.length > 0)}
            title="Experience"
          />

          <ol className={styles.timeline}>
            {site.experience.map((entry) => {
              const certificate = entry.certificate;
              const hasCertificate = certificate
                ? existsSync(
                    join(process.cwd(), "public", "certificates", certificate.file),
                  )
                : false;
              const certificateImage = certificate
                ? certificate.file.replace(/\.pdf$/i, ".png")
                : null;
              const hasCertificateImage = certificateImage
                ? existsSync(
                    join(process.cwd(), "public", "certificates", certificateImage),
                  )
                : false;

              return (
                <li key={entry.slug} className={styles.item}>
                  <HighlightTarget
                    slug={entry.slug}
                    id={entry.slug}
                    className={styles.entry}
                  >
                    <span
                      className={styles.marker}
                      data-ongoing={entry.ongoing}
                      aria-hidden="true"
                    />
                    <h3 className={styles.org}>{entry.org}</h3>
                    <p className={styles.roleRow}>
                      <span className={`mono ${styles.role}`}>{entry.role}</span>
                      {entry.ongoing ? (
                        <span className={`mono ${styles.ongoing}`}>ongoing</span>
                      ) : null}
                    </p>
                    <p className={styles.summary}>{entry.summary}</p>
                    {certificate && hasCertificateImage ? (
                      <CertificateViewer
                        src={`/certificates/${certificateImage}`}
                        alt={`${certificate.label}, ${entry.org}`}
                      />
                    ) : certificate && hasCertificate ? (
                      <a
                        className={`mono ${styles.certificate}`}
                        href={`/certificates/${certificate.file}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {certificate.label} (PDF)
                      </a>
                    ) : null}
                  </HighlightTarget>
                </li>
              );
            })}
          </ol>

          <p className={styles.education}>
            {education.degree}, {education.school}, {education.years}. CGPA{" "}
            {education.cgpa}.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
