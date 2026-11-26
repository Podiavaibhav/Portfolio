import type { Project } from "@/content/schema";
import styles from "./StatTile.module.css";

export function StatTile({ stat }: { stat: Project["stats"][number] }) {
  return (
    <div className={styles.tile}>
      <p className={styles.value}>{stat.value}</p>
      <p className={styles.label}>{stat.label}</p>
      <p className={`mono ${styles.note}`}>{stat.note}</p>
    </div>
  );
}
