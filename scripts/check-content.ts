import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Site } from "../src/content/schema.ts";
import { maxSpeedup } from "../src/lib/queryPlan.ts";

function print(lines: string[]): void {
  process.stdout.write(`${lines.join("\n")}\n`);
}

async function main(): Promise<void> {
  let site: Site;
  try {
    const content = await import("../src/content/site.ts");
    site = content.site;
  } catch (error) {
    process.stderr.write("Content check failed: the content does not match the schema.\n");
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
    return;
  }

  const empty: string[] = [];
  if (!site.links.linkedin) empty.push("links.linkedin");
  for (const project of site.projects) {
    for (const key of ["repo", "live"] as const) {
      if (project.links[key] === null) empty.push(`projects.${project.slug}.links.${key}`);
    }
    if (project.mapResults === null) empty.push(`projects.${project.slug}.mapResults`);
    if (project.benchmark !== undefined && project.benchmark.length === 0) {
      empty.push(`projects.${project.slug}.benchmark`);
    }
  }
  if (site.visuals.length === 0) empty.push("visuals");

  const files = [
    `public/${site.resumeFile}`,
    "public/og.png",
    ...site.experience.flatMap((entry) =>
      entry.certificate ? [`public/certificates/${entry.certificate.file}`] : [],
    ),
    ...(site.photo ? [`public${site.photo.src}`] : []),
    ...site.projects.flatMap((project) => [
      ...(project.image ? [`public${project.image.src}`] : []),
      ...(project.images ?? []).map((image) => `public${image.src}`),
    ]),
    ...site.visuals.map((visual) => `public${visual.src}`),
  ];

  const warnings: string[] = [];
  for (const project of site.projects) {
    if (project.benchmark && project.headlineSpeedup !== undefined) {
      const measured = maxSpeedup(project.benchmark);
      if (
        measured !== null &&
        Math.abs(measured - project.headlineSpeedup) / project.headlineSpeedup > 0.01
      ) {
        warnings.push(
          `${project.slug}: benchmark maximum ${measured.toFixed(2)}x differs from the headline ${project.headlineSpeedup}x by more than 1%.`,
        );
      }
    }

    const bulletNumbers = new Set(
      project.bullets.join(" ").match(/\d+(?:\.\d+)?/g) ?? [],
    );
    for (const stat of project.stats) {
      for (const number of stat.value.match(/\d+(?:\.\d+)?/g) ?? []) {
        if (!bulletNumbers.has(number)) {
          warnings.push(
            `${project.slug}: stat value "${stat.value}" mentions ${number}, which does not appear in the bullets.`,
          );
        }
      }
    }
  }

  const lines = [
    "Content check",
    "=============",
    "",
    "Still empty:",
    ...(empty.length > 0 ? empty.map((entry) => `  - ${entry}`) : ["  (none)"]),
    "",
    "Files:",
    ...files.map(
      (file) =>
        `  - ${file}: ${existsSync(join(process.cwd(), file)) ? "present" : "missing"}`,
    ),
    "",
    "Warnings:",
    ...(warnings.length > 0 ? warnings.map((warning) => `  - ${warning}`) : ["  (none)"]),
    "",
  ];

  print(lines);
}

await main();
