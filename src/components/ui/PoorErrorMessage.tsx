import ErrorIcon from "./ErrorIcon";
import styles from "./PoorErrorMessage.module.css";

export default function PoorErrorMessage({ error }: { error?: string }) {
  if (!error) return null;
  return (
    <div className={styles.errorMsg}>
      <span className={styles.errorSpan}>
        <ErrorIcon />
      </span>
      {error}
    </div>
  );
}
