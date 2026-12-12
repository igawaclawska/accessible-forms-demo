import { HashRouter as Router, Routes, Route } from "react-router-dom";
import EnhancedAccessibilityPage from "./pages/EnhancedAccessibilityPage";
import PoorAccessibilityPage from "./pages/PoorAccessibilityPage";
import SuccessPage from "./pages/SuccessPage";
import TermsPage from "./pages/TermsPage";

import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<EnhancedAccessibilityPage />} />
        <Route path="/poor-accessibility" element={<PoorAccessibilityPage />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/terms" element={<TermsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
