import { APP_CONTENT, type OverallResult } from "@/lib/momentum";
import styles from "./MomentumCalculator.module.css";

type VerdictPanelProps = {
  overall: OverallResult;
  setupBias: string;
};

export default function VerdictPanel({
  overall,
  setupBias,
}: VerdictPanelProps) {
  const toneClass = styles[overall.tone] ?? "";

  return (
    <div className={styles.verdictPanel}>
      <div className={styles.verdictMeta}>
        <span className={styles.verdictEyebrow}>
          {APP_CONTENT.sectionTitles.overallMomentumGrade}
        </span>
      </div>

      <div className={styles.verdictMain}>
        <div className={`${styles.verdictGrade} ${toneClass}`}>
          {overall.grade}
        </div>

        <div className={styles.verdictCopy}>
          <h3 className={styles.verdictHeadline}>{setupBias}</h3>
          <p className={styles.verdictSubline}>
            {APP_CONTENT.compositeScoreLabel}: {overall.score?.toFixed(1) ?? "—"}{" "}
            / 100 · {overall.label}
          </p>
        </div>
      </div>
    </div>
  );
}