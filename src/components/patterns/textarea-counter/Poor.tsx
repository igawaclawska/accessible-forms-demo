import type { TextareaCounterProps } from "../types";
import PoorErrorMessage from "../../ui/PoorErrorMessage";
import styles from "./Poor.module.css";

export default function TextareaInputPoorA11y({
  id,
  label,
  name,
  value,
  onChange,
  error,
  helperText,
  maxLength,
}: TextareaCounterProps) {
  return (
    <div className={styles.inputContainer}>
      <label>{label}</label>
      <textarea
        id={id}
        name={name}
        rows={2}
        value={value}
        onChange={onChange}
        maxLength={maxLength}
        placeholder={helperText}
      />
      <PoorErrorMessage error={error} />
    </div>
  );
}
