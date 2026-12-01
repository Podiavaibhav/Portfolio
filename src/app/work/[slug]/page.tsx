import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { navSections } from "@/lib/sections";
import { TopBar } from "@/components/TopBar/TopBar";
import { ProjectLinks } from "@/components/Work/ProjectLinks";
import { ProjectMotion } from "@/components/ProjectPage/ProjectMotion";
import styles from "./page.module.css";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return site.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = site.projects.find((entry) => entry.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} | ${site.name}`,
    description: project.detail.tagline,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const index = site.projects.findIndex((entry) => entry.slug === slug);
  if (index === -1) notFound();

  const project = site.projects[index];
  const previous = site.projects[(index - 1 + site.projects.length) % site.projects.length];
  const next = site.projects[(index + 1) % site.projects.length];
  const sections = navSections(site.visuals.length > 0);

  return (
    <>
      <TopBar name={site.name} sections={sections} home={false} current="work" />
      <main id="content" className={styles.main} tabIndex={-1}>
        <div className="container">
          <div className={styles.crumbs}>
            <Link className={`mono ${styles.back}`} href="/work">
              All work
            </Link>
            <span className={`mono ${styles.count}`}>
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(site.projects.length).padStart(2, "0")}
            </span>
          </div>

          <header className={styles.header}>
            <p className={`mono ${styles.label}`}>{project.domain} / case study</p>
            <h1 className={styles.title}>{project.title}</h1>
            <p className={styles.tagline}>{project.detail.tagline}</p>
            <ul className={styles.stack}>
              {project.stack.map((technology) => (
                <li key={technology} className={`mono ${styles.chip}`}>
                  {technology}
                </li>
              ))}
            </ul>
            <ProjectLinks links={project.links} />
          </header>

          <figure className={styles.figure}>
            <ProjectMotion variant={project.detail.motion} />
            <figcaption className={`mono ${styles.caption}`}>
              {project.detail.motionCaption}
            </figcaption>
          </figure>

          {project.detail.metrics.length > 0 ? (
            <dl className={styles.metrics}>
              {project.detail.metrics.map((metric) => (
                <div key={metric.label} className={styles.metric}>
                  <dt className={styles.metricValue}>{metric.value}</dt>
                  <dd className={styles.metricLabel}>{metric.label}</dd>
                  <dd className={`mono ${styles.metricNote}`}>{metric.note}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          <div className={styles.lead}>
            {project.detail.overview.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}
          </div>

          {[project.image, ...(project.images ?? [])].some(Boolean) ? (
            <div className={styles.gallery}>
              {[project.image, ...(project.images ?? [])]
                .filter((image): image is NonNullable<typeof image> => Boolean(image))
                .map((image) => (
                  <figure key={image.src} className={styles.shot}>
                    <img
                      className={styles.shotImage}
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption className={`mono ${styles.shotCaption}`}>
                      {image.caption}{" "}
                      <a
                        className={styles.shotLink}
                        href={image.src}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        full size
                      </a>
                    </figcaption>
                  </figure>
                ))}
            </div>
          ) : null}

          <div className={styles.blocks}>
            {project.detail.blocks.map((block) => (
              <section key={block.heading} className={styles.block}>
                <h2 className={styles.blockHeading}>{block.heading}</h2>
                {block.body?.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)} className={styles.paragraph}>
                    {paragraph}
                  </p>
                ))}
                {block.bullets ? (
                  <ul className={styles.bullets}>
                    {block.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
                {block.table ? (
                  <div className={styles.tableWrap}>
                    <table className={styles.table}>
                      <thead>
                        <tr>
                          {block.table.columns.map((column) => (
                            <th key={column} className={`mono ${styles.th}`} scope="col">
                              {column}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.table.rows.map((row) => (
                          <tr key={row.join("|")}>
                            {row.map((cell, cellIndex) => {
                              const isHeaderCell = cellIndex === 0;
                              return isHeaderCell ? (
                                <th key={`${cell}-${cellIndex}`} className={styles.rowHead} scope="row">
                                  {cell}
                                </th>
                              ) : (
                                <td key={`${cell}-${cellIndex}`} className={styles.td}>
                                  {cell}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
                {block.code ? (
                  <div className={styles.code}>
                    <p className={`mono ${styles.codeLabel}`}>{block.code.label}</p>
                    <pre className={styles.pre}>
                      <code>{block.code.body}</code>
                    </pre>
                  </div>
                ) : null}
              </section>
            ))}
          </div>

          <nav className={styles.pager} aria-label="Project navigation">
            <a className={styles.pagerLink} href={`/work/${previous.slug}`}>
              <span className={`mono ${styles.pagerLabel}`}>Previous</span>
              <span className={styles.pagerTitle}>{previous.title}</span>
            </a>
            <a className={`${styles.pagerLink} ${styles.pagerNext}`} href={`/work/${next.slug}`}>
              <span className={`mono ${styles.pagerLabel}`}>Next</span>
              <span className={styles.pagerTitle}>{next.title}</span>
            </a>
          </nav>
        </div>
      </main>
    </>
  );
}
