"use client";

import { useEffect, useRef } from "react";
import type { ProjectDetail } from "@/content/schema";
import styles from "./ProjectMotion.module.css";

type Variant = ProjectDetail["motion"];

type Scene = {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  t: number;
  colors: {
    ink: string;
    line: string;
    muted: string;
    clean: string;
    noisy: string;
    info: string;
  };
};

const MONO = '500 9px "JetBrains Mono", ui-monospace, monospace';

const PALETTE = ["#0c1717", "#63680f", "#b7b53d", "#066996", "#a80629"];

function clamp(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function ease(value: number): number {
  const t = clamp(value);
  return 1 - (1 - t) ** 3;
}

function lerp(from: number, to: number, t: number): number {
  return from + (to - from) * t;
}

function label(scene: Scene, text: string, x: number, y: number, color: string) {
  scene.ctx.font = MONO;
  scene.ctx.fillStyle = color;
  scene.ctx.globalAlpha = 0.75;
  scene.ctx.fillText(text, x, y);
  scene.ctx.globalAlpha = 1;
}

function drawAgent(scene: Scene) {
  const { ctx, w, h, t, colors } = scene;
  const lanes = 5;
  const leftX = w * 0.06;
  const leftW = w * 0.14;
  const midX = w * 0.42;
  const midW = w * 0.16;
  const rightX = w * 0.82;
  const rightW = w * 0.12;

  ctx.strokeStyle = colors.line;
  ctx.lineWidth = 1;
  ctx.strokeRect(leftX, h * 0.42, leftW, h * 0.16);
  label(scene, "PROMPT", leftX + 7, h * 0.42 + 14, colors.muted);

  const laneY = (index: number) =>
    h * 0.22 + (index / (lanes - 1)) * h * 0.56;

  for (let index = 0; index < lanes; index += 1) {
    const y = laneY(index);
    const failed = index === 1 || index === 3;
    const repaired = failed && t > 0.72;
    const boxColor = failed && t < 0.72 ? colors.noisy : repaired ? colors.clean : colors.line;
    ctx.strokeStyle = boxColor;
    ctx.strokeRect(midX, y, midW, 26);
    label(scene, `C${index}`, midX + 7, y + 17, boxColor === colors.line ? colors.muted : boxColor);

    const first = ease(clamp(t * 2.4 - index * 0.06));
    const second = ease(clamp(t * 2.4 - 1.1 - index * 0.06));
    for (const [progress, fromX, toX] of [
      [first, leftX + leftW, midX],
      [second, midX + midW, rightX],
    ] as const) {
      if (progress <= 0 || progress >= 1) continue;
      const fromY = progress === first ? h * 0.5 : y + 13;
      const toY = progress === first ? y + 13 : h * 0.5;
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = failed && !repaired ? colors.noisy : colors.info;
      ctx.fillRect(lerp(fromX, toX, progress) - 1.2, lerp(fromY, toY, progress) - 1.2, 2.4, 2.4);
      ctx.globalAlpha = 1;
    }
  }

  ctx.strokeStyle = colors.clean;
  ctx.strokeRect(rightX, h * 0.42, rightW, h * 0.16);
  label(scene, "SQL", rightX + 7, h * 0.42 + 14, colors.clean);

  const agreement = ease(clamp((t - 0.45) / 0.5)) * 0.6;
  const trackX = w * 0.06;
  const trackW = w * 0.5;
  const trackY = h * 0.84;
  ctx.strokeStyle = colors.line;
  ctx.strokeRect(trackX, trackY, trackW, 4);
  ctx.fillStyle = agreement >= 0.6 ? colors.clean : colors.noisy;
  ctx.fillRect(trackX, trackY, trackW * agreement, 4);
  label(
    scene,
    `VOTE ${agreement.toFixed(2)}${agreement >= 0.6 ? " · LOCAL" : " · CASCADE"}`,
    trackX,
    trackY - 7,
    agreement >= 0.6 ? colors.clean : colors.muted,
  );
}

function drawDetect(scene: Scene) {
  const { ctx, w, h, t, colors } = scene;
  const cells = [
    { x: 0.1, y: 0.16, size: 0.22 },
    { x: 0.4, y: 0.16, size: 0.26 },
    { x: 0.1, y: 0.56, size: 0.26 },
    { x: 0.42, y: 0.52, size: 0.22 },
  ];

  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 7; col += 1) {
      ctx.globalAlpha = 0.35;
      ctx.strokeStyle = colors.line;
      ctx.strokeRect(w * (0.06 + col * 0.13), h * (0.1 + row * 0.21), w * 0.12, h * 0.17);
    }
  }
  ctx.globalAlpha = 1;

  const scan = (t * 1.3) % 1;
  ctx.strokeStyle = colors.info;
  ctx.globalAlpha = 0.5;
  ctx.beginPath();
  ctx.moveTo(0, h * scan);
  ctx.lineTo(w, h * scan);
  ctx.stroke();
  ctx.globalAlpha = 1;

  cells.forEach((cell, index) => {
    const isTrue = { x: w * cell.x, y: h * cell.y, w: w * cell.size, h: h * cell.size * 0.8 };
    ctx.strokeStyle = colors.line;
    ctx.setLineDash([3, 3]);
    ctx.strokeRect(isTrue.x, isTrue.y, isTrue.w, isTrue.h);
    ctx.setLineDash([]);

    const local = ease(clamp((t - index * 0.08) * 1.6));
    const drift = (1 - local) * (index % 2 === 0 ? 1 : -1);
    const noisyX = isTrue.x + drift * 16;
    const noisyY = isTrue.y - drift * 12;

    if (local < 0.55) {
      ctx.strokeStyle = colors.noisy;
      ctx.strokeRect(noisyX, noisyY, isTrue.w * 1.08, isTrue.h * 0.92);
    }
    if (local > 0.2) {
      ctx.strokeStyle = colors.clean;
      ctx.strokeRect(isTrue.x, isTrue.y, isTrue.w, isTrue.h);
      ctx.fillStyle = colors.clean;
      ctx.globalAlpha = 0.85;
      ctx.fillRect(isTrue.x, isTrue.y - 1, Math.max(0, isTrue.w * ease((local - 0.2) / 0.6)), 1.5);
      ctx.globalAlpha = 1;
      label(
        scene,
        `${(0.82 + index * 0.04).toFixed(2)} ${local > 0.55 ? "FIXED" : "FLAG"}`,
        isTrue.x,
        isTrue.y - 5,
        local > 0.55 ? colors.clean : colors.noisy,
      );
    }
  });
}

