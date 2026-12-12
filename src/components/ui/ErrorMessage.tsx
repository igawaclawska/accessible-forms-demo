import ErrorIcon from "./ErrorIcon";
import styles from "./ErrorMessage.module.css";

export default function ErrorMessage({
  error,
  id,
}: {
  error?: string;
  id?: string;
}) {
  if (!error) return null;
  return (
    <div className={styles.errorMsg} id={id} aria-live="polite">
      <span className={styles.errorSpan} aria-hidden="true">
        <ErrorIcon aria-hidden={true} />
      </span>
      {error}
    </div>
  );
}
