import { Link } from "react-router-dom";
import styles from "./CheckboxWithLabelBetterA11y.module.css";
import ErrorMessageBetterA11y from "./ErrorMessageBetterA11y";

export default function CheckboxWithLabelBetterA11y({
  accepted,
  onChange,
  onBlur,
  error,
  required,
  id = "terms",
  inputRef,
}) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={styles.inputContainer}>
      <div className={styles.checkboxContainer}>
        <input
          ref={inputRef}
          id={id}
          type="checkbox"
          checked={accepted}
          required={required}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={!!error}
          aria-describedby={errorId}
        />
        <label htmlFor={id}>
          I agree to the{" "}
          <Link
            to="/terms"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.termsLink}
          >
            terms and conditions
            <span className="visually-hidden"> (opens in a new tab)</span>
          </Link>
          {required && <span aria-hidden="true"> *</span>}
        </label>
      </div>
      <ErrorMessageBetterA11y error={error} id={errorId} />
    </div>
  );
}
