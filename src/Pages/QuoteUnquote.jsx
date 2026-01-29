// src/Pages/QuoteUnquote.jsx
import React, { useEffect } from "react";
import "./QuoteUnquote.css";
// Import the ArthaSanvaad logo (assuming you place it in src/assets)
import partnersImage from "../assets/images/partners.png"; // Adjust filename if different

const QuoteUnquote = () => {
  useEffect(() => {
    // This effect runs whenever the component mounts
  }, []);

  return (
    <div className="quote-unquote-page">
      {/* Hero/Intro Section for the page */}
      <section className="quote-hero-section">
        <div className="container">
          <h1 className="hero-title">
            About Us: Empowering India's Growth Engine
          </h1>
          <p className="hero-subtitle">
            We are dedicated to fostering a vibrant and resilient ecosystem for
            Micro, Small, and Medium Enterprises (MSMEs) across India. Our
            mission is to unlock the full potential of these enterprises,
            recognizing their pivotal role in driving economic growth, creating
            employment, and ensuring equitable development for all.
          </p>
        </div>
      </section>

      {/* Main content container for the sections */}
      <div className="container main-content-container">
        <div className="statement-row">
          {/* --- MSME Quote Section --- */}
          <section className="msme-quote-section statement-section">
            <div className="statement-card">
              <p className="card-quote">
                "MSMEs galvanize India’s economy with income generation and job
                creation, and there is an ever-increasing demand for financing
                for businesses to rebuild and grow." <br />
                <br />
                <p className="card-source">
                  - ASSOCHAM (Associated Chambers of Commerce and Industry of
                  India)
                </p>
                <br /> "MSMEs help build strong communities by creating jobs and
                supporting local economies." <br />
                <br />
                <p className="card-source">
                  - Managing Director, International Monetary Fund (IMF)
                </p>
                <br />
                "Small businesses have big impact — they lead innovation and
                drive everyday growth." <br />
                <br />
                <p className="card-source">
                  - UNIDO, United Nations Industrial Development Organization
                </p>
              </p>
            </div>
          </section>

          {/* --- ArthaSanvaad Vision Section with Logo --- */}
          <section className="arthasanvaad-vision-section statement-section">
            <div className="statement-card">
              <h2 className="card-title">OUR VISION</h2>
              <p className="card-text">
                To be a transformative platform that empowers Micro, Small, and
                Medium Enterprises (MSMEs) by fostering seamless financial
                access, driving economic growth, and strengthening India's
                entrepreneurial ecosystem.
              </p>
            </div>
          </section>

          {/* --- ArthaSanvaad Mission Section with Logo --- */}
          <section className="arthasanvaad-mission-section statement-section">
            <div className="statement-card">
              <h2 className="card-title">OUR MISSION</h2>
              <p className="card-text">
                • <b>Facilitate Financial Access:</b>
                <br />
                Enable MSMEs to connect with financial institutions
                effortlessly, ensuring fair and transparent access to capital
                and government schemes.
                <br />
                <br />• <b>Encourage Economic Progress:</b>
                <br />
                Support businesses in expanding, innovating, and creating jobs
                to contribute to India’s $5 trillion economic vision.
                <br />
                <br />• <b>Strengthen Collaboration:</b>
                <br />
                Bridge the gap between entrepreneurs and financial institutions,
                fostering mutual trust and understanding for successful business
                financing.
                <br />
                <br />• <b>Empower Entrepreneurs:</b>
                <br />
                Provide structured, well-organized avenues for business owners
                to navigate financial complexities, ensuring they receive the
                support needed to thrive.
              </p>
            </div>
          </section>
        </div>
      </div>
      {/* --- Our Partners Title and Image --- */}
      <div className="quote-partners-section">
        <h2 className="partners-title">Our Partners</h2>
        <div className="quote-image-container">
          <img src={partnersImage} alt="Our Partners" className="quote-image" />
        </div>
      </div>
    </div>
  );
};

export default QuoteUnquote;
