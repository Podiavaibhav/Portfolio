"use client";

import { useEffect, useRef } from "react";
import styles from "./NeuralField.module.css";

type Node = { x: number; y: number; vx: number; vy: number; r: number };

const MAX_NODES = 44;
const LINK_DISTANCE = 168;

export function NeuralField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const colors = { line: "#252932", node: "#a0a6b1", signal: "#c8ff3e" };
    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: Node[] = [];
    let raf = 0;
    let inView = true;
    let visible = true;

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const count = Math.min(
        MAX_NODES,
        Math.max(14, Math.round((width * height) / 46000)),
      );
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        r: 0.9 + Math.random() * 1.1,
      }));
    };

    const draw = (time: number) => {
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);
      context.lineWidth = 1;

      for (const node of nodes) {
        if (!reduced) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }
      }

      for (let a = 0; a < nodes.length; a += 1) {
        for (let b = a + 1; b < nodes.length; b += 1) {
          const first = nodes[a];
          const second = nodes[b];
          const dx = first.x - second.x;
          const dy = first.y - second.y;
          const distance = Math.hypot(dx, dy);
          if (distance > LINK_DISTANCE) continue;

          const strength = 1 - distance / LINK_DISTANCE;
          context.strokeStyle = colors.line;
          context.globalAlpha = strength * 0.55;
          context.beginPath();
          context.moveTo(first.x, first.y);
          context.lineTo(second.x, second.y);
          context.stroke();

          if ((a * 7 + b) % 5 === 0) {
            const phase = reduced ? 0.5 : (time * 0.00009 + (a + b) * 0.13) % 1;
            const x = first.x + (second.x - first.x) * phase;
            const y = first.y + (second.y - first.y) * phase;
            context.globalAlpha = strength * 0.9;
            context.fillStyle = colors.signal;
            context.fillRect(x - 1, y - 1, 2.4, 2.4);
          }
        }
      }

      context.fillStyle = colors.node;
      for (const node of nodes) {
        context.globalAlpha = 0.5;
        context.fillRect(node.x - node.r / 2, node.y - node.r / 2, node.r, node.r);
      }
      context.globalAlpha = 1;
    };

    build();

    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };

    if (reduced) {
      draw(0);
    } else {
      raf = requestAnimationFrame(loop);
    }

    const onResize = () => {
      build();
      if (reduced) draw(0);
    };
    const onVisibility = () => {
      visible = !document.hidden;
      if (visible && !reduced && inView) raf = requestAnimationFrame(loop);
    };
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) inView = entry.isIntersecting;
    });
    observer.observe(canvas);

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.field} aria-hidden="true" />;
}
