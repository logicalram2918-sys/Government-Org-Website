// src/pages/NationalMSMEConclave2025.jsx

import React, { useState } from "react";
import "./UpcomingMSMECconclave.css";
import eventImage from "../assets/images/conclave.png";
import gallery1 from "../assets/images/gallery1.jpg";
import gallery2 from "../assets/images/gallery2.jpg";
import gallery3 from "../assets/images/gallery3.jpg";
import gallery4 from "../assets/images/gallery4.jpg";
import gallery5 from "../assets/images/gallery5.jpg";
import gallery6 from "../assets/images/gallery6.jpg";
import gallery7 from "../assets/images/gallery7.jpg";
import gallery8 from "../assets/images/gallery8.jpg";
import gallery9 from "../assets/images/gallery9.jpg";

const galleryImages = [
  gallery1,
  gallery2,
  gallery3,
  gallery4,
  gallery5,
  gallery6,
  gallery7,
  gallery8,
  gallery9,
];

const NationalMSMEConclave2025 = () => {
  const [zoomedImage, setZoomedImage] = useState(null);

  const openZoom = (img) => {
    setZoomedImage(img);
  };

  const closeZoom = () => {
    setZoomedImage(null);
  };

  return (
    <section id="msme-conclave" className="conclave-section">
      <div className="section-header animate-on-scroll">
        <h2>National MSME Conclave 2025</h2>
      </div>

      <div className="conclave-overview">
        <div className="overview-content animate-on-scroll">
          <h3>Event Recap</h3>
          <p>
            The MSME Conclave 2025 successfully brought together visionaries,
            industrialists, policymakers, and entrepreneurs to discuss and
            collaborate on empowering India's MSME sector.
          </p>

          <div className="conclave-info-cards">
            <div className="info-card card animate-on-scroll">
              <h4>Event Gallery Drive</h4>
              <a
                href="https://drive.google.com/file/d/1ajrNnPRxdpqc6JhcU6deatvZFZDSG9Mq/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{
                  backgroundColor: "#ff7a29",
                  color: "white",
                  fontWeight: "bold",
                  padding: "0.75rem 1.5rem",
                  border: "none",
                  borderRadius: "8px",
                  display: "inline-block",
                  textAlign: "center",
                  transition: "background-color 0.3s ease, transform 0.2s ease",
                }}
                onMouseDown={(e) => (e.currentTarget.style.color = "white")}
                onMouseUp={(e) => (e.currentTarget.style.color = "white")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "white")}
              >
                View Full Gallery
              </a>
            </div>
            <div className="info-card card animate-on-scroll">
              <h4>Complete Event Video</h4>
              <a
                href="https://www.youtube.com/live/l4sTaBD-g7g"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{
                  backgroundColor: "#ff7a29",
                  color: "white",
                  fontWeight: "bold",
                  padding: "0.75rem 1.5rem",
                  border: "none",
                  borderRadius: "8px",
                  display: "inline-block",
                  textAlign: "center",
                  transition: "background-color 0.3s ease, transform 0.2s ease",
                }}
                onMouseDown={(e) => (e.currentTarget.style.color = "white")}
                onMouseUp={(e) => (e.currentTarget.style.color = "white")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "white")}
              >
                Watch Event Video
              </a>
            </div>
          </div>
        </div>

        <div className="overview-image animate-on-scroll group">
          <img
            src={eventImage}
            alt="MSME Conclave Event"
            className="group-hover-scale-105"
            loading="lazy"
          />
        </div>
      </div>

      {/* Gallery Section */}
      <div
        className="conclave-gallery animate-on-scroll"
        style={{ padding: "0 2rem" }}
      >
        <h3
          style={{
            textAlign: "center",
            color: "var(--primary-orange)",
            marginBottom: "2rem",
          }}
        >
          Event Highlights Gallery
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {galleryImages.map((src, index) => (
            <div
              key={index}
              className="card"
              style={{
                overflow: "hidden",
                borderRadius: "12px",
                cursor: "pointer",
              }}
              onClick={() => openZoom(src)}
            >
              <img
                src={src}
                alt={`Gallery ${index + 1}`}
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Zoom Modal */}
      {zoomedImage && (
        <div className="zoom-modal" onClick={closeZoom}>
          <div className="zoom-backdrop" />
          <img src={zoomedImage} alt="Zoomed" className="zoomed-image" />
        </div>
      )}
    </section>
  );
};

export default NationalMSMEConclave2025;
