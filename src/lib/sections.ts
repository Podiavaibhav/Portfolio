export type SectionId = "work" | "experience" | "skills" | "visuals" | "contact";

export type SectionRef = {
  id: SectionId;
  name: string;
  index: number;
};

const BASE_SECTIONS: Array<{ id: SectionId; name: string }> = [
  { id: "work", name: "Work" },
  { id: "experience", name: "Experience" },
  { id: "skills", name: "Skills" },
];

export function pageSections(hasVisuals: boolean): SectionRef[] {
  const entries = [...BASE_SECTIONS];
  if (hasVisuals) entries.push({ id: "visuals", name: "Visuals" });
  entries.push({ id: "contact", name: "Contact" });
  return entries.map((entry, position) => ({ ...entry, index: position + 1 }));
}

export function navSections(hasVisuals: boolean): SectionRef[] {
  return pageSections(hasVisuals).filter(
    (section) =>
      section.id !== "work" && section.id !== "skills" && section.id !== "contact",
  );
}

export function sectionLabel(section: SectionRef): string {
  return `${String(section.index).padStart(2, "0")} / ${section.name.toUpperCase()}`;
}

export function labelForSection(id: SectionId, hasVisuals: boolean): string {
  const section = pageSections(hasVisuals).find((candidate) => candidate.id === id);
  return section ? sectionLabel(section) : "";
}
