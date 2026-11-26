"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type SkillEntry = { name: string; slugs: string[] };

type HighlightValue = {
  activeSlugs: Set<string> | null;
  pinnedName: string | null;
  preview: (entry: SkillEntry | null) => void;
  togglePin: (entry: SkillEntry) => void;
  clear: () => void;
};

const HighlightContext = createContext<HighlightValue | null>(null);

export function HighlightProvider({ children }: { children: ReactNode }) {
  const [pinned, setPinned] = useState<SkillEntry | null>(null);
  const [hovered, setHovered] = useState<SkillEntry | null>(null);
  const active = hovered ?? pinned;
  const activeSlugs = useMemo(
    () => (active ? new Set(active.slugs) : null),
    [active],
  );
  const preview = useCallback((entry: SkillEntry | null) => setHovered(entry), []);
  const togglePin = useCallback((entry: SkillEntry) => {
    setPinned((current) => (current?.name === entry.name ? null : entry));
  }, []);
  const clear = useCallback(() => {
    setPinned(null);
    setHovered(null);
  }, []);

  const value = useMemo(
    () => ({
      activeSlugs,
      pinnedName: pinned?.name ?? null,
      preview,
      togglePin,
      clear,
    }),
    [activeSlugs, pinned, preview, togglePin, clear],
  );

  return (
    <HighlightContext.Provider value={value}>{children}</HighlightContext.Provider>
  );
}

export function useHighlight(): HighlightValue {
  const value = useContext(HighlightContext);
  if (!value) throw new Error("useHighlight must be used inside HighlightProvider");
  return value;
}
