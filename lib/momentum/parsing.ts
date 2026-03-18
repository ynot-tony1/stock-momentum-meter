import { VALIDATION_MESSAGES } from "./config";
import type { Inputs, ParsedInputs } from "./types";

function toNum(value: string): number {
  return Number(String(value ?? "").replace(/,/g, "").trim());
}

function toMillions(value: string): number {
  return toNum(value) * 1_000_000;
}

function isValidPositive(n: number): boolean {
  return Number.isFinite(n) && n > 0;
}

export function parseInputs(inputs: Inputs): {
  error: string | null;
  parsed: ParsedInputs | null;
} {
  const volumeSoFar = toMillions(inputs.volumeSoFar);
  const sessionVWAP = toNum(inputs.sessionVWAP);
  const sharesOutstanding = toMillions(inputs.sharesOutstanding);
  const currentPrice = toNum(inputs.currentPrice);
  const freeFloat =
    inputs.freeFloat && inputs.freeFloat.trim() !== ""
      ? toMillions(inputs.freeFloat)
      : null;

  if (!isValidPositive(volumeSoFar)) {
    return {
      error: VALIDATION_MESSAGES.invalidVolume,
      parsed: null,
    };
  }

  if (!isValidPositive(sessionVWAP)) {
    return {
      error: VALIDATION_MESSAGES.invalidVWAP,
      parsed: null,
    };
  }

  if (!isValidPositive(sharesOutstanding)) {
    return {
      error: VALIDATION_MESSAGES.invalidShares,
      parsed: null,
    };
  }

  if (!isValidPositive(currentPrice)) {
    return {
      error: VALIDATION_MESSAGES.invalidCurrentPrice,
      parsed: null,
    };
  }

  if (freeFloat !== null && !isValidPositive(freeFloat)) {
    return {
      error: VALIDATION_MESSAGES.invalidFreeFloat,
      parsed: null,
    };
  }

  if (freeFloat !== null && freeFloat > sharesOutstanding) {
    return {
      error: VALIDATION_MESSAGES.freeFloatExceedsShares,
      parsed: null,
    };
  }

  return {
    error: null,
    parsed: {
      volumeSoFar,
      sessionVWAP,
      sharesOutstanding,
      currentPrice,
      freeFloat,
    },
  };
}