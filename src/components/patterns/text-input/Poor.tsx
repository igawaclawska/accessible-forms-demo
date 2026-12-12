import type { TextInputProps } from "../types";
import PoorErrorMessage from "../../ui/PoorErrorMessage";
import styles from "./Poor.module.css";

export default function TextInputPoorA11y({
  id,
  type,
  label,
  name,
  value,
  onChange,
  error,
  helperText,
}: TextInputProps) {
  return (
    <div className={styles.inputContainer}>
      <label>{label}</label>
      <input
        id={id}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={helperText}
      />
      <PoorErrorMessage error={error} />
    </div>
  );
}
