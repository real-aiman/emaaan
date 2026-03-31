import React from "react";
import "./Project6.css";

// Correct relative path
import frontImage from "../assets/image_0.png";
import backImage from "../assets/image_1.png";

function Project6() {
  return (
    <div className="card-container">
      <div className="card">
        <div className="card-face card-front">
          <img src={frontImage} alt="front" height="250" width="220" />
        </div>

        <div className="card-face card-back">
          <img src={backImage} alt="back" height="250" width="220" />
        </div>
      </div>
    </div>
  );
}

export default Project6;