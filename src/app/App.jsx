import { HashRouter as Router, Routes, Route } from "react-router-dom";
import FormPage from "../pages/FormPage";
import SuccessPage from "../pages/SuccessPage";
import TermsPage from "../pages/TermsPage";

import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FormPage key="better" variant="better" />} />
        <Route path="/poor-accessibility" element={<FormPage key="poor" variant="poor" />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/terms" element={<TermsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
