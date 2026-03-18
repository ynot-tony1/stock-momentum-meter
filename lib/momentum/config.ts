import type { GradeTone, Inputs, MetricKey } from "./types";

export type InputFieldConfig = {
  key: keyof Inputs;
  label: string;
  placeholder: string;
  inputMode?:
    | "text"
    | "decimal"
    | "numeric"
    | "email"
    | "tel"
    | "url"
    | "search";
};

export type FormulaLineConfig = {
  label: string;
  formula: string;
};

export type MetricBandConfig = {
  min: number;
  max: number;
  grade: string;
  label: string;
  score: number;
  tone: GradeTone;
};

export type OverallBandConfig = {
  min: number;
  grade: string;
  label: string;
  tone: GradeTone;
};

export type MetricCardConfig = {
  key: MetricKey;
  title: string;
};

export const APP_CONTENT = {
  metaTitle: "Momentum Meter",
  metaDescription: "Penny-stock momentum helper",
  eyebrow: "Momentum meter",
  title: "Penny-stock momentum helper",
  descriptionPrefix:
    "Decision-support only. Enter volume, shares outstanding, and free float in",
  descriptionSuffix: "Keep VWAP and current price as normal raw prices.",
  inputHeading: "Inputs",
  outputHeading: "Output",
  compositeScoreLabel: "Composite score",
  sectionTitles: {
    overallMomentumGrade: "Overall momentum grade",
    sizeLiquidity: "Size / liquidity",
    momentumQuality: "Momentum quality",
    momentumRead: "Momentum read",
    riskFlags: "Risk flags",
  },
  liquidityCards: {
    dollarVolume: {
      title: "Estimated dollar volume",
      note: "Volume × VWAP",
    },
    marketCap: {
      title: "Current market cap",
      note: "Shares outstanding × current price",
    },
  },
} as const;

export const SYSTEM_LABELS = {
  emptyDisplay: "—",
  freeFloatNotProvided: "Free float not provided",
  noCompositeScore: "No composite score",
} as const;

export const VALIDATION_MESSAGES = {
  invalidVolume: "Enter a valid Volume so far in millions.",
  invalidVWAP: "Enter a valid Session VWAP.",
  invalidShares: "Enter valid Shares outstanding in millions.",
  invalidCurrentPrice: "Enter a valid Current price.",
  invalidFreeFloat:
    "Free float must be blank or a valid positive number in millions.",
  freeFloatExceedsShares:
    "Free float should not be greater than shares outstanding.",
  invalidInputFallback: "Invalid input.",
} as const;

export const EMPTY_STATE_CONTENT = {
  setupBias: "Waiting for inputs",
  summary: "Enter the inputs to see the momentum read.",
  traderNote:
    "Volume, shares outstanding, and free float should be entered in millions.",
} as const;

export const INITIAL_INPUTS: Inputs = {
  volumeSoFar: "",
  sessionVWAP: "",
  sharesOutstanding: "",
  currentPrice: "",
  freeFloat: "",
};

export const INPUT_FIELDS: InputFieldConfig[] = [
  {
    key: "volumeSoFar",
    label: "Volume so far (M shares)",
    placeholder: "3.43",
    inputMode: "decimal",
  },
  {
    key: "sessionVWAP",
    label: "Session VWAP ($)",
    placeholder: "0.3766",
    inputMode: "decimal",
  },
  {
    key: "sharesOutstanding",
    label: "Shares outstanding (M)",
    placeholder: "24.19",
    inputMode: "decimal",
  },
  {
    key: "currentPrice",
    label: "Current price ($)",
    placeholder: "0.419",
    inputMode: "decimal",
  },
  {
    key: "freeFloat",
    label: "Free float (M, optional)",
    placeholder: "14.96",
    inputMode: "decimal",
  },
];

