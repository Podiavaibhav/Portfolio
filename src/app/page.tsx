import { site } from "@/content/site";
import { navSections } from "@/lib/sections";
import { SITE_URL } from "@/lib/siteUrl";
import { TopBar } from "@/components/TopBar/TopBar";
import { HighlightProvider } from "@/components/Skills/HighlightProvider";
import { Hero } from "@/components/Hero/Hero";
import { Work } from "@/components/Work/Work";
import { Experience } from "@/components/Experience/Experience";
import { Skills } from "@/components/Skills/Skills";
import { Visuals } from "@/components/Visuals/Visuals";

function PersonJsonLd() {
  const sameAs = [
    site.links.github,
    site.links.linkedin,
    site.links.twitter,
    site.links.instagram,
    site.links.discord,
  ].filter((value): value is string => value !== null);
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(SITE_URL ? { url: SITE_URL } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(person).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default function Page() {
  return (
    <>
      <TopBar name={site.name} sections={navSections(site.visuals.length > 0)} home />
      <HighlightProvider>
        <main id="content" tabIndex={-1}>
          <Hero />
          <Work />
          <Experience />
          <Skills />
          <Visuals />
        </main>
        <PersonJsonLd />
      </HighlightProvider>
    </>
  );
}
