import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Page from "@/app/page";
import ContactPage from "@/app/contact/page";
import { site } from "@/content/site";

const html = renderToString(<Page />);
const contactHtml = renderToString(<ContactPage />);

describe("page render", () => {
  it("contains the name, every project, organisation and skill group", () => {
    expect(html).toContain(site.name);
    for (const project of site.projects) expect(html).toContain(project.title);
    for (const entry of site.experience) expect(html).toContain(entry.org);
    for (const group of site.skills) expect(html).toContain(group.group);
  });

  it("contains no leaked values", () => {
    expect(html).not.toContain("undefined");
    expect(html).not.toContain("[object");
    expect(html).not.toMatch(/>\s*null\s*</);
  });

  it("has exactly one h1", () => {
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
  });

  it("points every hash link at an id in the output", () => {
    const hrefs = [...html.matchAll(/href="(#[^"]+)"/g)].map((match) => match[1]);
    const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map((match) => match[1]));
    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of hrefs) {
      expect(ids.has(href.slice(1))).toBe(true);
    }
  });

  it("links the work and contact pages and omits the empty visuals section", () => {
    expect(html).not.toContain('id="visuals"');
    expect(html).toContain('href="/work"');
    expect(html).toContain('href="/contact"');
  });
});

describe("contact page render", () => {
  it("has exactly one h1 and the direct links", () => {
    expect(contactHtml.match(/<h1[\s>]/g)).toHaveLength(1);
    expect(contactHtml).toContain("https://github.com/podiavaibhav");
    expect(contactHtml).toContain("https://www.linkedin.com/in/podiavaibhav");
    expect(contactHtml).toContain("mailto:podiavaibhav@gmail.com");
  });

  it("renders the message form fields", () => {
    expect(contactHtml).toContain('name="name"');
    expect(contactHtml).toContain('name="email"');
    expect(contactHtml).toContain('name="message"');
  });
});