export const FORMULA_LINES: FormulaLineConfig[] = [
  {
    label: "Input units",
    formula: "Enter Volume, Shares Outstanding, and Free Float in millions.",
  },
  {
    label: "Stretch %",
    formula:
      "(Volume × VWAP) ÷ (Shares Outstanding × Current Price) × 100",
  },
  {
    label: "VWAP Extension %",
    formula: "(Current Price − VWAP) ÷ VWAP × 100",
  },
  {
    label: "Turnover %",
    formula: "Volume ÷ Shares Outstanding × 100",
  },
  {
    label: "Float Rotation %",
    formula: "Volume ÷ Free Float × 100",
  },
  {
    label: "Overall score",
    formula:
      "Weighted blend of Stretch, VWAP Extension, Turnover, and Float Rotation.",
  },
];

export const METRIC_CARD_CONFIG: MetricCardConfig[] = [
  { key: "stretch", title: "Stretch %" },
  { key: "vwapExtension", title: "VWAP extension %" },
  { key: "turnover", title: "Turnover %" },
  { key: "floatRotation", title: "Float rotation %" },
];

export const METRIC_WEIGHTS: Record<MetricKey, number> = {
  stretch: 0.25,
  vwapExtension: 0.3,
  turnover: 0.2,
  floatRotation: 0.25,
};

export const STRETCH_BANDS: MetricBandConfig[] = [
  {
    min: -Infinity,
    max: 5,
    grade: "F",
    label: "Dormant / little participation",
    score: 15,
    tone: "cold",
  },
  {
    min: 5,
    max: 10,
    grade: "D",
    label: "Very fresh",
    score: 40,
    tone: "cold",
  },
  {
    min: 10,
    max: 15,
    grade: "C",
    label: "Fresh early participation",
    score: 58,
    tone: "watch",
  },
  {
    min: 15,
    max: 25,
    grade: "B",
    label: "Constructive early momentum",
    score: 82,
    tone: "good",
  },
  {
    min: 25,
    max: 35,
    grade: "A",
    label: "Sweet spot: strong, not cooked",
    score: 95,
    tone: "good",
  },
  {
    min: 35,
    max: 50,
    grade: "A-",
    label: "Active continuation",
    score: 88,
    tone: "good",
  },
  {
    min: 50,
    max: 70,
    grade: "B-",
    label: "Getting stretched",
    score: 70,
    tone: "watch",
  },
  {
    min: 70,
    max: 100,
    grade: "C",
    label: "Extended",
    score: 52,
    tone: "watch",
  },
  {
    min: 100,
    max: 140,
    grade: "D+",
    label: "Crowded",
    score: 34,
    tone: "risk",
  },
  {
    min: 140,
    max: 200,
    grade: "D",
    label: "Very crowded",
    score: 20,
    tone: "risk",
  },
  {
    min: 200,
    max: Infinity,
    grade: "F",
    label: "Blow-off / late-stage risk",
    score: 8,
    tone: "risk",
  },
];

export const VWAP_BANDS: MetricBandConfig[] = [
  {
    min: -Infinity,
    max: -3,
    grade: "F",
    label: "Lost VWAP badly",
    score: 0,
    tone: "risk",
  },
  {
    min: -3,
    max: 0,
    grade: "D",
    label: "Below VWAP",
    score: 10,
    tone: "risk",
  },
  {
    min: 0,
    max: 1,
    grade: "D+",
    label: "Barely above VWAP",
    score: 30,
    tone: "cold",
  },
  {
    min: 1,
    max: 3,
    grade: "B-",
    label: "Early confirmation",
    score: 65,
    tone: "watch",
  },
  {
    min: 3,
    max: 6,
    grade: "A",
    label: "Healthy extension",
    score: 92,
    tone: "good",
  },
  {
    min: 6,
    max: 9,
    grade: "A+",
    label: "Strong extension with room",
    score: 97,
    tone: "good",
  },
  {
    min: 9,
    max: 12,
    grade: "A-",
    label: "Power move",
    score: 84,
    tone: "good",
  },
  {
    min: 12,
    max: 15,
    grade: "B-",
    label: "Starting to stretch",
    score: 66,
    tone: "watch",
  },
  {
    min: 15,
    max: 20,
    grade: "C",
    label: "Extended above VWAP",
    score: 45,
    tone: "watch",
  },
  {
    min: 20,
    max: 30,
    grade: "D",
    label: "Overextended",
    score: 22,
    tone: "risk",
  },
  {
    min: 30,
    max: Infinity,
    grade: "F",
    label: "Parabolic above VWAP",
    score: 6,
    tone: "risk",
  },
];

