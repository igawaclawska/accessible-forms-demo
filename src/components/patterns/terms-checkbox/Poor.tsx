import type { TermsCheckboxProps } from "../types";
import { Link } from "react-router-dom";
import styles from "./Poor.module.css";
import PoorErrorMessage from "../../ui/PoorErrorMessage";

export default function CheckboxWithLabelPoorA11y({
  accepted,
  onChange,
  name,
  error,
  id = "terms",
  inputRef,
}: TermsCheckboxProps) {
  return (
    <div className={styles.inputContainer}>
      <div className={styles.checkboxContainer}>
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="checkbox"
          checked={accepted}
          onChange={onChange}
        />
        <label>
          I agree to the{" "}
          <Link
            to="/terms"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.termsLink}
          >
            terms and conditions
          </Link>
        </label>
      </div>
      <PoorErrorMessage error={error} />
    </div>
  );
}
