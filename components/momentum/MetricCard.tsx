import styles from "./MomentumCalculator.module.css";

type MetricCardProps = {
  title: string;
  value: string;
  note: string;
  badge?: string;
  tone?: "cold" | "good" | "watch" | "risk" | "neutral";
};

export default function MetricCard({
  title,
  value,
  note,
  badge,
  tone = "neutral",
}: MetricCardProps) {
  const toneClass = styles[tone] ?? "";

  return (
    <div className={styles.metricCard}>
      <div className={styles.metricTopRow}>
        <div className={styles.metricTitle}>{title}</div>
        {badge ? (
          <span className={`${styles.metricBadge} ${toneClass}`}>{badge}</span>
        ) : null}
      </div>

      <div className={styles.metricValue}>{value}</div>
      <div className={styles.metricNote}>{note}</div>
    </div>
  );
}