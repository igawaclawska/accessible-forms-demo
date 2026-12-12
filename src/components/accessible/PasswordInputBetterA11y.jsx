import { useState } from "react";
import ErrorMessageBetterA11y from "./ErrorMessageBetterA11y";
import styles from "./PasswordInputBetterA11y.module.css";
import HelperTextBetterA11y from "./HelperTextBetterA11y";
import EyeIcon from "../icons/EyeIcon";

export default function PasswordInputBetterA11y({
  id,
  label,
  autoComplete,
  required,
  value,
  onChange,
  onBlur,
  error,
  helperText,
  inputRef,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const helperId = helperText ? `${id}-helper` : "";
  const errorId = error ? `${id}-error` : "";

  return (
    <div className={styles.inputContainer}>
      <label htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <div className={styles.inputRow}>
        <input
          ref={inputRef}
          id={id}
          type={showPassword ? "text" : "password"}
          autoComplete={autoComplete}
          required={required}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={!!error}
          aria-describedby={[helperId, errorId].filter(Boolean).join(" ") || undefined}
        />
        <button
          className={styles.eyeButton}
          type="button"
          onClick={() => setShowPassword((s) => !s)}
          aria-pressed={showPassword}
          aria-controls={id}
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          <EyeIcon isOpen={showPassword} />
        </button>
      </div>
      <HelperTextBetterA11y id={helperId} helperText={helperText} />
      <ErrorMessageBetterA11y error={error} id={errorId} />
    </div>
  );
}
