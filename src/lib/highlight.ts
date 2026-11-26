export type SkillLike = { name: string; usedIn?: string[] };

export function relatedSlugs(skills: SkillLike[], name: string): Set<string> {
  const skill = skills.find((candidate) => candidate.name === name);
  return new Set(skill?.usedIn ?? []);
}
