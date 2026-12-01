import type { Metadata } from "next";
import { site } from "@/content/site";
import { navSections } from "@/lib/sections";
import { TopBar } from "@/components/TopBar/TopBar";
import { CopyEmail } from "@/components/Contact/CopyEmail";
import { ContactForm } from "@/components/Contact/ContactForm";
import {
  DiscordIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  XIcon,
} from "@/components/Contact/ContactIcons";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: `Contact | ${site.name}`,
  description: `Send ${site.name} a message, or reach out over email, GitHub, LinkedIn, X, Instagram or Discord.`,
};

export default function ContactPage() {
  return (
    <>
      <TopBar
        name={site.name}
        sections={navSections(site.visuals.length > 0)}
        home={false}
        current="contact"
      />
      <main id="content" className={styles.main} tabIndex={-1}>
        <div className="container">
          <header className={styles.header}>
            <p className={`mono ${styles.label}`}>{site.status}</p>
            <h1 className={styles.title}>Send me a message.</h1>
            <p className={styles.intro}>
              Open to software and engineering work, research collaborations and
              interesting problems. Use the form, or reach me directly through any
              of the links.
            </p>
          </header>

          <div className={styles.layout}>
            <section className={styles.formColumn} aria-labelledby="message-title">
              <h2 id="message-title" className={`mono ${styles.columnLabel}`}>
                Message
              </h2>
              <ContactForm email={site.email} />
            </section>

            <aside className={styles.details} aria-labelledby="details-title">
              <h2 id="details-title" className={`mono ${styles.columnLabel}`}>
                Direct
              </h2>

              <div className={styles.emailBlock}>
                <a className={styles.email} href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                <CopyEmail email={site.email} />
              </div>

              <ul className={styles.links}>
                <li>
                  <a
                    className={styles.link}
                    href={site.links.github ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GitHubIcon />
                    <span className={styles.linkText}>
                      <span className={styles.linkLabel}>GitHub</span>
                      <span className={`mono ${styles.linkMeta}`}>podiavaibhav</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className={styles.link}
                    href={site.links.linkedin ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <LinkedInIcon />
                    <span className={styles.linkText}>
                      <span className={styles.linkLabel}>LinkedIn</span>
                      <span className={`mono ${styles.linkMeta}`}>in/podiavaibhav</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className={styles.link}
                    href={site.links.twitter ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <XIcon />
                    <span className={styles.linkText}>
                      <span className={styles.linkLabel}>X</span>
                      <span className={`mono ${styles.linkMeta}`}>@vaibhavpodia</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className={styles.link}
                    href={site.links.instagram ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <InstagramIcon />
                    <span className={styles.linkText}>
                      <span className={styles.linkLabel}>Instagram</span>
                      <span className={`mono ${styles.linkMeta}`}>re_vaibhav</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className={styles.link}
                    href={site.links.discord ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <DiscordIcon />
                    <span className={styles.linkText}>
                      <span className={styles.linkLabel}>Discord</span>
                      <span className={`mono ${styles.linkMeta}`}>vaibhav._.deep</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className={styles.link}
                    href={site.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MailIcon />
                    <span className={styles.linkText}>
                      <span className={styles.linkLabel}>Resume</span>
                      <span className={`mono ${styles.linkMeta}`}>Google Doc</span>
                    </span>
                  </a>
                </li>
              </ul>

              <p className={styles.location}>{site.location}</p>
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}
