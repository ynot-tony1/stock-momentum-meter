import {
    EMPTY_STATE_CONTENT,
    METRIC_WEIGHTS,
    SYSTEM_LABELS,
    VALIDATION_MESSAGES,
  } from "./config";
  import { formatCurrency, formatPercent, round1 } from "./formatting";
  import {
    gradeFloatRotation,
    gradeOverall,
    gradeStretch,
    gradeTurnover,
    gradeVWAPExtension,
  } from "./grading";
  import { buildNarrative, buildRiskFlags } from "./narrative";
  import { parseInputs } from "./parsing";
  import type {
    Inputs,
    MetricKey,
    MetricValueResult,
    MetricsResult,
    ParsedInputs,
  } from "./types";
  
  function weightedAverage(
    values: Array<{ score: number | null; weight: number }>
  ): number | null {
    const valid = values.filter(
      (item): item is { score: number; weight: number } =>
        item.score !== null && Number.isFinite(item.score)
    );
  
    if (valid.length === 0) return null;
  
    const totalWeight = valid.reduce((sum, item) => sum + item.weight, 0);
    const weightedSum = valid.reduce(
      (sum, item) => sum + item.score * item.weight,
      0
    );
  
    return weightedSum / totalWeight;
  }
  
  function emptyMetric(
    label: string = SYSTEM_LABELS.emptyDisplay
  ): MetricValueResult {
    return {
      raw: null,
      formatted: SYSTEM_LABELS.emptyDisplay,
      grade: SYSTEM_LABELS.emptyDisplay,
      label,
      score: null,
      tone: "neutral",
    };
  }
  
  function emptyResult(error: string): MetricsResult {
    return {
      error,
      dollarVolume: null,
      marketCap: null,
      dollarVolumeFormatted: SYSTEM_LABELS.emptyDisplay,
      marketCapFormatted: SYSTEM_LABELS.emptyDisplay,
      metrics: {
        stretch: emptyMetric(),
        vwapExtension: emptyMetric(),
        turnover: emptyMetric(),
        floatRotation: emptyMetric(SYSTEM_LABELS.freeFloatNotProvided),
      },
      overall: {
        grade: SYSTEM_LABELS.emptyDisplay,
        label: SYSTEM_LABELS.emptyDisplay,
        score: null,
        tone: "neutral",
      },
      narrative: {
        setupBias: EMPTY_STATE_CONTENT.setupBias,
        summary: EMPTY_STATE_CONTENT.summary,
        traderNote: EMPTY_STATE_CONTENT.traderNote,
        riskFlags: [],
      },
    };
  }
  
  function deriveBaseMetrics(parsed: ParsedInputs) {
    const dollarVolume = parsed.volumeSoFar * parsed.sessionVWAP;
    const marketCap = parsed.sharesOutstanding * parsed.currentPrice;
  
    const stretchPercent = (dollarVolume / marketCap) * 100;
    const vwapExtensionPercent =
      ((parsed.currentPrice - parsed.sessionVWAP) / parsed.sessionVWAP) * 100;
    const turnoverPercent = (parsed.volumeSoFar / parsed.sharesOutstanding) * 100;
    const floatRotationPercent =
      parsed.freeFloat !== null
        ? (parsed.volumeSoFar / parsed.freeFloat) * 100
        : null;
  
    return {
      dollarVolume,
      marketCap,
      stretchPercent,
      vwapExtensionPercent,
      turnoverPercent,
      floatRotationPercent,
    };
  }
  
  export function calculateMetrics(inputs: Inputs): MetricsResult {
    const { error, parsed } = parseInputs(inputs);
  
    if (error || !parsed) {
      return emptyResult(error ?? VALIDATION_MESSAGES.invalidInputFallback);
    }
  
    const {
      dollarVolume,
      marketCap,
      stretchPercent,
      vwapExtensionPercent,
      turnoverPercent,
      floatRotationPercent,
    } = deriveBaseMetrics(parsed);
  
    const metrics: Record<MetricKey, MetricValueResult> = {
      stretch: {
        raw: stretchPercent,
        formatted: formatPercent(stretchPercent),
        ...gradeStretch(stretchPercent),
      },
      vwapExtension: {
        raw: vwapExtensionPercent,
        formatted: formatPercent(vwapExtensionPercent),
        ...gradeVWAPExtension(vwapExtensionPercent),
      },
      turnover: {
        raw: turnoverPercent,
        formatted: formatPercent(turnoverPercent),
        ...gradeTurnover(turnoverPercent),
      },
      floatRotation: {
        raw: floatRotationPercent,
        formatted: formatPercent(floatRotationPercent),
        ...gradeFloatRotation(floatRotationPercent),
      },
    };
  
    const weightedEntries = (Object.keys(METRIC_WEIGHTS) as MetricKey[]).map(
      (key) => ({
        score: metrics[key].score,
        weight: METRIC_WEIGHTS[key],
      })
    );
  
    const overallScore = round1(weightedAverage(weightedEntries));
    const overallBand = gradeOverall(overallScore);
  
    const riskFlags = buildRiskFlags({
      stretchPercent,
      vwapExtensionPercent,
      turnoverPercent,
      floatRotationPercent,
    });
  
    const narrativeCore = buildNarrative({
      overallScore,
      stretchPercent,
      vwapExtensionPercent,
      turnoverPercent,
      floatRotationPercent,
    });
  
    return {
      error: null,
  
      dollarVolume,
      marketCap,
  
      dollarVolumeFormatted: formatCurrency(dollarVolume),
      marketCapFormatted: formatCurrency(marketCap),
  
      metrics,
  
      overall: {
        score: overallScore,
        grade: overallBand.grade,
        label: overallBand.label,
        tone: overallBand.tone,
      },
  
      narrative: {
        ...narrativeCore,
        riskFlags,
      },
    };
  }