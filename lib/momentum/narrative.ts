import { NARRATIVE_CONFIG, RISK_FLAG_CONFIG } from "./config";
import type { NarrativeResult } from "./types";

type NarrativeParams = {
  overallScore: number | null;
  stretchPercent: number;
  vwapExtensionPercent: number;
  turnoverPercent: number;
  floatRotationPercent: number | null;
};

export function buildRiskFlags(params: {
  stretchPercent: number;
  vwapExtensionPercent: number;
  turnoverPercent: number;
  floatRotationPercent: number | null;
}): string[] {
  const {
    stretchPercent,
    vwapExtensionPercent,
    turnoverPercent,
    floatRotationPercent,
  } = params;

  const flags: string[] = [];
  const { thresholds, messages } = RISK_FLAG_CONFIG;

  if (vwapExtensionPercent < thresholds.vwapBelow) {
    flags.push(messages.belowVWAP);
  } else if (vwapExtensionPercent >= thresholds.vwapVeryExtended) {
    flags.push(messages.veryExtendedVWAP);
  }

  if (stretchPercent >= thresholds.stretchCrowded) {
    flags.push(messages.crowdedStretch);
  }

  if (turnoverPercent >= thresholds.turnoverFullyTraded) {
    flags.push(messages.fullTurnover);
  }

  if (
    floatRotationPercent !== null &&
    floatRotationPercent >= thresholds.floatRotated
  ) {
    flags.push(messages.floatRotated);
  }

  if (
    floatRotationPercent !== null &&
    floatRotationPercent >= thresholds.floatOverworked
  ) {
    flags.push(messages.floatOverworked);
  }

  return flags;
}

export function buildNarrative(
  params: NarrativeParams
): Omit<NarrativeResult, "riskFlags"> {
  const {
    overallScore,
    stretchPercent,
    vwapExtensionPercent,
    turnoverPercent,
    floatRotationPercent,
  } = params;

  const cfg = NARRATIVE_CONFIG;
  const hasTightFloat =
    floatRotationPercent !== null &&
    floatRotationPercent >= cfg.tightFloatThreshold;

  if (vwapExtensionPercent < cfg.belowVWAP.vwapExtensionBelow) {
    return {
      setupBias: cfg.belowVWAP.setupBias,
      summary: cfg.belowVWAP.summary,
      traderNote: cfg.belowVWAP.traderNote,
    };
  }

  if (
    overallScore !== null &&
    overallScore >= cfg.constructiveMomentum.minOverallScore &&
    stretchPercent >= cfg.constructiveMomentum.minStretch &&
    stretchPercent < cfg.constructiveMomentum.maxStretchExclusive &&
    vwapExtensionPercent >= cfg.constructiveMomentum.minVwapExtension &&
    vwapExtensionPercent <
      cfg.constructiveMomentum.maxVwapExtensionExclusive
  ) {
    return {
      setupBias: cfg.constructiveMomentum.setupBias,
      summary: cfg.constructiveMomentum.summary,
      traderNote: hasTightFloat
        ? cfg.constructiveMomentum.traderNoteTightFloat
        : cfg.constructiveMomentum.traderNoteDefault,
    };
  }

  if (
    stretchPercent >= cfg.lateStage.minStretch ||
    vwapExtensionPercent >= cfg.lateStage.minVwapExtension ||
    turnoverPercent >= cfg.lateStage.minTurnover ||
    (floatRotationPercent !== null &&
      floatRotationPercent >= cfg.lateStage.minFloatRotation)
  ) {
    return {
      setupBias: cfg.lateStage.setupBias,
      summary: cfg.lateStage.summary,
      traderNote: cfg.lateStage.traderNote,
    };
  }

  if (
    overallScore !== null &&
    overallScore >= cfg.tradableContinuation.minOverallScore
  ) {
    return {
      setupBias: cfg.tradableContinuation.setupBias,
      summary: cfg.tradableContinuation.summary,
      traderNote: cfg.tradableContinuation.traderNote,
    };
  }

  if (
    stretchPercent < cfg.underconfirmed.maxStretchExclusive &&
    turnoverPercent < cfg.underconfirmed.maxTurnoverExclusive
  ) {
    return {
      setupBias: cfg.underconfirmed.setupBias,
      summary: cfg.underconfirmed.summary,
      traderNote: cfg.underconfirmed.traderNote,
    };
  }

  return {
    setupBias: cfg.fallback.setupBias,
    summary: cfg.fallback.summary,
    traderNote: cfg.fallback.traderNote,
  };
}