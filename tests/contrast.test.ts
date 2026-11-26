import { describe, expect, it } from "vitest";
import { contrastRatio } from "@/lib/contrast";

const pairs: Array<[string, string, string]> = [
  ["text on bg", "#edeef0", "#0a0b0d"],
  ["text on surface", "#edeef0", "#111318"],
  ["text-muted on bg", "#a0a6b1", "#0a0b0d"],
  ["text-muted on surface", "#a0a6b1", "#111318"],
  ["bg on clean", "#0a0b0d", "#c8ff3e"],
  ["clean on bg", "#c8ff3e", "#0a0b0d"],
  ["noisy on bg", "#ff5c7a", "#0a0b0d"],
  ["info on bg", "#6bd6ff", "#0a0b0d"],
];

describe("contrastRatio", () => {
  it("returns 21 for black and white", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 1);
  });

  it("returns 1 for identical colours", () => {
    expect(contrastRatio("#123456", "#123456")).toBe(1);
  });

  it("accepts shorthand hex", () => {
    expect(contrastRatio("#fff", "#000")).toBeCloseTo(21, 1);
  });

  it("throws on invalid input", () => {
    expect(() => contrastRatio("red", "#000000")).toThrow();
  });

  it.each(pairs)("meets WCAG AA for %s", (_name, foreground, background) => {
    expect(contrastRatio(foreground, background)).toBeGreaterThanOrEqual(4.5);
  });
});
