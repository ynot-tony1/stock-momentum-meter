import { APP_CONTENT, INPUT_FIELDS, type Inputs } from "@/lib/momentum";
import FormulaPanel from "./FormulaPanel";
import styles from "./MomentumCalculator.module.css";

type InputsFormProps = {
  inputs: Inputs;
  onChange: (key: keyof Inputs, value: string) => void;
};

export default function InputsForm({ inputs, onChange }: InputsFormProps) {
  return (
    <section className={styles.panel}>
      <div className={styles.panelHeader}>
        <div>
          <h2 className={styles.panelTitle}>{APP_CONTENT.inputHeading}</h2>
          <p className={styles.panelSubtitle}>
            Enter the core session values to generate the momentum read.
          </p>
        </div>
      </div>

      <div className={styles.formGrid}>
        {INPUT_FIELDS.map((field) => (
          <label key={field.key} className={styles.inputGroup}>
            <span className={styles.labelText}>{field.label}</span>
            <input
              className={styles.input}
              inputMode={field.inputMode ?? "text"}
              placeholder={field.placeholder}
              value={inputs[field.key] ?? ""}
              onChange={(e) => onChange(field.key, e.target.value)}
            />
          </label>
        ))}
      </div>

      <FormulaPanel />
    </section>
  );
}