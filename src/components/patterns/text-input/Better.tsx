import type { TextInputProps } from "../types";
import ErrorMessage from "../../ui/ErrorMessage";
import styles from "./Better.module.css";
import HelperText from "../../ui/HelperText";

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
}: TextInputProps) {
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
      <HelperText id={helperId} helperText={helperText} />
      <ErrorMessage error={error} id={errorId} />
    </div>
  );
}
