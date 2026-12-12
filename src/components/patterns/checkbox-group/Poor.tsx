import type { CheckboxGroupProps } from "../types";
import styles from "./Poor.module.css";
import PoorErrorMessage from "../../ui/PoorErrorMessage";

export default function CheckboxGroupPoorA11y({
  label,
  options,
  selected,
  onChange,
  error,
}: CheckboxGroupProps) {
  return (
    <div className={styles.styledCheckboxGroup}>
      <div className={styles.groupLabel}>{label}</div>

      {options.map((option) => {
        const isChecked = selected.includes(option.value);

        return (
          <div
            key={option.value}
            onClick={() => onChange(option.value)}
            className={styles.optionWrapper}
          >
            <div
              className={`${styles.optionLabel} ${
                isChecked ? styles.checked : ""
              }`}
            >
              {option.label}
            </div>
          </div>
        );
      })}

      <PoorErrorMessage error={error} />
    </div>
  );
}
