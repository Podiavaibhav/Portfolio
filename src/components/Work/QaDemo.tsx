"use client";

import { useState } from "react";
import type { Project } from "@/content/schema";
import {
  countFaults,
  frameFor,
  makeItems,
  type Anchor,
} from "@/lib/detections";
import { usePrefersReducedMotion } from "@/lib/reducedMotion";
import { useTween } from "@/lib/useTween";
import styles from "./QaDemo.module.css";

const BOUNDS = { x: 0, y: 0, w: 640, h: 360 };

const OBJECTS = [
  { id: "A", x: 64, y: 58, w: 132, h: 96, tone: "one" },
  { id: "B", x: 258, y: 84, w: 150, h: 86, tone: "two" },
  { id: "C", x: 468, y: 52, w: 108, h: 112, tone: "three" },
  { id: "D", x: 126, y: 224, w: 160, h: 84, tone: "four" },
] as const;

const ANCHORS: Anchor[] = OBJECTS.map((object) => ({
  id: object.id,
  label: object.id,
  box: { x: object.x, y: object.y, w: object.w, h: object.h },
}));

// The generated "missing" annotation leaves one object with no box at all, which
// reads as a rendering fault next to the other three. Give it a loose raw box that
// tightens up in the cleaned state instead.
const ITEMS = makeItems(ANCHORS, 88123, BOUNDS)
  .filter((item) => item.kind !== "duplicate")
  .map((item) => {
    if (item.fault !== "missing" || !item.clean) return item;
    const { box } = item.clean;
    return {
      ...item,
      fault: "resize" as const,
      noisy: {
        box: {
          x: box.x - 22,
          y: box.y - 14,
          w: box.w + 40,
          h: box.h + 26,
        },
        label: item.clean.label,
        conf: item.clean.conf,
      },
    };
  });

type MapResults = NonNullable<Project["mapResults"]>;

function MapChart({ results }: { results: MapResults }) {
  const rows: Array<[string, number]> = [
    ["Original", results.original],
    ["Noisy", results.noisy],
    ["Cleaned", results.cleaned],
  ];

  return (
    <figure className={styles.map}>
      <figcaption className={`mono ${styles.mapCaption}`}>
        mAP50 on the original validation set.
      </figcaption>
      <ul className={styles.mapRows}>
        {rows.map(([label, value]) => (
          <li key={label} className={styles.mapRow}>
            <span className={styles.mapLabel}>{label}</span>
            <span className={styles.mapTrack} aria-hidden="true">
              <span
                className={styles.mapBar}
                style={{ width: `${Math.max(0, Math.min(1, value)) * 100}%` }}
              />
            </span>
            <span className={`mono ${styles.mapValue}`}>{value.toFixed(3)}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function QaDemo({ mapResults }: { mapResults: Project["mapResults"] }) {
  const [isClean, setIsClean] = useState(false);
  const reduced = usePrefersReducedMotion();
  const progress = useTween(isClean ? 1 : 0, 650, !reduced);

  const counts = countFaults(ITEMS);
  const summary = [
    counts.shift > 0 ? `${counts.shift} box shifted` : null,
    counts.flip > 0 ? `${counts.flip} class flipped` : null,
    counts.resize > 0 ? `${counts.resize} box resized` : null,
    counts.missing > 0 ? `${counts.missing} box missing` : null,
    counts.duplicate > 0 ? `${counts.duplicate} duplicate` : null,
  ].filter((entry): entry is string => entry !== null);

  return (
    <div className={styles.demo}>
      <svg
        viewBox="0 0 640 360"
        className={styles.stage}
        role="img"
        aria-label="Illustration of noisy and corrected bounding boxes on generated shapes"
      >
        {OBJECTS.map((object) => (
          <g key={object.id}>
            <rect
              className={`${styles.object} ${styles[object.tone]}`}
              x={object.x}
              y={object.y}
              width={object.w}
              height={object.h}
              rx={4}
            />
            <text
              className={styles.objectLabel}
              x={object.x + object.w / 2}
              y={object.y + object.h / 2}
              textAnchor="middle"
              dominantBaseline="middle"
            >
              {object.id}
            </text>
          </g>
        ))}

        {ITEMS.map((item) => {
          const frame = frameFor(item, progress);
          if (!frame) return null;
          const tone =
            progress >= 0.5
              ? styles.clean
              : item.fault === "none"
                ? styles.info
                : styles.noisy;
          const { x, y, w, h } = frame.shape.box;

          return (
            <g key={item.id} opacity={frame.alpha} className={tone}>
              <rect
                className={styles.detection}
                x={x}
                y={y}
                width={w}
                height={h}
              />
              <text
                className={styles.detectionLabel}
                x={x}
                y={Math.max(y - 5, 9)}
              >
                {frame.shape.label} {frame.shape.conf.toFixed(2)}
              </text>
            </g>
          );
        })}
      </svg>

      <div className={styles.controls}>
        <div
          className={styles.segmented}
          role="radiogroup"
          aria-label="Detection state"
        >
          <label className={styles.option}>
            <input
              type="radio"
              name="qa-demo-state"
              value="raw"
              checked={!isClean}
              onChange={() => setIsClean(false)}
            />
            <span className="mono">Raw labels</span>
          </label>
          <label className={styles.option}>
            <input
              type="radio"
              name="qa-demo-state"
              value="clean"
              checked={isClean}
              onChange={() => setIsClean(true)}
            />
            <span className="mono">Cleaned</span>
          </label>
        </div>

        <ul className={styles.summary}>
          {summary.map((entry) => (
            <li key={entry}>{entry}</li>
          ))}
        </ul>

        <p className={`mono ${styles.caption}`}>
          Illustration with generated shapes. Not real data.
        </p>
      </div>

      {mapResults ? <MapChart results={mapResults} /> : null}
    </div>
  );
}