export const TURNOVER_BANDS: MetricBandConfig[] = [
  {
    min: -Infinity,
    max: 5,
    grade: "F",
    label: "Very light participation",
    score: 10,
    tone: "cold",
  },
  {
    min: 5,
    max: 10,
    grade: "D",
    label: "Light churn",
    score: 25,
    tone: "cold",
  },
  {
    min: 10,
    max: 20,
    grade: "C",
    label: "Some participation",
    score: 45,
    tone: "watch",
  },
  {
    min: 20,
    max: 35,
    grade: "B",
    label: "Constructive activity",
    score: 72,
    tone: "good",
  },
  {
    min: 35,
    max: 50,
    grade: "A-",
    label: "Strong participation",
    score: 88,
    tone: "good",
  },
  {
    min: 50,
    max: 75,
    grade: "A",
    label: "Heavy but still tradable",
    score: 94,
    tone: "good",
  },
  {
    min: 75,
    max: 100,
    grade: "B-",
    label: "Hot",
    score: 74,
    tone: "watch",
  },
  {
    min: 100,
    max: 150,
    grade: "C",
    label: "Very hot",
    score: 50,
    tone: "watch",
  },
  {
    min: 150,
    max: 250,
    grade: "D",
    label: "Crowded churn",
    score: 24,
    tone: "risk",
  },
  {
    min: 250,
    max: Infinity,
    grade: "F",
    label: "Extreme churn",
    score: 8,
    tone: "risk",
  },
];

export const FLOAT_ROTATION_BANDS: MetricBandConfig[] = [
  {
    min: -Infinity,
    max: 10,
    grade: "F",
    label: "Low float usage",
    score: 12,
    tone: "cold",
  },
  {
    min: 10,
    max: 25,
    grade: "D",
    label: "Initial float engagement",
    score: 35,
    tone: "cold",
  },
  {
    min: 25,
    max: 50,
    grade: "C+",
    label: "Building float participation",
    score: 58,
    tone: "watch",
  },
  {
    min: 50,
    max: 100,
    grade: "B+",
    label: "Strong float rotation",
    score: 82,
    tone: "good",
  },
  {
    min: 100,
    max: 150,
    grade: "A",
    label: "Tight float pressure",
    score: 94,
    tone: "good",
  },
  {
    min: 150,
    max: 200,
    grade: "A-",
    label: "Very tight float pressure",
    score: 88,
    tone: "good",
  },
  {
    min: 200,
    max: 300,
    grade: "B-",
    label: "Hot float / squeeze-prone",
    score: 70,
    tone: "watch",
  },
  {
    min: 300,
    max: 500,
    grade: "D",
    label: "Overworked float",
    score: 32,
    tone: "risk",
  },
  {
    min: 500,
    max: Infinity,
    grade: "F",
    label: "Unsustainably rotated",
    score: 8,
    tone: "risk",
  },
];

export const OVERALL_BANDS: OverallBandConfig[] = [
  {
    min: 92,
    grade: "A+",
    label: "Elite intraday balance",
    tone: "good",
  },
  {
    min: 85,
    grade: "A",
    label: "High-quality momentum",
    tone: "good",
  },
  {
    min: 78,
    grade: "A-",
    label: "Strong setup quality",
    tone: "good",
  },
  {
    min: 70,
    grade: "B",
    label: "Solid but no longer early",
    tone: "good",
  },
  {
    min: 60,
    grade: "B-",
    label: "Usable, but selective",
    tone: "watch",
  },
  {
    min: 50,
    grade: "C",
    label: "Mixed / average quality",
    tone: "watch",
  },
  {
    min: 40,
    grade: "D",
    label: "Weak or crowded",
    tone: "risk",
  },
  {
    min: -Infinity,
    grade: "F",
    label: "Broken, exhausted, or poor structure",
    tone: "risk",
  },
];

