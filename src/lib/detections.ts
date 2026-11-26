export type Box = { x: number; y: number; w: number; h: number };

export type Anchor = { id: string; label: string; box: Box };

export type Shape = { box: Box; label: string; conf: number };

export type Item = {
  id: string;
  kind: "anchor" | "duplicate";
  noisy: Shape | null;
  clean: Shape | null;
  fault: "none" | "shift" | "resize" | "flip" | "missing" | "duplicate";
};

const FLIP_LABELS = ["logo", "icon", "banner", "nav"];
const FAULT_ORDER: Item["fault"][] = ["shift", "flip", "resize", "missing"];

export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function iou(a: Box, b: Box): number {
  const left = Math.max(a.x, b.x);
  const top = Math.max(a.y, b.y);
  const right = Math.min(a.x + a.w, b.x + b.w);
  const bottom = Math.min(a.y + a.h, b.y + b.h);
  const intersection = Math.max(0, right - left) * Math.max(0, bottom - top);
  const union = a.w * a.h + b.w * b.h - intersection;
  return union <= 0 ? 0 : intersection / union;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function clampBox(box: Box, bounds: Box): Box {
  const w = Math.min(box.w, bounds.w);
  const h = Math.min(box.h, bounds.h);
  return {
    x: clamp(box.x, bounds.x, bounds.x + bounds.w - w),
    y: clamp(box.y, bounds.y, bounds.y + bounds.h - h),
    w,
    h,
  };
}

function shiftedShape(clean: Shape, random: () => number, bounds: Box): Shape {
  const { box } = clean;
  const directionX = random() < 0.5 ? -1 : 1;
  const directionY = random() < 0.5 ? -1 : 1;
  let offsetX = (0.25 + random() * 0.25) * box.w * directionX;
  let offsetY = (0.25 + random() * 0.25) * box.h * directionY;
  let candidate = clampBox(
    { ...box, x: box.x + offsetX, y: box.y + offsetY },
    bounds,
  );

  for (let attempt = 0; attempt < 5 && iou(candidate, box) >= 0.7; attempt += 1) {
    offsetX *= 1.6;
    offsetY *= 1.6;
    candidate = clampBox(
      { ...box, x: box.x + offsetX, y: box.y + offsetY },
      bounds,
    );
  }

  if (iou(candidate, box) >= 0.7) {
    offsetX = -offsetX;
    offsetY = -offsetY;
    candidate = clampBox(
      { ...box, x: box.x + offsetX, y: box.y + offsetY },
      bounds,
    );
    for (let attempt = 0; attempt < 5 && iou(candidate, box) >= 0.7; attempt += 1) {
      offsetX *= 1.6;
      offsetY *= 1.6;
      candidate = clampBox(
        { ...box, x: box.x + offsetX, y: box.y + offsetY },
        bounds,
      );
    }
  }

  return { box: candidate, label: clean.label, conf: clean.conf };
}

function resizedShape(clean: Shape, random: () => number, bounds: Box): Shape {
  const { box } = clean;
  const centerX = box.x + box.w / 2;
  const centerY = box.y + box.h / 2;
  let scale = random() < 0.5 ? 0.6 + random() * 0.2 : 1.2 + random() * 0.2;
  let w = box.w * scale;
  let h = box.h * scale;
  let candidate = clampBox(
    { x: centerX - w / 2, y: centerY - h / 2, w, h },
    bounds,
  );

  for (let attempt = 0; attempt < 5 && iou(candidate, box) >= 0.7; attempt += 1) {
    scale = scale < 1 ? scale * 0.85 : scale * 1.15;
    w = box.w * scale;
    h = box.h * scale;
    candidate = clampBox(
      { x: centerX - w / 2, y: centerY - h / 2, w, h },
      bounds,
    );
  }

  return { box: candidate, label: clean.label, conf: clean.conf };
}

export function makeItems(anchors: Anchor[], seed: number, bounds: Box): Item[] {
  const random = mulberry32(seed);

  const items: Item[] = anchors.map((anchor, index) => {
    const clean: Shape = {
      box: { ...anchor.box },
      label: anchor.label,
      conf: 0.93 + random() * 0.06,
    };
    const fault: Item["fault"] = FAULT_ORDER[index] ?? "none";

    if (fault === "none") {
      return {
        id: anchor.id,
        kind: "anchor",
        noisy: { box: { ...clean.box }, label: clean.label, conf: clean.conf },
        clean,
        fault,
      };
    }

    if (fault === "flip") {
      const alternatives = FLIP_LABELS.filter((label) => label !== anchor.label);
      const label = alternatives[Math.floor(random() * alternatives.length)] ?? FLIP_LABELS[0];
      return {
        id: anchor.id,
        kind: "anchor",
        noisy: { box: { ...clean.box }, label, conf: 0.55 + random() * 0.2 },
        clean,
        fault,
      };
    }

    if (fault === "missing") {
      return { id: anchor.id, kind: "anchor", noisy: null, clean, fault };
    }

    const noisy = fault === "shift" ? shiftedShape(clean, random, bounds) : resizedShape(clean, random, bounds);
    return { id: anchor.id, kind: "anchor", noisy, clean, fault };
  });

  const first = items[0];
  if (first) {
    const source = first.noisy ?? first.clean;
    if (source) {
      const jitterX = (random() * 2 - 1) * 0.03 * source.box.w;
      const jitterY = (random() * 2 - 1) * 0.03 * source.box.h;
      items.push({
        id: `${first.id}-duplicate`,
        kind: "duplicate",
        noisy: {
          box: clampBox(
            {
              ...source.box,
              x: source.box.x + jitterX,
              y: source.box.y + jitterY,
            },
            bounds,
          ),
          label: source.label,
          conf: source.conf,
        },
        clean: null,
        fault: "duplicate",
      });
    }
  }

  return items;
}

export function easeOutCubic(t: number): number {
  const clamped = clamp(t, 0, 1);
  return 1 - (1 - clamped) ** 3;
}

export function frameFor(
  item: Item,
  progress: number,
): { shape: Shape; alpha: number } | null {
  const p = easeOutCubic(progress);

  if (item.noisy === null) {
    if (item.clean === null) return null;
    const alpha = p;
    if (alpha <= 0) return null;
    return {
      shape: {
        box: { ...item.clean.box },
        label: item.clean.label,
        conf: item.clean.conf,
      },
      alpha,
    };
  }

  if (item.clean === null) {
    const alpha = 1 - p;
    if (alpha <= 0) return null;
    return {
      shape: {
        box: { ...item.noisy.box },
        label: item.noisy.label,
        conf: item.noisy.conf,
      },
      alpha,
    };
  }

  const from = item.noisy;
  const to = item.clean;
  const useClean = progress >= 0.5;

  return {
    shape: {
      box: {
        x: from.box.x + (to.box.x - from.box.x) * p,
        y: from.box.y + (to.box.y - from.box.y) * p,
        w: from.box.w + (to.box.w - from.box.w) * p,
        h: from.box.h + (to.box.h - from.box.h) * p,
      },
      label: useClean ? to.label : from.label,
      conf: useClean ? to.conf : from.conf,
    },
    alpha: 1,
  };
}

export function countFaults(
  items: Item[],
): Record<Exclude<Item["fault"], "none">, number> {
  const counts = { shift: 0, resize: 0, flip: 0, missing: 0, duplicate: 0 };
  for (const item of items) {
    if (item.fault !== "none") counts[item.fault] += 1;
  }
  return counts;
}
