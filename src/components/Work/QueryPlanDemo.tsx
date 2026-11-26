"use client";

import { useState } from "react";
import { Switch } from "@/components/Switch/Switch";
import { barPercent, formatMs, speedup } from "@/lib/queryPlan";
import styles from "./QueryPlanDemo.module.css";

type BenchmarkRow = { query: string; beforeMs: number; afterMs: number };

export function QueryPlanDemo({ rows }: { rows: BenchmarkRow[] }) {
  const [indexOn, setIndexOn] = useState(false);

  if (rows.length === 0) return null;

  return (
    <div className={styles.demo}>
      <Switch
        checked={indexOn}
        onChange={setIndexOn}
        offLabel="Index off"
        onLabel="Index on"
        label="Show query plans with indexes enabled"
      />

      <ul className={styles.rows}>
        {rows.map((row) => {
          const ms = indexOn ? row.afterMs : row.beforeMs;
          return (
            <li key={row.query} className={styles.row}>
              <div className={styles.top}>
                <span className={styles.query}>{row.query}</span>
                <span className={`mono ${styles.node}`} data-on={indexOn}>
                  {indexOn ? "Index Scan" : "Seq Scan"}
                </span>
              </div>
              <div className={styles.barRow}>
                <span className={styles.track} aria-hidden="true">
                  <span
                    className={styles.bar}
                    style={{ width: `${barPercent(ms)}%` }}
                  />
                </span>
                <span className={`mono ${styles.time}`}>{formatMs(ms)}</span>
                {indexOn ? (
                  <span className={`mono ${styles.speedup}`}>
                    {speedup(row.beforeMs, row.afterMs).toFixed(1)}x
                  </span>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>

      <p className={`mono ${styles.caption}`}>
        Median runtimes from execution plans on synthetic data. Bar length uses a
        log scale.
      </p>
    </div>
  );
}
