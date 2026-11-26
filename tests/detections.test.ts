import { describe, expect, it } from "vitest";
import {
  countFaults,
  easeOutCubic,
  frameFor,
  iou,
  makeItems,
  mulberry32,
  type Anchor,
  type Item,
} from "@/lib/detections";

const bounds = { x: 0, y: 0, w: 1000, h: 800 };

const anchors: Anchor[] = [
  { id: "a", label: "name", box: { x: 100, y: 100, w: 200, h: 100 } },
  { id: "b", label: "headline", box: { x: 100, y: 250, w: 260, h: 80 } },
  { id: "c", label: "status", box: { x: 100, y: 380, w: 160, h: 60 } },
  { id: "d", label: "button", box: { x: 100, y: 480, w: 140, h: 50 } },
];

function insideBounds(box: { x: number; y: number; w: number; h: number }): boolean {
  return (
    box.x >= bounds.x &&
    box.y >= bounds.y &&
    box.x + box.w <= bounds.x + bounds.w &&
    box.y + box.h <= bounds.y + bounds.h
  );
}

describe("mulberry32", () => {
  it("is deterministic", () => {
    const first = mulberry32(42);
    const second = mulberry32(42);
    const firstRun = Array.from({ length: 20 }, () => first());
    const secondRun = Array.from({ length: 20 }, () => second());
    expect(firstRun).toEqual(secondRun);
  });

  it("stays in [0, 1)", () => {
    const random = mulberry32(20240611);
    for (let index = 0; index < 1000; index += 1) {
      const value = random();
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }
  });
});

describe("iou", () => {
  it("is 1 for identical boxes", () => {
    expect(iou({ x: 0, y: 0, w: 10, h: 10 }, { x: 0, y: 0, w: 10, h: 10 })).toBe(1);
  });

  it("is 0 for disjoint boxes", () => {
    expect(iou({ x: 0, y: 0, w: 10, h: 10 }, { x: 20, y: 20, w: 10, h: 10 })).toBe(0);
  });

  it("computes a half overlap by hand", () => {
    expect(iou({ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 0, w: 10, h: 10 })).toBeCloseTo(1 / 3);
  });
});

describe("makeItems", () => {
  it("is deterministic for the same seed and differs for another", () => {
    const first = makeItems(anchors, 7, bounds);
    const second = makeItems(anchors, 7, bounds);
    const other = makeItems(anchors, 8, bounds);
    expect(first).toEqual(second);
    expect(JSON.stringify(first)).not.toEqual(JSON.stringify(other));
  });

  it("assigns shift, flip, resize, missing and one duplicate for four anchors", () => {
    const items = makeItems(anchors, 7, bounds);
    expect(items).toHaveLength(5);
    expect(items.map((item) => item.fault)).toEqual([
      "shift",
      "flip",
      "resize",
      "missing",
      "duplicate",
    ]);
    expect(items[4].kind).toBe("duplicate");
    expect(items[4].clean).toBeNull();
  });

  it("does not throw with fewer anchors", () => {
    for (const count of [1, 2, 3]) {
      expect(() => makeItems(anchors.slice(0, count), 11, bounds)).not.toThrow();
    }
    const single = makeItems(anchors.slice(0, 1), 11, bounds);
    expect(single).toHaveLength(2);
    expect(single.map((item) => item.fault)).toEqual(["shift", "duplicate"]);
  });

  it("keeps every raw box inside the bounds", () => {
    const items = makeItems(anchors, 7, bounds);
    for (const item of items) {
      if (item.noisy) expect(insideBounds(item.noisy.box)).toBe(true);
    }
  });

  it("keeps shift and resize boxes clearly apart from their clean box", () => {
    const items = makeItems(anchors, 7, bounds);
    for (const item of items) {
      if ((item.fault === "shift" || item.fault === "resize") && item.noisy && item.clean) {
        expect(iou(item.noisy.box, item.clean.box)).toBeLessThan(0.7);
      }
    }
  });

  it("keeps a safe distance even for anchors at the bounds edge", () => {
    const edgeAnchors: Anchor[] = anchors.map((anchor) => ({
      ...anchor,
      box: { ...anchor.box, x: 0, y: 0 },
    }));
    const items = makeItems(edgeAnchors, 3, bounds);
    for (const item of items) {
      if ((item.fault === "shift" || item.fault === "resize") && item.noisy && item.clean) {
        expect(iou(item.noisy.box, item.clean.box)).toBeLessThan(0.7);
      }
    }
  });

  it("flips the label to a different one", () => {
    const items = makeItems(anchors, 7, bounds);
    const flipped = items.find((item) => item.fault === "flip");
    expect(flipped?.noisy).not.toBeNull();
    expect(flipped?.noisy?.label).not.toBe(anchors[1].label);
    expect(flipped?.noisy?.conf).toBeGreaterThanOrEqual(0.55);
    expect(flipped?.noisy?.conf).toBeLessThanOrEqual(0.75);
  });
});

describe("frameFor", () => {
  const items = makeItems(anchors, 7, bounds);
  const shifted = items.find((item) => item.fault === "shift") as Item;

  it("starts at the raw shape and ends at the clean shape", () => {
    const raw = frameFor(shifted, 0);
    const clean = frameFor(shifted, 1);
    expect(raw?.shape).toEqual(shifted.noisy);
    expect(clean?.shape).toEqual(shifted.clean);
  });

  it("fades a missing box in", () => {
    const missing = items.find((item) => item.fault === "missing") as Item;
    const start = frameFor(missing, 0);
    const end = frameFor(missing, 1);
    expect(start?.alpha ?? 0).toBe(0);
    expect(end?.alpha).toBe(1);
    expect(end?.shape).toEqual(missing.clean);
  });

  it("fades a duplicate out", () => {
    const duplicate = items.find((item) => item.fault === "duplicate") as Item;
    expect(frameFor(duplicate, 0)?.alpha).toBe(1);
    expect(frameFor(duplicate, 0)?.shape).toEqual(duplicate.noisy);
    expect(frameFor(duplicate, 1)).toBeNull();
  });

  it("switches the label at the halfway point", () => {
    const flipped = items.find((item) => item.fault === "flip") as Item;
    expect(frameFor(flipped, 0.49)?.shape.label).toBe(flipped.noisy?.label);
    expect(frameFor(flipped, 0.5)?.shape.label).toBe(flipped.clean?.label);
  });
});

describe("easeOutCubic", () => {
  it("has fixed endpoints and is monotonic", () => {
    expect(easeOutCubic(0)).toBe(0);
    expect(easeOutCubic(1)).toBe(1);
    let previous = 0;
    for (let step = 1; step <= 20; step += 1) {
      const value = easeOutCubic(step / 20);
      expect(value).toBeGreaterThanOrEqual(previous);
      previous = value;
    }
  });
});

describe("countFaults", () => {
  it("counts a hand-built list", () => {
    const items: Item[] = [
      { id: "1", kind: "anchor", noisy: null, clean: null, fault: "missing" },
      { id: "2", kind: "anchor", noisy: null, clean: null, fault: "shift" },
      { id: "3", kind: "anchor", noisy: null, clean: null, fault: "shift" },
      { id: "4", kind: "anchor", noisy: null, clean: null, fault: "flip" },
      { id: "5", kind: "duplicate", noisy: null, clean: null, fault: "duplicate" },
      { id: "6", kind: "anchor", noisy: null, clean: null, fault: "none" },
    ];
    expect(countFaults(items)).toEqual({
      shift: 2,
      resize: 0,
      flip: 1,
      missing: 1,
      duplicate: 1,
    });
  });
});
