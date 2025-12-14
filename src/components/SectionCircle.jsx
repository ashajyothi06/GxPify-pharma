import React from "react";
import heroImg from "../assets/onlybest.jpg"; 
// ⬆️ replace with your image path (download & place image in assets)

export default function SectionCircle() {
  return (
    <section className="home-hero">
      <div className="home-hero-inner">
        {/* LEFT CONTENT */}
        <div className="hero-text">
          <h1>Only the best will do</h1>

          <p>
            As a trusted and highly experienced GMP professional service
            provider, we attract the best people in our field and we have
            highly qualified experts operating across all of our key markets
            – from Europe, the US and South America to Japan, China, South
            Korea, India and more – all well versed in the latest relevant
            standards.
          </p>

          <p>
            Our clients routinely commend us for the calibre of our
            professionals, the quality of our reports, the reliable
            consistency of everything we do, the high level of customer
            service we provide, and the overall quality of what we deliver.
          </p>

          <button className="hero-btn">Contact Us</button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-image-wrapper">
          <div className="hero-image-circle">
            <img src={heroImg} alt="GMP Professional" />
          </div>
        </div>
      </div>
    </section>
  );
}
