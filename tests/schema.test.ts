import { describe, expect, it } from "vitest";
import { siteSchema, type Site } from "@/content/schema";
import { site } from "@/content/site";

function cloneSite(): Site {
  return structuredClone(site);
}

describe("siteSchema", () => {
  it("accepts the real content", () => {
    expect(() => siteSchema.parse(site)).not.toThrow();
  });

  it("rejects an http link", () => {
    const bad = cloneSite();
    bad.links.github = "http://github.com/podiavaibhav";
    expect(() => siteSchema.parse(bad)).toThrow(/https/i);
  });

  it("rejects an empty bullet", () => {
    const bad = cloneSite();
    bad.projects[0].bullets = [""];
    expect(() => siteSchema.parse(bad)).toThrow(/must not be empty/);
  });

  it("rejects a duplicate slug", () => {
    const bad = cloneSite();
    bad.projects[1].slug = bad.projects[0].slug;
    expect(() => siteSchema.parse(bad)).toThrow(/duplicate slug/);
  });

  it("rejects a usedIn slug that does not exist", () => {
    const bad = cloneSite();
    bad.skills[0].items[0].usedIn = ["does-not-exist"];
    expect(() => siteSchema.parse(bad)).toThrow(/unknown slug/);
    expect(() => siteSchema.parse(bad)).toThrow(/does-not-exist/);
  });
});
