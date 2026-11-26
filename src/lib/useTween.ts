"use client";

import { useEffect, useRef, useState } from "react";

export function useTween(target: number, duration = 700, enabled = true): number {
  const [value, setValue] = useState(target);
  const valueRef = useRef(target);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      valueRef.current = target;
      frameRef.current = requestAnimationFrame(() => setValue(target));
      return () => {
        if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      };
    }

    const from = valueRef.current;
    if (from === target) {
      frameRef.current = requestAnimationFrame(() => setValue(target));
      return () => {
        if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      };
    }

    const start = performance.now();
    const step = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const next = from + (target - from) * elapsed;
      valueRef.current = next;
      setValue(next);
      if (elapsed < 1) {
        frameRef.current = requestAnimationFrame(step);
      } else {
        valueRef.current = target;
        frameRef.current = null;
      }
    };

    frameRef.current = requestAnimationFrame(step);
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    };
  }, [target, duration, enabled]);

  return value;
}
