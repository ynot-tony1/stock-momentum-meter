export type Inputs = {
    volumeSoFar: string;
    sessionVWAP: string;
    sharesOutstanding: string;
    currentPrice: string;
    freeFloat?: string;
  };
  
  export type ParsedInputs = {
    volumeSoFar: number;
    sessionVWAP: number;
    sharesOutstanding: number;
    currentPrice: number;
    freeFloat: number | null;
  };
  
  export type GradeTone = "cold" | "good" | "watch" | "risk" | "neutral";
  
  export type MetricKey =
    | "stretch"
    | "vwapExtension"
    | "turnover"
    | "floatRotation";
  
  export type MetricBandResult = {
    grade: string;
    label: string;
    score: number | null;
    tone: GradeTone;
  };
  
  export type MetricValueResult = MetricBandResult & {
    raw: number | null;
    formatted: string;
  };
  
  export type OverallResult = MetricBandResult;
  
  export type NarrativeResult = {
    setupBias: string;
    summary: string;
    traderNote: string;
    riskFlags: string[];
  };
  
  export type MetricsResult = {
    error: string | null;
  
    dollarVolume: number | null;
    marketCap: number | null;
  
    dollarVolumeFormatted: string;
    marketCapFormatted: string;
  
    metrics: Record<MetricKey, MetricValueResult>;
  
    overall: OverallResult;
    narrative: NarrativeResult;
  };