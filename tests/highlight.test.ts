import { describe, expect, it } from "vitest";
import { relatedSlugs, type SkillLike } from "@/lib/highlight";

const skills: SkillLike[] = [
  { name: "Python", usedIn: ["annotation-qa", "iit-roorkee"] },
  { name: "Java" },
];

describe("relatedSlugs", () => {
  it("returns the slugs a skill was used in", () => {
    expect([...relatedSlugs(skills, "Python")]).toEqual(["annotation-qa", "iit-roorkee"]);
  });

  it("returns an empty set for a skill without usedIn", () => {
    expect(relatedSlugs(skills, "Java").size).toBe(0);
  });

  it("returns an empty set for an unknown skill", () => {
    expect(relatedSlugs(skills, "Rust").size).toBe(0);
  });
});
