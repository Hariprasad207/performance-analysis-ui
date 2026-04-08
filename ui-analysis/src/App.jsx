import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Layout/Navbar"
import Home from "./components/pages/Home.jsx";
import AnalysisPage from "./components/pages/AnalysisPage.jsx";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/analysis" element={<AnalysisPage />} />
        <Route path="/dashboard" element={<AnalysisPage />} />
      </Routes>
    </Router>
  );
}

export default App;