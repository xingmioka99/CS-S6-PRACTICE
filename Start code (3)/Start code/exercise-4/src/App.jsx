import React, { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { ALL_IMAGES } from "./data/imagesData.js";

export function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!ALL_IMAGES || ALL_IMAGES.length === 0) {
    return <p>No images available</p>;
  }

  const handleRight = () => {
    setCurrentIndex((prev) => (prev + 1) % ALL_IMAGES.length);
  };

  const handleLeft = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + ALL_IMAGES.length) % ALL_IMAGES.length
    );
  };

  const currentImage = ALL_IMAGES[currentIndex];

  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <button onClick={handleLeft}>
          <FaArrowLeft />
        </button>

        <img
          src={currentImage.src}
          alt={currentImage.alt}
          style={{
            width: "300px",
            height: "200px",
            objectFit: "cover",
            margin: "0 20px",
            borderRadius: "10px",
          }}
        />

        <button onClick={handleRight}>
          <FaArrowRight />
        </button>
      </div>

      <p>
        Image {currentIndex + 1} / {ALL_IMAGES.length}
      </p>
    </div>
  );
}

export default Carousel;