import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "../components/layout/Navbar";

import Home from "../pages/Home";
import Products from "../pages/Products";
import Services from "../pages/Services";
import About from "../pages/About";
import Contact from "../pages/Contact";
import ThankYou from "../pages/ThankYou";
import RevenueRecoveryAssessment from "../pages/RevenueRecoveryAssessment";
import SampleReport from "../pages/SampleReport";

export default function AppRoutes() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/products"
          element={<Products />}
        />

        <Route
          path="/services"
          element={<Services />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />
        <Route
  path="/revenue-recovery-assessment"
  element={<RevenueRecoveryAssessment />}
/>
<Route
  path="/SampleReport"
  element={<SampleReport />}
/>
      <Route
  path="/thank-you"
  element={<ThankYou />}
/>

      </Routes>

    </BrowserRouter>
  );
}