import { z } from "zod";

const httpsUrl = z.string().refine((value) => {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}, "must be an absolute https URL");

const text = z.string().trim().min(1, "must not be empty");
const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "must be a lowercase hyphenated slug");
const nullableUrl = z.union([httpsUrl, z.null()]);

const statSchema = z.object({
  value: text,
  label: text,
  note: text,
});

const projectLinkSchema = z.object({
  repo: nullableUrl,
  live: nullableUrl,
});

const projectImageSchema = z.object({
  src: z.string().regex(/^\/[^\s]+$/, "must be a local public path"),
  alt: text,
  caption: text,
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

const detailTableSchema = z.object({
  columns: z.array(text).min(1),
  rows: z.array(z.array(text).min(1)).min(1),
});

const detailBlockSchema = z.object({
  heading: text,
  body: z.array(text).optional(),
  bullets: z.array(text).optional(),
  table: detailTableSchema.optional(),
  code: z
    .object({
      label: text,
      body: text,
    })
    .optional(),
});

export const projectDetailSchema = z.object({
  tagline: text,
  overview: z.array(text).min(1),
  metrics: z.array(statSchema),
  blocks: z.array(detailBlockSchema).min(1),
  motion: z.enum(["agent", "detect", "warehouse", "rl", "music", "color", "adtech"]),
  motionCaption: text,
});

const projectSchema = z.object({
  slug,
  title: text,
  domain: text,
  stack: z.array(text).min(1, "must list at least one technology"),
  featured: z.boolean(),
  blurb: z.string().trim(),
  bullets: z.array(text).min(1, "must contain at least one bullet"),
  stats: z.array(statSchema),
  image: z.union([projectImageSchema, z.null()]).optional(),
  images: z.array(projectImageSchema).optional(),
  mapResults: z
    .union([
      z.object({
        original: z.number().min(0).max(1),
        noisy: z.number().min(0).max(1),
        cleaned: z.number().min(0).max(1),
      }),
      z.null(),
    ])
    .optional(),
  benchmark: z
    .array(
      z.object({
        query: text,
        beforeMs: z.number().positive(),
        afterMs: z.number().positive(),
      }),
    )
    .optional(),
  headlineSpeedup: z.number().positive().optional(),
  detail: projectDetailSchema,
  links: projectLinkSchema,
});

const experienceSchema = z.object({
  slug,
  org: text,
  role: text,
  ongoing: z.boolean(),
  summary: text,
  certificate: z
    .union([
      z.object({
        file: z.string().regex(/\.pdf$/i, "must be a PDF file name"),
        label: text,
      }),
      z.null(),
    ])
    .optional(),
});

const skillItemSchema = z.object({
  name: text,
  usedIn: z.array(slug).optional(),
});

const visualSchema = z.object({
  src: z.string().regex(/^\/[^\s]+$/, "must be a local public path"),
  alt: text,
  title: text,
  tool: text,
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export const siteSchema = z
  .object({
    name: text,
    location: text,
    email: z
      .string()
      .refine((value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), "must be an email address"),
    status: text,
    links: z.object({
      github: nullableUrl,
      linkedin: nullableUrl,
      twitter: nullableUrl,
      discord: nullableUrl,
      instagram: nullableUrl,
    }),
    photo: z
      .union([
        z.object({
          src: z.string().regex(/^\/[^\s]+$/, "must be a local public path"),
          alt: text,
        }),
        z.null(),
      ])
      .optional(),
    resumeUrl: httpsUrl,
    hero: z.object({
      roleLine: text,
      headline: text,
      intro: text,
    }),
    education: z.object({
      degree: text,
      school: text,
      years: text,
      cgpa: text,
    }),
    projects: z.array(projectSchema).min(1, "must contain at least one project"),
    experience: z.array(experienceSchema),
    skills: z.array(
      z.object({
        group: text,
        note: text.optional(),
        items: z.array(skillItemSchema).min(1, "must contain at least one skill"),
      }),
    ),
    visuals: z.array(visualSchema),
  })
  .superRefine((value, ctx) => {
    const slugCounts = new Map<string, number>();
    for (const entry of [...value.projects, ...value.experience]) {
      slugCounts.set(entry.slug, (slugCounts.get(entry.slug) ?? 0) + 1);
    }
    for (const [entrySlug, count] of slugCounts) {
      if (count > 1) {
        ctx.addIssue({
          code: "custom",
          message: `duplicate slug "${entrySlug}"`,
          path: ["projects"],
        });
      }
    }

    const knownSlugs = new Set(slugCounts.keys());
    value.skills.forEach((group, groupIndex) => {
      group.items.forEach((item, itemIndex) => {
        item.usedIn?.forEach((usedInSlug) => {
          if (!knownSlugs.has(usedInSlug)) {
            ctx.addIssue({
              code: "custom",
              message: `skill "${item.name}" points at unknown slug "${usedInSlug}"`,
              path: ["skills", groupIndex, "items", itemIndex, "usedIn"],
            });
          }
        });
      });
    });
  });

export type Site = z.infer<typeof siteSchema>;
export type Project = Site["projects"][number];
export type ProjectDetail = Project["detail"];
export type DetailBlock = ProjectDetail["blocks"][number];
export type Experience = Site["experience"][number];
export type SkillGroup = Site["skills"][number];
export type SkillItem = SkillGroup["items"][number];
export type Visual = Site["visuals"][number];
