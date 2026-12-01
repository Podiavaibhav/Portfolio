import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { navSections } from "@/lib/sections";
import { TopBar } from "@/components/TopBar/TopBar";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: `Legal and disclaimer | ${site.name}`,
  description:
    "Disclaimer, intellectual property and privacy notes for this portfolio of projects and research work.",
};

export default function LegalPage() {
  return (
    <>
      <TopBar
        name={site.name}
        sections={navSections(site.visuals.length > 0)}
        home={false}
      />
      <main id="content" className={styles.main} tabIndex={-1}>
        <div className="container">
          <header className={styles.header}>
            <p className={`mono ${styles.label}`}>Legal</p>
            <h1 className={styles.title}>Legal and disclaimer</h1>
            <p className={styles.intro}>
              This page explains what the material on this site is, what it is not,
              and how the site handles your information.
            </p>
            <p className={`mono ${styles.updated}`}>Last updated 27 November 2026</p>
          </header>

          <div className={styles.body}>
            <section className={styles.block}>
              <h2 className={styles.blockTitle}>About this site</h2>
              <p className={styles.paragraph}>
                This is a personal portfolio maintained by {site.name}. The views,
                notes and opinions on it are my own and do not represent those of any
                current or former employer, client, university or research group.
              </p>
            </section>

            <section className={styles.block}>
              <h2 className={styles.blockTitle}>Project information</h2>
              <p className={styles.paragraph}>
                Project descriptions, measurements and charts come from my own
                experiments and coursework. Where a dataset is synthetic, generated
                or otherwise limited, this is stated with the result. Figures are
                reproducible only against the same code, data and environment, and
                they are not benchmarks of production performance.
              </p>
              <p className={styles.paragraph}>
                Nothing here is professional or investment advice, and no result
                should be relied on as a guarantee of future performance.
              </p>
            </section>

            <section className={styles.block}>
              <h2 className={styles.blockTitle}>Availability</h2>
              <p className={styles.paragraph}>
                The status shown on the home page describes my current interest in
                opportunities. It is not an offer, a commitment to take on work, or a
                representation of availability on any particular date.
              </p>
            </section>

            <section className={styles.block}>
              <h2 className={styles.blockTitle}>External links</h2>
              <p className={styles.paragraph}>
                Links to GitHub, LinkedIn, the Google Doc resume, live demos and other
                third-party sites are provided for convenience. Those sites are not
                controlled by me, and I am not responsible for their content,
                availability, terms or privacy practices. A link is not an endorsement.
              </p>
            </section>

            <section className={styles.block}>
              <h2 className={styles.blockTitle}>Intellectual property</h2>
              <p className={styles.paragraph}>
                The writing, layout and original visuals on this site are ©{" "}
                {new Date().getFullYear()} {site.name}. Please do not republish them
                as your own. Product, company and library names — including the
                technologies listed in the skills section — are the trademarks of
                their respective owners and are used only to describe the tools I have
                worked with.
              </p>
            </section>

            <section className={styles.block}>
              <h2 className={styles.blockTitle}>Privacy</h2>
              <p className={styles.paragraph}>
                This site sets no cookies and runs no analytics, advertising or
                tracking scripts. The contact form does not send data to a server: it
                hands your message to your own email client, and nothing is stored
                here. If you email me directly, I use your address only to reply and do
                not add it to any list.
              </p>
            </section>

            <section className={styles.block}>
              <h2 className={styles.blockTitle}>Changes</h2>
              <p className={styles.paragraph}>
                Projects, metrics and this disclaimer may change as the work develops.
                The date at the top of the page shows the last revision. Questions about
                anything here can go to{" "}
                <a className={styles.link} href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                .
              </p>
            </section>
          </div>

          <p className={styles.footerNote}>
            <Link className={styles.footerLink} href="/contact">
              Contact
            </Link>
            <span aria-hidden="true"> / </span>
            <Link className={styles.footerLink} href="/work">
              Work
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
