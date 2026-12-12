import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <p className={styles.footerBrand}>Accessible Forms Demo</p>
        <nav className={styles.footerNav}>
          <a
            href="https://github.com/igawaclawska/accessible-forms-demo"
            className={styles.footerLink}
          >
            GitHub
          </a>
        </nav>
        <p className={styles.footerCopyright}>
          &copy; {new Date().getFullYear()} Iga Waclawska. Released under the
          MIT License.
        </p>
      </div>
    </footer>
  );
}
