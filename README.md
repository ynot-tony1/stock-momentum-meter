# Momentum Meter

A modular Next.js app for evaluating penny-stock long momentum progress using a small set of intraday market structure metrics.

This tool is built as a **decision-support calculator**, not as financial advice. It helps frame whether a move looks:

- underconfirmed
- constructive
- tradable but mature
- crowded
- late-stage / squeeze-risk

## What it measures

The app takes:

- **Volume so far** (in millions of shares)
- **Session VWAP**
- **Shares outstanding** (in millions)
- **Current price**
- **Free float** (optional, in millions)

It calculates:

- **Estimated dollar volume**
- **Current market cap**
- **Stretch %**
- **VWAP extension %**
- **Turnover %**
- **Float rotation %**
- **Overall momentum grade**
- **Narrative summary**
- **Risk flags**

## Metric definitions

### Stretch %
Measures the dollar value traded today relative to current market cap.

`Stretch % = (Volume × VWAP) ÷ (Shares Outstanding × Current Price) × 100`

This is useful for judging **crowding** and how saturated a move may already be.

### VWAP Extension %
Measures how far price is trading above or below VWAP.

`VWAP Extension % = (Current Price − VWAP) ÷ VWAP × 100`

This helps judge whether the move is still healthy or becoming overextended.

### Turnover %
Measures how much of the company’s outstanding share count has traded.

`Turnover % = Volume ÷ Shares Outstanding × 100`

This is a raw participation / churn measure.

### Float Rotation %
Measures how much of the free float has traded.

`Float Rotation % = Volume ÷ Free Float × 100`

This is especially useful for low-float names where squeeze pressure and unwind risk matter.

## Why both Stretch and Turnover exist

These two are related, but not the same.

- **Turnover** asks: how many shares traded?
- **Stretch** asks: how much dollar flow went through relative to company size?

A stock can have high turnover without being extremely stretched, and it can also become highly stretched with less dramatic turnover if the dollar flow is large relative to market cap.

## Project structure

```txt
app/
  globals.css
  layout.tsx
  page.tsx

components/
  momentum/
    FormulaPanel.tsx
    InputsForm.tsx
    MetricCard.tsx
    MomentumCalculator.module.css
    MomentumCalculator.tsx
    OutputPanel.tsx
    VerdictPanel.tsx
    index.ts

lib/
  momentum/
    calculator.ts
    config.ts
    formatting.ts
    grading.ts
    index.ts
    narrative.ts
    parsing.ts
    types.ts