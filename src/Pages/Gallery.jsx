import React, { useState } from "react";
import "./Gallery.css";

// Images
import first from "../assets/images/first.jpg";
import second from "../assets/images/second.jpg";
import third from "../assets/images/third.jpg";
import fourth from "../assets/images/four.jpg";
import fifth from "../assets/images/fifth.jpg";
import sixth from "../assets/images/sixth.jpg";
import eighth from "../assets/images/eighth.jpg";
import ninth from "../assets/images/ninth.jpg";
import tenth from "../assets/images/tenth.jpg";

// Data
const galleryItems = [
  {
    src: ninth,
    alt: "Facilitator explaining workshop material",
    title: "Interactive Skill Development Workshop in Progress",
    category: "workshops",
  },
  {
    src: first,
    alt: "Chief guest lighting lamp at MSME event",
    title: "Inaugural Lamp Lighting Ceremony at MSME Conclave 2024",
    category: "events",
  },
  {
    src: second,
    alt: "Participants engaged in workshop activities",
    title: "Entrepreneurs Learning New Skills at the Workshop",
    category: "workshops",
  },
  {
    src: third,
    alt: "Business professionals networking at event",
    title: "Industry Leaders Exchanging Ideas at Networking Session",
    category: "collaboration",
  },
  {
    src: fourth,
    alt: "Executives signing partnership agreement",
    title: "MoU Signing Between Industry and Academia",
    category: "events",
  },
  {
    src: fifth,
    alt: "Dignitaries shaking hands after signing",
    title: "Strategic Partnership Agreement Signing Ceremony",
    category: "events",
  },
  {
    src: sixth,
    alt: "Representatives from different organizations collaborating",
    title: "Cross-Industry Collaboration Agreement Signed",
    category: "collaborations",
  },
  {
    src: eighth,
    alt: "Audience attending conference session",
    title: "Keynote Address at MSME Business Summit",
    category: "events",
  },

  {
    src: tenth,
    alt: "Panel discussion with industry experts",
    title: "Expert Panel Discussion on Market Trends",
    category: "events",
  },
];

const categories = ["All", "Events", "Workshops", "Collaborations"];

const Gallery = () => {
  const [filter, setFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredItems =
    filter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter.toLowerCase());

  const openLightbox = (index) => {
    setSelectedImage(filteredItems[index].src);
    setCurrentIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigate = (direction) => {
    let newIndex;
    if (direction === "prev") {
      newIndex =
        (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    } else {
      newIndex = (currentIndex + 1) % filteredItems.length;
    }
    setSelectedImage(filteredItems[newIndex].src);
    setCurrentIndex(newIndex);
  };

  return (
    <section id="gallery" className="gallery-section">
      <div className="section-header animate-on-scroll">
        <h2>Our Photo Gallery</h2>
        <p>A visual journey through our events, workshops, and milestones.</p>
      </div>

      <div className="gallery-filters animate-on-scroll">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? "active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="gallery-grid animate-on-scroll">
        {filteredItems.map((item, index) => (
          <div
            className="gallery-item card group"
            key={index}
            onClick={() => openLightbox(index)}
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="group-hover-scale-105"
            />
          </div>
        ))}
        {filteredItems.length === 0 && (
          <p className="no-images-message animate-on-scroll">
            No images found for this category.
          </p>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="lightbox">
          <div className="lightbox-content">
            <span className="close-btn" onClick={closeLightbox}>
              &times;
            </span>
            <img src={selectedImage} alt={filteredItems[currentIndex].alt} />
            <div className="lightbox-nav">
              <button className="nav-btn prev" onClick={() => navigate("prev")}>
                &#10094;
              </button>
              <button className="nav-btn next" onClick={() => navigate("next")}>
                &#10095;
              </button>
            </div>
            <div className="lightbox-caption">
              {filteredItems[currentIndex].title}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
