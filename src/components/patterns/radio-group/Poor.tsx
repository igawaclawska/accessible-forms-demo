import type { RadioGroupProps } from "../types";
import PoorErrorMessage from "../../ui/PoorErrorMessage";
import styles from "./Poor.module.css";

export default function RadioGroupPoorA11y({
  label,
  options,
  selected,
  onChange,
  error,
  name,
}: RadioGroupProps) {
  const groupName = name || label.replace(/\s/g, "").toLowerCase();

  const handleClick = (value: string) => {
    if (onChange) {
      onChange({ target: { name: groupName, value } });
    }
  };

  return (
    <div className={styles.styledRadioGroup}>
      <label className={styles.radioGroupLabel}>{label}:</label>

      {options.map((option) => {
        const isSelected = selected === option.value;
        return (
          <div
            key={option.value}
            className={styles.optionWrapper}
            onClick={() => handleClick(option.value)}
          >
            <div
              className={`${styles.optionLabel} ${
                isSelected ? styles.optionSelected : ""
              }`}
            >
              <span
                className={`${styles.radioCircle} ${
                  isSelected ? styles.radioCircleChecked : ""
                }`}
              />
              {option.label}
            </div>
          </div>
        );
      })}

      <PoorErrorMessage error={error} />
    </div>
  );
}
