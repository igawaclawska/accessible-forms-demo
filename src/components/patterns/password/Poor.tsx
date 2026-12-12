import type { PasswordProps } from "../types";
import PoorErrorMessage from "../../ui/PoorErrorMessage";
import styles from "./Poor.module.css";

export default function PasswordInputPoorA11y({
  id,
  label,
  name,
  value,
  onChange,
  error,
  helperText,
  inputRef,
}: PasswordProps) {
  return (
    <div className={styles.inputContainer}>
      <label>{label}</label>

      <input
        ref={inputRef}
        id={id}
        type="password"
        name={name}
        value={value}
        onChange={onChange}
        placeholder={helperText}
      />
      <PoorErrorMessage error={error} />
    </div>
  );
}
