// src/App.jsx
import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

// Layout Components
import Header from "./components/Layout/Header.jsx";
import Footer from "./components/Layout/Footer.jsx";

// Page Components
import HomePage from "./Pages/HomePage.jsx";
import QuoteUnquote from "./Pages/QuoteUnquote.jsx";
import Gallery from "./Pages/Gallery.jsx";
import UpcomingMSMECconclave from "./Pages/UpcomingMSMECconclave.jsx";
import ContactUs from "./Pages/ContactUs.jsx";

function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elementsToObserve = document.querySelectorAll(".animate-on-scroll");
    elementsToObserve.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <div className="App">
      <Header />
      {/* Add spacing below fixed header */}
      <div className="header-placeholder" />{" "}
      {/* or use <div className="pt-20" /> if using Tailwind */}
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/quote-unquote" element={<QuoteUnquote />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/conclave" element={<UpcomingMSMECconclave />} />
          <Route path="/contact" element={<ContactUs />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
