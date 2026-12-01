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
  preview: (entry: SkillEntry | null) => void;
  clear: () => void;
};

const HighlightContext = createContext<HighlightValue | null>(null);

export function HighlightProvider({ children }: { children: ReactNode }) {
  const [hovered, setHovered] = useState<SkillEntry | null>(null);
  const activeSlugs = useMemo(
    () => (hovered ? new Set(hovered.slugs) : null),
    [hovered],
  );
  const preview = useCallback((entry: SkillEntry | null) => setHovered(entry), []);
  const clear = useCallback(() => setHovered(null), []);

  const value = useMemo(
    () => ({ activeSlugs, preview, clear }),
    [activeSlugs, preview, clear],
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
