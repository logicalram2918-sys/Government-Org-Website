// src/pages/HomePage.jsx
import React from "react";
import "./HomePage.css"; // Component-specific CSS

// Import your two existing photos. Adjust paths if your images are elsewhere.
import photo1 from "../assets/images/msme-photo-1.jpg";
import photo2 from "../assets/images/msme-photo-2.jpg";

// Import the new large banner photo
// IMPORTANT: Replace this placeholder import with your actual image path
// For example: import FiveTrillionBanner from "../assets/images/5-trillion-banner.png";
import FiveTrillionBanner from "../assets/images/image.png";
import FiveTrillionBanner2 from "../assets/images/woman-giving-speech.jpg";
import NewMiddleImage from "../assets/images/middle.jpg";
// import MSMEContentImage from "../assets/images/msme-content-photo.jpg"; // Replace with your actual filename
// Change path/filename accordingly
// Assuming this is the correct path for your "5 Trillion & Beyond" image

const HomePage = () => {
  return (
    <section className="home-page-section">
      {/* Hero section for the homepage (Empowering India's MSME Ecosystem) */}
      <div className="hero-section">
        <div className="hero-content animate-on-scroll">
          <h1 className="hero-title">Empowering India's MSME Ecosystem</h1>
          <p className="hero-subtitle">
            Driving economic growth and equitable development through focused
            support for Micro and Small Enterprises.
          </p>
        </div>
        {/* The container for the large banner image will be placed right after the hero-section */}
      </div>
      {/* NEW: Large Photo Section - Placed directly after the hero-section */}
      {/* Added a 'container' div inside this section for consistent layout */}
      <div className="image-banner-section">
        <img
          src={FiveTrillionBanner}
          alt="5 Trillion Banner"
          className="banner-image"
          loading="lazy"
        />
        <img
          src={FiveTrillionBanner2}
          alt="MSME Banner"
          className="banner-image"
          loading="lazy"
        />
        <img
          src={NewMiddleImage}
          alt="Middle Image"
          className="banner-image"
          loading="lazy"
        />
      </div>
      <div className="introduction-content">
        <div className="photos-section animate-on-scroll">
          <img
            src={photo2}
            alt="MSME Initiative Photo 2"
            className="photo card"
            loading="lazy"
          />
        </div>
        <div className="text-section animate-on-scroll">
          <h2>MSME: KEY TO $5 TRILLION ECONOMY</h2>
          <p>
            MSMEs are vital for economic growth, significantly contributing to
            GDP, employment, and exports. The goal is to raise India's GDP to $5
            trillion, with MSMEs expected to contribute 50% of this growth.
            Micro, small and medium enterprises (MSMEs) are considered as the
            main drivers of economic growth, They contribute significantly to
            GDP, employment, and exports. Bharat's MSMEs make up 90% of all
            industrial enterprises, contributing 31% of GDP, 45% of total
            industrial value added and 48% of merchandise exports. The present
            ambition of lifting India’s GDP to $5 trillion envisages the
            contribution of MSMEs to rise to 50%.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HomePage;
