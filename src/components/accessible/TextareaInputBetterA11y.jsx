import styles from "./TextareaInputBetterA11y.module.css";
import ErrorMessageBetterA11y from "./ErrorMessageBetterA11y";
import { useEffect, useState } from "react";

export default function TextareaInputBetterA11y({
  id,
  label,
  value,
  onChange,
  error,
  helperText,
  maxLength,
  inputRef,
}) {
  const helperId = helperText ? `${id}-helper` : "";
  const errorId = error ? `${id}-error` : "";

  const [delayedHelperText, setDelayedHelperText] = useState(helperText);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDelayedHelperText(helperText);
    }, 2000);
    return () => clearTimeout(timer);
  }, [helperText, value]);

  return (
    <div className={styles.inputContainer}>
      <label htmlFor={id}>{label}</label>
      <textarea
        id={id}
        ref={inputRef}
        rows={2}
        value={value}
        onChange={onChange}
        aria-describedby={[helperId, errorId].filter(Boolean).join(" ") || undefined}
        aria-invalid={!!error}
        maxLength={maxLength}
      />

      <div aria-hidden="true" className={styles.helperText}>
        {helperText}
      </div>

      {/* Screen-reader-only counter with a delay */}
      <div
        id={helperId}
        aria-live="polite"
        className={styles.hiddenHelperText}
      >
        {delayedHelperText}
      </div>

      <ErrorMessageBetterA11y error={error} id={errorId} />
    </div>
  );
}
