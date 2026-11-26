import { describe, expect, it } from "vitest";
import { barPercent, formatMs, maxSpeedup, speedup } from "@/lib/queryPlan";

describe("speedup", () => {
  it("returns before divided by after", () => {
    expect(speedup(10, 2)).toBe(5);
    expect(speedup(1, 4)).toBe(0.25);
  });

  it("throws on non-positive input", () => {
    expect(() => speedup(0, 2)).toThrow(RangeError);
    expect(() => speedup(10, 0)).toThrow(RangeError);
    expect(() => speedup(-1, 2)).toThrow(RangeError);
    expect(() => speedup(Number.NaN, 2)).toThrow(RangeError);
  });
});

describe("barPercent", () => {
  it("clamps at both ends of the log scale", () => {
    expect(barPercent(0.01)).toBeCloseTo(2);
    expect(barPercent(1000)).toBeCloseTo(100);
    expect(barPercent(0.001)).toBeCloseTo(2);
    expect(barPercent(100000)).toBeCloseTo(100);
  });

  it("is proportional between the ends", () => {
    expect(barPercent(1)).toBeCloseTo(40);
    expect(barPercent(100)).toBeCloseTo(80);
  });

  it("throws on invalid input", () => {
    expect(() => barPercent(0)).toThrow(RangeError);
    expect(() => barPercent(Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });
});

describe("formatMs", () => {
  it("formats each boundary", () => {
    expect(formatMs(0.04)).toBe("0.04 ms");
    expect(formatMs(0.999)).toBe("1.00 ms");
    expect(formatMs(1)).toBe("1.0 ms");
    expect(formatMs(8.5)).toBe("8.5 ms");
    expect(formatMs(99.9)).toBe("99.9 ms");
    expect(formatMs(100)).toBe("100 ms");
    expect(formatMs(999)).toBe("999 ms");
    expect(formatMs(1000)).toBe("1.0 s");
    expect(formatMs(1250)).toBe("1.3 s");
  });

  it("throws on invalid input", () => {
    expect(() => formatMs(-1)).toThrow(RangeError);
    expect(() => formatMs(Number.NaN)).toThrow(RangeError);
  });
});

describe("maxSpeedup", () => {
  it("returns null for an empty list", () => {
    expect(maxSpeedup([])).toBeNull();
  });

  it("returns the largest speedup", () => {
    expect(
      maxSpeedup([
        { beforeMs: 100, afterMs: 10 },
        { beforeMs: 200, afterMs: 2 },
      ]),
    ).toBe(100);
  });
});