function drawWarehouse(scene: Scene) {
  const { ctx, w, h, t, colors } = scene;
  const dims = ["date", "product", "customer"];
  const boxY = h * 0.1;

  dims.forEach((name, index) => {
    const x = w * (0.06 + index * 0.18);
    ctx.strokeStyle = colors.line;
    ctx.strokeRect(x, boxY, w * 0.14, h * 0.16);
    label(scene, name.toUpperCase(), x + 7, boxY + 15, colors.muted);
    ctx.strokeStyle = colors.info;
    ctx.globalAlpha = 0.5 + 0.4 * Math.sin(t * 6 + index);
    ctx.beginPath();
    ctx.moveTo(x + w * 0.07, boxY + h * 0.16);
    ctx.lineTo(w * 0.3 + index * 6, h * 0.44);
    ctx.stroke();
    ctx.globalAlpha = 1;
  });

  const gridX = w * 0.3;
  const gridY = h * 0.44;
  const cols = 12;
  const rows = 3;
  const cellW = (w * 0.36) / cols;
  const cellH = (h * 0.34) / rows;
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const filled = clamp(t * 2 - (row * cols + col) * 0.02);
      ctx.strokeStyle = colors.line;
      ctx.globalAlpha = 0.7;
      ctx.strokeRect(gridX + col * cellW, gridY + row * cellH, cellW - 1, cellH - 1);
      if (filled > 0) {
        ctx.fillStyle = colors.muted;
        ctx.globalAlpha = 0.14;
        ctx.fillRect(gridX + col * cellW, gridY + row * cellH, (cellW - 1) * filled, cellH - 1);
      }
      ctx.globalAlpha = 1;
    }
  }

  const probeX = gridX + cellW * 4;
  ctx.strokeStyle = colors.clean;
  ctx.globalAlpha = 0.9;
  ctx.strokeRect(probeX, gridY + cellH, cellW - 1, cellH - 1);
  ctx.globalAlpha = 1;
  label(scene, "INDEX PROBE", probeX, gridY + cellH - 6, colors.clean);

  const bars = [
    { name: "b01", value: 0.95 },
    { name: "b03", value: 0.68 },
    { name: "b02", value: 0.12 },
  ];
  const baseY = h * 0.9;
  bars.forEach((bar, index) => {
    const x = w * 0.75 + index * w * 0.075;
    const grow = ease(clamp(t * 1.6 - index * 0.15));
    ctx.fillStyle = index === 2 ? colors.noisy : colors.clean;
    ctx.globalAlpha = 0.75;
    ctx.fillRect(x, baseY - (h * 0.4) * bar.value * grow, w * 0.045, (h * 0.4) * bar.value * grow);
    ctx.globalAlpha = 1;
    label(scene, bar.name, x, baseY + 12, colors.muted);
  });
  ctx.strokeStyle = colors.line;
  ctx.beginPath();
  ctx.moveTo(w * 0.72, baseY);
  ctx.lineTo(w * 0.96, baseY);
  ctx.stroke();
}

