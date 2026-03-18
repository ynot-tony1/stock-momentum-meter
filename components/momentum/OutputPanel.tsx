import {
  APP_CONTENT,
  METRIC_CARD_CONFIG,
  type MetricsResult,
} from "@/lib/momentum";
import MetricCard from "./MetricCard";
import VerdictPanel from "./VerdictPanel";
import styles from "./MomentumCalculator.module.css";

type OutputPanelProps = {
  result: MetricsResult;
};

export default function OutputPanel({ result }: OutputPanelProps) {
  if (result.error) {
    return (
      <section className={styles.panel}>
        <div className={styles.panelHeader}>
          <div>
            <h2 className={styles.panelTitle}>{APP_CONTENT.outputHeading}</h2>
            <p className={styles.panelSubtitle}>
              Your live momentum analysis will appear here.
            </p>
          </div>
        </div>

        <div className={styles.alert}>{result.error}</div>

        <div className={styles.emptyState}>
          <div className={styles.emptyStateTitle}>Waiting for valid inputs</div>
          <div className={styles.emptyStateText}>
            Fill in all required fields to generate the overall grade, metric
            breakdown, narrative read, and risk flags.
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.panel}>
      <div className={styles.panelHeader}>
        <div>
          <h2 className={styles.panelTitle}>{APP_CONTENT.outputHeading}</h2>
          <p className={styles.panelSubtitle}>
            A structured read on momentum quality, crowding, and risk.
          </p>
        </div>
      </div>

      <VerdictPanel
        overall={result.overall}
        setupBias={result.narrative.setupBias}
      />

      <div className={styles.sectionBlock}>
        <div className={styles.sectionHeadingRow}>
          <h3 className={styles.sectionTitle}>
            {APP_CONTENT.sectionTitles.sizeLiquidity}
          </h3>
        </div>

        <div className={styles.metricGrid}>
          <MetricCard
            title={APP_CONTENT.liquidityCards.dollarVolume.title}
            value={result.dollarVolumeFormatted}
            note={APP_CONTENT.liquidityCards.dollarVolume.note}
          />
          <MetricCard
            title={APP_CONTENT.liquidityCards.marketCap.title}
            value={result.marketCapFormatted}
            note={APP_CONTENT.liquidityCards.marketCap.note}
          />
        </div>
      </div>

      <div className={styles.sectionBlock}>
        <div className={styles.sectionHeadingRow}>
          <h3 className={styles.sectionTitle}>
            {APP_CONTENT.sectionTitles.momentumQuality}
          </h3>
        </div>

        <div className={styles.metricGrid}>
          {METRIC_CARD_CONFIG.map((item) => {
            const metric = result.metrics[item.key];
            const note =
              metric.grade === "—"
                ? metric.label
                : `${metric.grade} · ${metric.label}`;

            return (
              <MetricCard
                key={item.key}
                title={item.title}
                value={metric.formatted}
                note={note}
                badge={metric.grade !== "—" ? metric.grade : undefined}
                tone={metric.tone}
              />
            );
          })}
        </div>
      </div>

      <div className={styles.insightGrid}>
        <div className={styles.insightCard}>
          <h3 className={styles.sectionTitle}>
            {APP_CONTENT.sectionTitles.momentumRead}
          </h3>
          <p className={styles.insightText}>{result.narrative.summary}</p>
          <p className={styles.insightSubtext}>{result.narrative.traderNote}</p>
        </div>

        <div className={styles.insightCard}>
          <h3 className={styles.sectionTitle}>
            {APP_CONTENT.sectionTitles.riskFlags}
          </h3>

          {result.narrative.riskFlags.length > 0 ? (
            <ul className={styles.riskList}>
              {result.narrative.riskFlags.map((flag) => (
                <li key={flag}>{flag}</li>
              ))}
            </ul>
          ) : (
            <p className={styles.noRiskText}>
              No major risk flags are currently triggered by the rule set.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}