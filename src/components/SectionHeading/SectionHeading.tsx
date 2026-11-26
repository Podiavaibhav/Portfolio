import styles from "./SectionHeading.module.css";

export function SectionHeading({
  id,
  label,
  title,
  className,
}: {
  id: string;
  label: string;
  title: string;
  className?: string;
}) {
  return (
    <header className={`${styles.heading}${className ? ` ${className}` : ""}`}>
      <p className={`mono ${styles.label}`}>{label}</p>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
    </header>
  );
}