function drawRl(scene: Scene) {
  const { ctx, w, h, t, colors } = scene;
  const left = w * 0.08;
  const right = w * 0.88;
  const top = h * 0.12;
  const bottom = h * 0.82;

  ctx.strokeStyle = colors.line;
  ctx.beginPath();
  ctx.moveTo(left, top);
  ctx.lineTo(left, bottom);
  ctx.lineTo(right, bottom);
  ctx.stroke();
  label(scene, "AVG REWARD", left + 4, top - 4, colors.muted);
  label(scene, "EPISODES 0-500", right - 74, bottom + 14, colors.muted);

  const curves = [
    { eps: "0.1", level: 0.92, color: colors.clean, phase: 0.4 },
    { eps: "0.05", level: 0.8, color: colors.info, phase: 1.6 },
    { eps: "0.3", level: 0.62, color: colors.noisy, phase: 2.4 },
  ];

  curves.forEach((curve) => {
    const reveal = ease(clamp((t - curve.phase * 0.08) * 1.5));
    ctx.beginPath();
    ctx.strokeStyle = curve.color;
    ctx.lineWidth = 1.4;
    const steps = 70;
    for (let step = 0; step <= steps; step += 1) {
      const progress = (step / steps) * reveal;
      const x = lerp(left, right, progress);
      const baseline = 1 - Math.exp(-3.4 * progress);
      const wobble = Math.sin(progress * 14 + curve.phase) * 0.035 * (1 - progress * 0.5);
      const y = bottom - (bottom - top) * curve.level * clamp(baseline + wobble);
      if (step === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    const tipX = lerp(left, right, reveal);
    const tipBase = 1 - Math.exp(-3.4 * reveal);
    const tipY = bottom - (bottom - top) * curve.level * clamp(tipBase);
    ctx.fillStyle = curve.color;
    ctx.beginPath();
    ctx.arc(tipX, tipY, 2.4, 0, Math.PI * 2);
    ctx.fill();
    label(scene, `e=${curve.eps}`, Math.min(tipX + 6, w - 38), tipY - 6, curve.color);
  });

  ctx.lineWidth = 1;
}

function drawMusic(scene: Scene) {
  const { ctx, w, h, colors } = scene;
  const phase = scene.t * Math.PI * 2;

  // Song library with one row playing.
  const listX = w * 0.05;
  const listW = w * 0.47;
  label(scene, "LIBRARY", listX, h * 0.12, colors.muted);

  const tracks = [
    { time: "4:12" },
    { time: "3:48" },
    { time: "5:06" },
    { time: "3:22" },
  ];
  const rowH = h * 0.15;

  tracks.forEach((track, index) => {
    const y = h * 0.24 + index * rowH;
    const playing = index === 1;

    if (playing) {
      ctx.fillStyle = colors.clean;
      ctx.globalAlpha = 0.07;
      ctx.fillRect(listX - 8, y - rowH * 0.42, listW + 16, rowH * 0.84);
      ctx.globalAlpha = 1;
      ctx.fillRect(listX - 8, y - rowH * 0.42, 2, rowH * 0.84);
    }

    label(
      scene,
      String(index + 1).padStart(2, "0"),
      listX,
      y,
      playing ? colors.clean : colors.muted,
    );

    ctx.fillStyle = playing ? colors.clean : colors.muted;
    ctx.globalAlpha = playing ? 0.85 : 0.3;
    ctx.fillRect(listX + w * 0.045, y - 6, listW * (0.5 - index * 0.05), 3);
    ctx.globalAlpha = 1;

    label(scene, track.time, listX + listW - w * 0.06, y, colors.muted);

    if (playing) {
      for (let bar = 0; bar < 3; bar += 1) {
        const amp = 2.5 + Math.abs(Math.sin(phase * 3 + bar * 1.1)) * h * 0.05;
        ctx.fillStyle = colors.clean;
        ctx.fillRect(listX + listW - w * 0.17 + bar * 4, y - amp, 2, amp);
      }
    }
  });

  label(scene, "QUEUE 12", listX, h * 0.93, colors.muted);

  // Player card: spinning record, track text, transport and progress.
  const cardX = w * 0.61;
  const cardW = w * 0.34;
  const cardY = h * 0.1;
  const cardH = h * 0.8;
  ctx.strokeStyle = colors.line;
  ctx.strokeRect(cardX, cardY, cardW, cardH);

  const artSize = Math.min(cardW * 0.62, cardH * 0.36);
  const cx = cardX + cardW / 2;
  const cy = cardY + h * 0.05 + artSize / 2;
  const radius = artSize / 2;

  ctx.strokeStyle = colors.clean;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, phase, phase + Math.PI * 1.55);
  ctx.stroke();
  ctx.lineWidth = 1;

  for (let ring = 1; ring <= 3; ring += 1) {
    ctx.strokeStyle = colors.line;
    ctx.beginPath();
    ctx.arc(cx, cy, (radius * ring) / 4, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.fillStyle = colors.clean;
  ctx.beginPath();
  ctx.arc(cx, cy, Math.max(1.6, radius * 0.1), 0, Math.PI * 2);
  ctx.fill();

  const textX = cardX + cardW * 0.12;
  const textY = cardY + h * 0.05 + artSize + h * 0.06;
  ctx.fillStyle = colors.ink;
  ctx.globalAlpha = 0.85;
  ctx.fillRect(textX, textY, cardW * 0.56, 3);
  ctx.fillStyle = colors.muted;
  ctx.globalAlpha = 0.4;
  ctx.fillRect(textX, textY + 8, cardW * 0.36, 2.5);
  ctx.globalAlpha = 1;

  const transportY = textY + h * 0.09;
  ctx.fillStyle = colors.clean;
  ctx.beginPath();
  ctx.moveTo(textX, transportY - 5);
  ctx.lineTo(textX + 8, transportY);
  ctx.lineTo(textX, transportY + 5);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = colors.muted;
  ctx.beginPath();
  ctx.moveTo(textX + 16, transportY - 4);
  ctx.lineTo(textX + 16, transportY + 4);
  ctx.moveTo(textX + 20, transportY - 4);
  ctx.lineTo(textX + 20, transportY + 4);
  ctx.stroke();

  const barX = cardX + cardW * 0.1;
  const barW = cardW * 0.8;
  const barY = cardY + cardH - h * 0.09;
  const progress = (scene.t * 1.6) % 1;
  ctx.fillStyle = colors.line;
  ctx.fillRect(barX, barY, barW, 2);
  ctx.fillStyle = colors.clean;
  ctx.fillRect(barX, barY, barW * progress, 2);
  ctx.beginPath();
  ctx.arc(barX + barW * progress, barY + 1, 2.6, 0, Math.PI * 2);
  ctx.fill();
  label(scene, "0:00", barX, barY + 13, colors.muted);
  label(scene, "3:48", barX + barW - w * 0.035, barY + 13, colors.muted);
}

function drawColor(scene: Scene) {
  const { ctx, w, h, t, colors } = scene;
  const cols = 16;
  const rows = 6;
  const gridW = w * 0.72;
  const gridH = h * 0.44;
  const startX = w * 0.14;
  const startY = h * 0.1;
  const cellW = gridW / cols;
  const cellH = gridH / rows;

  const converge = ease(clamp(t * 1.2));
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const noise = (Math.sin(col * 1.7 + row * 2.3) + 1) / 2;
      const target = PALETTE[Math.floor(noise * PALETTE.length) % PALETTE.length];
      ctx.fillStyle = target;
      ctx.globalAlpha = 0.12 + converge * 0.7;
      ctx.fillRect(
        startX + col * cellW,
        startY + row * cellH,
        cellW - 1,
        cellH - 1,
      );
    }
  }
  ctx.globalAlpha = 1;

  const shares = [0.4501, 0.1838, 0.1463, 0.1459, 0.0738];
  let cursor = startX;
  const barY = h * 0.72;
  shares.forEach((share, index) => {
    const width = gridW * share;
    ctx.fillStyle = PALETTE[index];
    ctx.fillRect(cursor, barY, Math.max(0, width - 2), h * 0.1);
    label(scene, share.toFixed(2), cursor + 3, barY + h * 0.1 + 12, colors.muted);
    cursor += width;
  });

  ctx.strokeStyle = colors.line;
  ctx.strokeRect(startX, barY, gridW, h * 0.1);
}

function drawAdtech(scene: Scene) {
  const { ctx, w, h, t, colors } = scene;

  const srcX = w * 0.05;
  const srcW = w * 0.16;
  ctx.strokeStyle = colors.line;
  ctx.strokeRect(srcX, h * 0.34, srcW, h * 0.3);
  label(scene, "EVENTS", srcX + 6, h * 0.34 + 15, colors.muted);
  ["IMPRESSION", "CLICK", "CONVERSION"].forEach((kind, index) => {
    label(
      scene,
      kind,
      srcX + 6,
      h * 0.34 + 31 + index * 12,
      index === 2 ? colors.clean : colors.muted,
    );
  });

  const apiX = w * 0.26;
  ctx.strokeStyle = colors.info;
  ctx.strokeRect(apiX, h * 0.34, w * 0.14, h * 0.3);
  label(scene, "ASP.NET", apiX + 6, h * 0.34 + 15, colors.info);
  label(scene, ".NET 10", apiX + 6, h * 0.34 + 27, colors.muted);

  const qX = w * 0.45;
  const qW = w * 0.13;
  ctx.strokeStyle = colors.line;
  ctx.strokeRect(qX, h * 0.34, qW, h * 0.3);
  label(scene, "RABBITMQ", qX + 6, h * 0.34 + 15, colors.clean);
  for (let index = 0; index < 5; index += 1) {
    const filled = ease(clamp(t * 1.8 - index * 0.14));
    ctx.fillStyle = colors.clean;
    ctx.globalAlpha = 0.16 + 0.5 * filled;
    ctx.fillRect(qX + 6, h * 0.34 + 26 + index * 9, (qW - 12) * filled, 4);
  }
  ctx.globalAlpha = 1;

  const workerX = w * 0.63;
  ctx.strokeStyle = colors.line;
  ctx.strokeRect(workerX, h * 0.34, w * 0.12, h * 0.3);
  label(scene, "WORKER", workerX + 6, h * 0.34 + 15, colors.muted);
  label(scene, "DEDUPE", workerX + 6, h * 0.34 + 27, colors.clean);
  label(scene, "+ RETRY", workerX + 6, h * 0.34 + 39, colors.muted);

  for (let index = 0; index < 5; index += 1) {
    const progress = (t * 1.3 + index * 0.19) % 1;
    const x = lerp(srcX + srcW, workerX + w * 0.12, progress);
    const y = h * 0.49 + Math.sin(progress * Math.PI * 3 + index) * h * 0.03;
    ctx.fillStyle = index % 2 === 0 ? colors.info : colors.clean;
    ctx.globalAlpha = 0.9;
    ctx.fillRect(x, y, 2.4, 2.4);
    ctx.globalAlpha = 1;
  }

  const baseY = h * 0.9;
  const channels = [
    { name: "SEARCH", value: 0.86 },
    { name: "SOCIAL", value: 0.58 },
    { name: "DISPLAY", value: 0.3 },
  ];
  channels.forEach((channel, index) => {
    const x = w * 0.69 + index * w * 0.09;
    const grow = ease(clamp(t * 1.6 - index * 0.14));
    ctx.fillStyle = index === 2 ? colors.noisy : colors.clean;
    ctx.globalAlpha = 0.7;
    ctx.fillRect(
      x,
      baseY - h * 0.26 * channel.value * grow,
      w * 0.05,
      h * 0.26 * channel.value * grow,
    );
    ctx.globalAlpha = 1;
    label(scene, channel.name, x, baseY + 13, colors.muted);
  });

  ctx.strokeStyle = colors.line;
  ctx.beginPath();
  ctx.moveTo(w * 0.67, baseY);
  ctx.lineTo(w * 0.96, baseY);
  ctx.stroke();
  label(scene, "ROAS BY CHANNEL", w * 0.67, h * 0.6, colors.muted);
}

const SCENES: Record<Variant, (scene: Scene) => void> = {
  agent: drawAgent,
  detect: drawDetect,
  warehouse: drawWarehouse,
  rl: drawRl,
  music: drawMusic,
  color: drawColor,
  adtech: drawAdtech,
};

export function ProjectMotion({ variant }: { variant: Variant }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const computed = getComputedStyle(document.documentElement);
    const colors = {
      ink: computed.getPropertyValue("--text").trim() || "#edeef0",
      line: computed.getPropertyValue("--border").trim() || "#252932",
      muted: computed.getPropertyValue("--text-muted").trim() || "#a0a6b1",
      clean: computed.getPropertyValue("--clean").trim() || "#c8ff3e",
      noisy: computed.getPropertyValue("--noisy").trim() || "#ff5c7a",
      info: computed.getPropertyValue("--info").trim() || "#6bd6ff",
    };

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let inView = true;
    let start = performance.now();

    const measure = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    const render = (time: number) => {
      if (width === 0 || height === 0) return;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);
      const t = reduced ? 0.62 : (time % 8200) / 8200;
      SCENES[variant]({ ctx: context, w: width, h: height, t, colors });
    };

    const loop = (now: number) => {
      render(now - start);
      raf = requestAnimationFrame(loop);
    };

    measure();
    if (reduced) render(0);
    else raf = requestAnimationFrame(loop);

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const nowInView = entry.isIntersecting;
        if (nowInView === inView) continue;
        inView = nowInView;
        if (reduced) return;
        if (inView) {
          start = performance.now() - 2000;
          raf = requestAnimationFrame(loop);
        } else {
          cancelAnimationFrame(raf);
        }
      }
    });
    observer.observe(canvas);

    const onResize = () => {
      measure();
      if (reduced) render(0);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [variant]);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
