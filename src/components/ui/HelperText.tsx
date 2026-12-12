import styles from "./HelperText.module.css";

export default function HelperText({
  id,
  helperText,
}: {
  id: string;
  helperText?: string;
}) {
  if (!helperText) return null;
  return (
    <p id={id} className={styles.helperText}>
      {helperText}
    </p>
  );
}
