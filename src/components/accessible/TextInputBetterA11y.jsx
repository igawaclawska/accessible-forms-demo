import ErrorMessageBetterA11y from "./ErrorMessageBetterA11y";
import styles from "./TextInputBetterA11y.module.css";
import HelperTextBetterA11y from "./HelperTextBetterA11y";

export default function TextInputBetterA11y({
  id,
  label,
  type = "text",
  autoComplete,
  required,
  value,
  onChange,
  onBlur,
  error,
  helperText,
  inputRef,
}) {
  const helperId = helperText ? `${id}-helper` : "";
  const errorId = error ? `${id}-error` : "";

  return (
    <div className={styles.inputContainer}>
      <label htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={id}
        ref={inputRef}
        type={type}
        autoComplete={autoComplete}
        required={required}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={!!error}
        aria-describedby={[helperId, errorId].filter(Boolean).join(" ") || undefined}
      />
      <HelperTextBetterA11y id={helperId} helperText={helperText} />
      <ErrorMessageBetterA11y error={error} id={errorId} />
    </div>
  );
}
