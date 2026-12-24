
import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Link,
} from "react-router-dom";

// Global Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import SuccessStoriesPage from "./pages/SuccessStoriesPage";
import CareersPage from "./pages/CareersPage";
import FinancialAnalysisPage from "./pages/FinancialAnalysisPage";
import ContactUsPage from "./pages/ContactUsPage";
import LoginPage from "./pages/LoginPage";
import GetStartedPage from "./pages/GetStartedPage";
import WhatsAppChat from "./components/WhatsAppChat";

// Temporary page for pages we haven't created yet
function ComingSoon({ title }) {
  return (
    <section
      style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "40px 20px",
        fontFamily: "Arial, sans-serif",
        background: "#f7f7f7",
      }}
    >
      <h1 style={{ color: "#151b2b" }}>{title}</h1>

      <p style={{ color: "#666" }}>
        This page is under development. Stay tuned!
      </p>

      <Link
        to="/"
        style={{
          background: "#ea652c",
          color: "white",
          padding: "12px 25px",
          textDecoration: "none",
          borderRadius: "6px",
          marginTop: "15px",
        }}
      >
        Back to Home
      </Link>
    </section>
  );
}

// Scroll to top when navigating between pages
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Main Application Content
function AppContent() {
  return (
    <>
      {/* Scroll to top */}
      <ScrollToTop />

      {/* Global Navbar */}
      <Navbar />

      {/* Page Content */}
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<AboutPage />} />

        <Route path="/services" element={<ServicesPage />} />

        <Route
          path="/success-stories"
          element={<SuccessStoriesPage />}
        />

        <Route
          path="/careers"
          element={<CareersPage />}
        />

        <Route
          path="/financial-analysis"
          element={<FinancialAnalysisPage />}
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        {/* Get Started Booking Page */}
        <Route
          path="/get-started"
          element={<GetStartedPage />}
        />

        <Route
          path="/contact"
          element={<ContactUsPage />}
        />

        <Route
          path="*"
          element={<ComingSoon title="404 - Page Not Found" />}
        />
      </Routes>
      <WhatsAppChat />

      {/* Global Footer */}
      <Footer />
    </>
  );
}

// Main App Component
function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
