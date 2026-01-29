// src/pages/ContactUs.jsx
import React from "react";
import "./ContactUs.css";
import contactImage from "../assets/images/contact-image.jpg"; // adjust path if needed

const ContactUs = () => {
  return (
    <section id="contact-us" className="contact-us-section">
      <div className="section-header animate-on-scroll">
        <h2>Contact Us</h2>
        <p>
          We'd love to hear from you. Get in touch with our team or find out
          more about us.
        </p>
      </div>

      <div className="contact-content">
        <img
          src={contactImage}
          alt="Contact Us"
          className="animate-on-scroll contact-image"
        />
      </div>
    </section>
  );
};

export default ContactUs;
