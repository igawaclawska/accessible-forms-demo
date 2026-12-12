import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import styles from "./FormAccessibilityPage.module.css";

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <title>Terms and Conditions</title>
        <h1>Terms and Conditions</h1>
        <p>
          This site is a demo of accessible and inaccessible form patterns.
          Nothing you enter in its forms is stored or sent anywhere.
        </p>
        <p>
          <Link to="/">Back to the form</Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
