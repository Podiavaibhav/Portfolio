import { existsSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { labelForSection } from "@/lib/sections";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import { CopyEmail } from "./CopyEmail";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./ContactIcons";
import styles from "./Contact.module.css";

export function Contact() {
  const resumeAvailable = existsSync(join(process.cwd(), "public", site.resumeFile));
  const links: Array<{ href: string; label: string; icon: ReactNode }> = [];
  if (site.links.github) {
    links.push({ href: site.links.github, label: "GitHub", icon: <GitHubIcon /> });
  }
  if (site.links.linkedin) {
    links.push({
      href: site.links.linkedin,
      label: "LinkedIn",
      icon: <LinkedInIcon />,
    });
  }
  if (resumeAvailable) {
    links.push({ href: `/${site.resumeFile}`, label: "Resume", icon: null });
  }

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <Reveal>
        <div className="container">
          <SectionHeading
            id="contact-title"
            label={labelForSection("contact", site.visuals.length > 0)}
            title="Contact"
          />

          <p className={styles.status}>{site.status}</p>

          <div className={styles.emailRow}>
            <a className={styles.email} href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <div className={styles.actions}>
              <CopyEmail email={site.email} />
              <a className={styles.action} href={`mailto:${site.email}`}>
                <MailIcon />
                Send mail
              </a>
            </div>
          </div>

          {links.length > 0 ? (
            <div className={styles.links}>
              {links.map((link) => (
                <a
                  key={link.label}
                  className={styles.link}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.icon}
                  {link.label}
                </a>
              ))}
            </div>
          ) : null}

          <p className={styles.location}>{site.location}</p>
        </div>
      </Reveal>
    </section>
  );
}
