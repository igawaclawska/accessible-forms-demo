import type { CheckboxGroupProps } from "../types";
import styles from "./Better.module.css";
import ErrorMessage from "../../ui/ErrorMessage";

export default function CheckboxGroupBetterA11y({
  label,
  name,
  options,
  selected,
  onChange,
  onBlur,
  error,
  required,
  inputRef,
}: CheckboxGroupProps) {
  const groupName = name || label.replace(/\s/g, "").toLowerCase();
  const errorId = error ? `${groupName}-error` : undefined;

  // The error is described once, on the group. Repeating it on every
  // checkbox would make a screen reader read it again for each option.
  return (
    <fieldset className={styles.styledCheckboxGroup} aria-describedby={errorId}>
      <legend className={styles.groupLabel}>
        {label}
        {required && (
          <>
            <span aria-hidden="true"> *</span>
            <span className="visually-hidden"> (required)</span>
          </>
        )}
      </legend>
      {options.map((option, idx) => (
        <div className={styles.optionWrapper} key={option.value}>
          <input
            ref={inputRef ? inputRef[idx] : undefined}
            type="checkbox"
            id={`interest-${option.value}`}
            name={groupName}
            value={option.value}
            checked={selected.includes(option.value)}
            onChange={() => onChange(option.value)}
            onBlur={onBlur}
            className={styles.hiddenInput}
            aria-invalid={!!error}
          />
          <label
            htmlFor={`interest-${option.value}`}
            className={styles.optionLabel}
          >
            {option.label}
          </label>
        </div>
      ))}
      <ErrorMessage error={error} id={errorId} />
    </fieldset>
  );
}
