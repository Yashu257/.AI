import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import HomePage from "./pages/HomePage";
import CoactAnalyst from "./pages/CoactAnalyst";
import VMS from "./pages/VMS";
import SmartProcurement from "./pages/SmartProcurement";
import HRAI from "./pages/HRAI";
import Product from "./pages/Product";
import MarketingSales from "./pages/MarketingSales";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/coact-analyst" element={<CoactAnalyst />} />
        <Route path="/vms" element={<VMS />} />
        <Route path="/smart-procurement" element={<SmartProcurement />} />
        <Route path="/hr" element={<HRAI />} />
        <Route path="/product" element={<Product />} />
        <Route path="/marketing" element={<MarketingSales />} />
      </Routes>
    </Router>
  );
}
