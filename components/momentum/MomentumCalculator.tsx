"use client";

import { useMemo, useState } from "react";
import {
  APP_CONTENT,
  INITIAL_INPUTS,
  calculateMetrics,
  type Inputs,
} from "@/lib/momentum";
import InputsForm from "./InputsForm";
import OutputPanel from "./OutputPanel";
import styles from "./MomentumCalculator.module.css";

export default function MomentumCalculator() {
  const [inputs, setInputs] = useState<Inputs>(INITIAL_INPUTS);

  const result = useMemo(() => calculateMetrics(inputs), [inputs]);

  function updateField(key: keyof Inputs, value: string) {
    setInputs((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  return (
    <main className={styles.page}>
      <div className={styles.bgGlowTop} />
      <div className={styles.bgGlowBottom} />

      <div className={styles.container}>
        <section className={styles.hero}>
          <div className={styles.heroBadge}>{APP_CONTENT.eyebrow}</div>

          <h1 className={styles.title}>{APP_CONTENT.title}</h1>

          <p className={styles.subtext}>
            {APP_CONTENT.descriptionPrefix} <strong>millions</strong>.{" "}
            {APP_CONTENT.descriptionSuffix}
          </p>
        </section>

        <section className={styles.dashboard}>
          <InputsForm inputs={inputs} onChange={updateField} />
          <OutputPanel result={result} />
        </section>
      </div>
    </main>
  );
}