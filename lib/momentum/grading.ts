import {
    FLOAT_ROTATION_BANDS,
    OVERALL_BANDS,
    STRETCH_BANDS,
    SYSTEM_LABELS,
    TURNOVER_BANDS,
    VWAP_BANDS,
  } from "./config";
  import type { GradeTone, MetricBandResult } from "./types";
  
  function result(
    grade: string,
    label: string,
    score: number | null,
    tone: GradeTone
  ): MetricBandResult {
    return { grade, label, score, tone };
  }
  
  function pickMetricBand(
    value: number,
    bands: Array<{
      min: number;
      max: number;
      grade: string;
      label: string;
      score: number;
      tone: GradeTone;
    }>
  ): MetricBandResult {
    const band =
      bands.find((item) => value >= item.min && value < item.max) ??
      bands[bands.length - 1];
  
    return result(band.grade, band.label, band.score, band.tone);
  }
  
  export function gradeStretch(value: number): MetricBandResult {
    return pickMetricBand(value, STRETCH_BANDS);
  }
  
  export function gradeVWAPExtension(value: number): MetricBandResult {
    return pickMetricBand(value, VWAP_BANDS);
  }
  
  export function gradeTurnover(value: number): MetricBandResult {
    return pickMetricBand(value, TURNOVER_BANDS);
  }
  
  export function gradeFloatRotation(value: number | null): MetricBandResult {
    if (value === null) {
      return result("—", SYSTEM_LABELS.freeFloatNotProvided, null, "neutral");
    }
  
    return pickMetricBand(value, FLOAT_ROTATION_BANDS);
  }
  
  export function gradeOverall(score: number | null): MetricBandResult {
    if (score === null || !Number.isFinite(score)) {
      return result("—", SYSTEM_LABELS.noCompositeScore, null, "neutral");
    }
  
    const band =
      OVERALL_BANDS.find((item) => score >= item.min) ??
      OVERALL_BANDS[OVERALL_BANDS.length - 1];
  
    return result(band.grade, band.label, score, band.tone);
  }