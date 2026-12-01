"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/reducedMotion";
import { easeOutCubic, frameFor, makeItems, type Item } from "@/lib/detections";
import styles from "./HeroDetection.module.css";

const SEED = 20240611;
const PADDING = 8;
const CYCLE = 7200;
const ENTER = 950;
const ENTER_STAGGER = 110;
const MORPH_START = 2700;
const MORPH = 900;
const EXIT_START = 5900;
const EXIT = 950;
const EXIT_STAGGER = 60;

const DIRECTIONS = [
  { x: -1, y: 0 },
  { x: 1, y: 0 },
  { x: 0, y: -1 },
  { x: 0, y: 1 },
  { x: 1, y: 0.45 },
  { x: -1, y: 0.45 },
];

type Layout = {
  width: number;
  height: number;
  dpr: number;
  items: Item[];
  colors: {
    noisy: string;
    clean: string;
    info: string;
  };
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function HeroDetection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [supported, setSupported] = useState(true);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.closest<HTMLElement>("[data-hero]");
    if (!canvas || !hero) return;
    if (!canvas.getContext("2d")) {
      setSupported(false);
      return;
    }

    let timer: number | undefined;
    const measure = () => {
      const rect = hero.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const anchors = Array.from(
        hero.querySelectorAll<HTMLElement>("[data-detect]"),
      ).map((element, index) => {
        const box = element.getBoundingClientRect();
        const label = element.dataset.detect ?? `anchor-${index}`;
        return {
          id: label,
          label,
          box: {
            x: box.left - rect.left - PADDING,
            y: box.top - rect.top - PADDING,
            w: box.width + PADDING * 2,
            h: box.height + PADDING * 2,
          },
        };
      });
      const computed = getComputedStyle(hero);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      setLayout({
        width: rect.width,
        height: rect.height,
        dpr,
        items: makeItems(anchors, SEED, {
          x: 0,
          y: 0,
          w: rect.width,
          h: rect.height,
        }).filter((item) => item.kind !== "duplicate"),
        colors: {
          noisy: computed.getPropertyValue("--noisy").trim(),
          clean: computed.getPropertyValue("--clean").trim(),
          info: computed.getPropertyValue("--info").trim(),
        },
      });
    };

    measure();
    const debounced = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(measure, 100);
    };
    const observer = new ResizeObserver(debounced);
    observer.observe(hero);
    for (const element of Array.from(
      hero.querySelectorAll<HTMLElement>("[data-detect]"),
    )) {
      observer.observe(element);
    }
    window.addEventListener("resize", debounced);
    void document.fonts.ready.then(measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", debounced);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const hero = canvasRef.current?.closest<HTMLElement>("[data-hero]");
    if (!hero) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) setInView(entry.isIntersecting);
    });
    observer.observe(hero);
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || !layout || !supported) return;

    const { width, height, dpr, items, colors } = layout;
    const running = !reduced && inView && pageVisible;
    const start = performance.now();
    let frameId: number | null = null;

    const render = (elapsed: number) => {
      const time = running ? elapsed % CYCLE : MORPH_START + MORPH;

      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);
      context.lineWidth = 1.5;

      items.forEach((item, index) => {
        const frame = frameFor(item, clamp((time - MORPH_START) / MORPH, 0, 1));
        if (!frame) return;

        const { box } = frame.shape;
        const enter = easeOutCubic(
          clamp((time - index * ENTER_STAGGER) / ENTER, 0, 1),
        );
        const exit = easeOutCubic(
          clamp((time - EXIT_START - index * EXIT_STAGGER) / EXIT, 0, 1),
        );
        const alpha = frame.alpha * enter * (1 - exit);
        if (alpha <= 0) return;

        const direction = DIRECTIONS[index % DIRECTIONS.length];
        const travelX =
          direction.x * ((width + box.w + 160) / 2) * (1 - enter + exit);
        const travelY =
          direction.y * ((height + box.h + 160) / 2) * (1 - enter + exit);

        const tone =
          time - MORPH_START >= MORPH / 2
            ? colors.clean
            : item.fault === "none"
              ? colors.info
              : colors.noisy;

        const x = box.x + travelX;
        const y = box.y + travelY;
        const w = Math.max(0, box.w);
        const h = Math.max(0, box.h);

        context.globalAlpha = alpha;
        context.strokeStyle = tone;
        context.strokeRect(x + 0.75, y + 0.75, Math.max(0, w - 1.5), Math.max(0, h - 1.5));

        if (enter > 0.55) {
          const tick = Math.min(12, w * 0.18, h * 0.5);
          context.lineWidth = 2;
          context.beginPath();
          context.moveTo(x, y + tick);
          context.lineTo(x, y);
          context.lineTo(x + tick, y);
          context.moveTo(x + w - tick, y);
          context.lineTo(x + w, y);
          context.lineTo(x + w, y + tick);
          context.moveTo(x + w, y + h - tick);
          context.lineTo(x + w, y + h);
          context.lineTo(x + w - tick, y + h);
          context.moveTo(x + tick, y + h);
          context.lineTo(x, y + h);
          context.lineTo(x, y + h - tick);
          context.stroke();
          context.lineWidth = 1.5;

          context.font = '500 9px "JetBrains Mono", ui-monospace, monospace';
          context.fillStyle = tone;
          context.globalAlpha = alpha * 0.8;
          context.fillText(
            `${frame.shape.label.toUpperCase()} ${frame.shape.conf.toFixed(2)}`,
            x,
            Math.max(11, y - 6),
          );
        }
      });

      context.globalAlpha = 1;
    };

    const step = (now: number) => {
      render(now - start);
      frameId = requestAnimationFrame(step);
    };

    if (running) {
      frameId = requestAnimationFrame(step);
    } else {
      render(0);
    }

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, [layout, supported, reduced, inView, pageVisible]);

  return (
    <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
  );
}
