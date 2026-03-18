import { FORMULA_LINES } from "@/lib/momentum";
import styles from "./MomentumCalculator.module.css";

export default function FormulaPanel() {
  return (
    <div className={styles.formulaPanel}>
      <div className={styles.formulaHeader}>
        <h3 className={styles.formulaTitle}>How the model reads momentum</h3>
        <p className={styles.formulaSubtitle}>
          The calculator blends participation, extension, and crowding.
        </p>
      </div>

      <div className={styles.formulaGrid}>
        {FORMULA_LINES.map((line) => (
          <div key={line.label} className={styles.formulaCard}>
            <div className={styles.formulaCardLabel}>{line.label}</div>
            <div className={styles.formulaCardText}>{line.formula}</div>
          </div>
        ))}
      </div>
    </div>
  );
}