export const RISK_FLAG_CONFIG = {
  thresholds: {
    vwapBelow: 0,
    vwapVeryExtended: 15,
    stretchCrowded: 100,
    turnoverFullyTraded: 100,
    floatRotated: 100,
    floatOverworked: 300,
  },
  messages: {
    belowVWAP: "Below VWAP: the intraday trend has lost its main anchor.",
    veryExtendedVWAP:
      "Very extended above VWAP: continuation is possible, but entries get less forgiving.",
    crowdedStretch:
      "Dollar-volume stretch is crowded relative to current market cap.",
    fullTurnover: "More than 100% of shares outstanding have traded today.",
    floatRotated:
      "Free float has already rotated hard, which raises both squeeze risk and reversal risk.",
    floatOverworked:
      "Float is heavily overworked; late-stage blow-off and unwind risk rise fast.",
  },
} as const;

export const NARRATIVE_CONFIG = {
  tightFloatThreshold: 100,

  belowVWAP: {
    vwapExtensionBelow: 0,
    setupBias: "Weak / below VWAP",
    summary:
      "Price is trading below session VWAP, so participation alone does not qualify as clean momentum. The move needs a reclaim before it reads like quality continuation again.",
    traderNote:
      "For a long trader, this is more of a reclaim-or-fail setup than a clean chase. Let VWAP and structure prove it first.",
  },

  constructiveMomentum: {
    minOverallScore: 85,
    minStretch: 15,
    maxStretchExclusive: 50,
    minVwapExtension: 3,
    maxVwapExtensionExclusive: 12,
    setupBias: "Constructive momentum",
    summary:
      "This sits in the strongest part of the intraday momentum curve: real participation, controlled extension above VWAP, and enough room before the move looks cooked.",
    traderNoteDefault:
      "This is the kind of tape where pullbacks, consolidations, and clean VWAP holds can still offer decent long entries.",
    traderNoteTightFloat:
      "This is strong momentum, but the float is already getting tight. Respect both the squeeze potential and the snapback risk.",
  },

  lateStage: {
    minStretch: 140,
    minVwapExtension: 20,
    minTurnover: 150,
    minFloatRotation: 300,
    setupBias: "Late-stage / squeeze-risk",
    summary:
      "This move looks late in the intraday expansion cycle. It can still squeeze higher, but efficiency usually drops here and reversal risk climbs fast.",
    traderNote:
      "Do not treat this like an early-stage breakout. At this point, the setup has to prove itself quickly, and failed pushes can unwind hard.",
  },

  tradableContinuation: {
    minOverallScore: 70,
    setupBias: "Tradable continuation",
    summary:
      "Momentum is still live, but the move is no longer early. Participation is good enough to matter, though timing becomes more important than before.",
    traderNote:
      "Chasing gets less forgiving here. Better entries usually come from tight consolidations, clean higher lows, or strong VWAP reclaims.",
  },

  underconfirmed: {
    maxStretchExclusive: 10,
    maxTurnoverExclusive: 10,
    setupBias: "Underconfirmed / too early",
    summary:
      "The move is not crowded, but it also has not attracted much participation yet. That keeps the setup in the 'interesting, not proven' bucket.",
    traderNote:
      "This can turn into momentum later, but right now it still needs confirmation through volume expansion and clean trade above VWAP.",
  },

  fallback: {
    setupBias: "Mixed / selective",
    summary:
      "The read is mixed. There is enough activity to pay attention, but the stack is not lined up well enough to call this a top-tier momentum setup.",
    traderNote:
      "Be selective. Let structure, volume expansion, and VWAP behavior confirm the trade instead of relying on one hot number.",
  },
} as const;