// src/pages/Introduction.jsx
import React from "react";
import "./Introduction.css"; // Component-specific CSS

// Pexels image (example, replace with actual suitable image)
// Make sure this image is in your public folder or accessible URL
const HERO_IMAGE_URL =
  "https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";

const Introduction = () => {
  return (
    <section id="introduction" className="introduction-section">
      <div
        className="hero-section"
        style={{ backgroundImage: `url(${HERO_IMAGE_URL})` }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content animate-on-scroll">
          <h1 className="hero-title">
            Empowering MSMEs for a Stronger Economy
          </h1>
          <p className="hero-subtitle">
            Dedicated to fostering growth, innovation, and self-reliance among
            Micro, Small, and Medium Enterprises.
          </p>
          <div className="hero-actions">
            <a href="#msme-conclave" className="btn btn-primary">
              Learn More
            </a>
            <a href="#contact-us" className="btn btn-secondary">
              Contact Us
            </a>
          </div>
        </div>
      </div>

      <div className="introduction-content">
        <h2 className="animate-on-scroll">Our Mission</h2>
        <p className="animate-on-scroll">
          At GovOrg, our mission is to facilitate the sustainable growth and
          competitiveness of MSMEs by providing comprehensive support, policy
          advocacy, and access to resources. We aim to create an ecosystem where
          every enterprise, regardless of its size, can thrive and contribute
          significantly to national development.
        </p>

        <h2 className="animate-on-scroll">Why MSMEs Matter</h2>
        <p className="animate-on-scroll">
          Micro, Small, and Medium Enterprises (MSMEs) are the backbone of our
          economy, driving innovation, employment generation, and inclusive
          growth. They play a crucial role in diversifying industrial
          production, promoting regional development, and fostering
          entrepreneurial spirit across the nation. We believe that by
          strengthening MSMEs, we are investing in the future prosperity and
          resilience of our society.
        </p>

        <p className="animate-on-scroll">
          Our initiatives range from financial assistance programs and skill
          development workshops to market linkage facilitation and technological
          adoption support. We work closely with stakeholders, industry experts,
          and government bodies to ensure that our policies and programs are
          responsive to the evolving needs of the MSME sector.
        </p>
      </div>
    </section>
  );
};

export default Introduction;
