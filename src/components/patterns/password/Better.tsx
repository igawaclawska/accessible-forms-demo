import type { PasswordProps } from "../types";
import { useState } from "react";
import ErrorMessage from "../../ui/ErrorMessage";
import styles from "./Better.module.css";
import HelperText from "../../ui/HelperText";
import EyeIcon from "../../ui/EyeIcon";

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
}: PasswordProps) {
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
      <HelperText id={helperId} helperText={helperText} />
      <ErrorMessage error={error} id={errorId} />
    </div>
  );
}
