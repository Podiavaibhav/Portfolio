import { site } from "@/content/site";
import type { Experience, Project } from "@/content/schema";

export function skillSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/#/g, "sharp")
    .replace(/\+/g, "plus")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function skillPath(name: string): string {
  return `/skills/${skillSlug(name)}`;
}

export type SkillEntry = {
  name: string;
  slug: string;
  group: string;
  groupIndex: number;
  usedIn: string[];
  hasPage: boolean;
};

export const skillEntries: SkillEntry[] = site.skills.flatMap((group, groupIndex) =>
  group.items.map((item) => ({
    name: item.name,
    slug: skillSlug(item.name),
    group: group.group,
    groupIndex,
    usedIn: item.usedIn ?? [],
    hasPage: (item.usedIn ?? []).length > 0,
  })),
);

export const linkedSkills = skillEntries.filter((skill) => skill.hasPage);

export function skillBySlug(slug: string): SkillEntry | null {
  return linkedSkills.find((skill) => skill.slug === slug) ?? null;
}

export function projectsForSkill(skill: SkillEntry): Project[] {
  return site.projects.filter((project) => skill.usedIn.includes(project.slug));
}

export function experienceForSkill(skill: SkillEntry): Experience[] {
  return site.experience.filter((entry) => skill.usedIn.includes(entry.slug));
}
