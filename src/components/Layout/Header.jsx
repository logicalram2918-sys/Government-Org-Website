import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logoImage from "../../assets/images/aa.jpg"; // Adjust if Header.jsx is deeper
import "./Header.css";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const location = useLocation();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsSticky(scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`header ${isSticky ? "sticky" : ""}`}>
      <div className="container mx-auto px-4 py-2 flex justify-between items-center">
        <Link to="/" className="logo text-xl font-bold text-white">
          <img
            src={logoImage}
            alt="Logo"
            className="h-10"
            style={{
              height: "65px",
              width: "auto",
              objectFit: "contain",
            }}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className={`hidden md:flex space-x-6 ${
            isSticky ? "scrolled-nav" : ""
          }`}
        >
          <Link to="/" className={`nav-link ${isActive("/") ? "active" : ""}`}>
            Home
          </Link>
          <Link
            to="/quote-unquote"
            className={`nav-link ${isActive("/quote-unquote") ? "active" : ""}`}
          >
            About Us
          </Link>
          <Link
            to="/gallery"
            className={`nav-link ${isActive("/gallery") ? "active" : ""}`}
          >
            Gallery
          </Link>
          <Link
            to="/conclave"
            className={`nav-link ${isActive("/conclave") ? "active" : ""}`}
          >
            National MSME Conclave 2025
          </Link>
          <Link
            to="/contact"
            className={`nav-link ${isActive("/contact") ? "active" : ""}`}
          >
            Contact
          </Link>
        </nav>

        {/* Mobile Menu Toggle Button */}
        <button className="md:hidden text-white" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`mobile-menu-panel md:hidden ${
          isMobileMenuOpen ? "open" : ""
        }`}
      >
        <nav className="flex flex-col items-center space-y-4 py-4">
          <Link to="/" className="nav-link" onClick={toggleMobileMenu}>
            Home
          </Link>
          <Link
            to="/quote-unquote"
            className="nav-link"
            onClick={toggleMobileMenu}
          >
            About Us
          </Link>
          <Link to="/gallery" className="nav-link" onClick={toggleMobileMenu}>
            Gallery
          </Link>
          <Link to="/conclave" className="nav-link" onClick={toggleMobileMenu}>
            National MSME Conclave 2025
          </Link>
          <Link to="/contact" className="nav-link" onClick={toggleMobileMenu}>
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
