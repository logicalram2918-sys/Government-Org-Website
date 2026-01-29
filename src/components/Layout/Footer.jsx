// src/components/Layout/Footer.jsx
import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom"; // Use Link for internal navigation

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section animate-on-scroll">
          <h3>अर्थ संवाद</h3>
          <p>Empowering MSMEs for a stronger economy.</p>
        </div>
        <div className="footer-section animate-on-scroll">
          <h3>Quick Links</h3>
          <ul>
            {/* Footer links also use Link */}
            <li>
              <Link to="/">Introduction</Link>
            </li>
            <li>
              <Link to="/quote-unquote">About Us</Link>
            </li>
            <li>
              <Link to="/gallery">Gallery</Link>
            </li>
            <li>
              <Link to="/conclave">National MSME Conclave 2025</Link>
            </li>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
          </ul>
        </div>
        <div className="footer-section animate-on-scroll">
          <h3>Contact Info</h3>
          <p>Phone: +91 80873 69412</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} अर्थ संवाद. All rights reserved
          <span className="mobile-break">
            <br />
          </span>
          Developed by Ram Gopal Deshpande. (+919699144585)
        </p>
      </div>
    </footer>
  );
};

export default Footer;
