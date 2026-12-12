import type { RadioGroupProps } from "../types";
import ErrorMessage from "../../ui/ErrorMessage";
import styles from "./Better.module.css";

export default function RadioGroupBetterA11y({
  label,
  options,
  selected,
  onChange,
  onBlur,
  error,
  name,
  required,
  inputRef,
}: RadioGroupProps) {
  const groupName = name || label.replace(/\s/g, "").toLowerCase();
  const errorId = error ? `${groupName}-error` : undefined;

  return (
    <fieldset className={styles.styledRadioGroup} aria-describedby={errorId}>
      <legend className={styles.radioGroupLabel}>
        {label}:{required && <span aria-hidden="true"> *</span>}
      </legend>
      {options.map((option, idx) => {
        const optionId = `${groupName}-${option.value.replace(
          /[^a-zA-Z0-9]/g,
          ""
        )}`;
        return (
          <div className={styles.optionWrapper} key={option.value}>
            <input
              ref={inputRef ? inputRef[idx] : undefined}
              type="radio"
              id={optionId}
              name={groupName}
              value={option.value}
              checked={selected === option.value}
              required={required}
              onChange={onChange}
              onBlur={onBlur}
              className={styles.styledInput}
              aria-invalid={!!error}
            />
            <label htmlFor={optionId} className={styles.optionLabel}>
              {option.label}
            </label>
          </div>
        );
      })}
      <ErrorMessage error={error} id={errorId} />
    </fieldset>
  );
}
