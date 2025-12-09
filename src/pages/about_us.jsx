import React from "react";
import { Link } from "react-router-dom";
import "./about.css";

export default function AboutUs() {
  return (
    <div className="overlay-bg">
      {/* NAVBAR */}
      <div className="navbar">
        <div className="logo">
          <img src="/images/coconut.png" alt="Logo" />
        </div>

        <div className="nav-center">
          <Link to="/home">Home</Link>
          <Link to="/explore">Explore Events</Link>
          <Link to="/register">Registration</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/about">About Us</Link>
          <Link to="/sponsor">Sponsorship</Link>
          <Link to="/volunteer">Volunteer</Link>
        </div>

        <div className="profile">
          <img
            src="https://cdn-icons-png.flaticon.com/512/201/201623.png"
            alt="User Profile"
          />
        </div>
      </div>

      {/* PAGE CONTENT */}
      <div className="overlay">
        <h1>About Us</h1>

        <div className="about-box">
          <p>
            <span className="highlight">Events of Goa</span> is a platform
            dedicated to showcasing the vibrant and diverse events happening
            across Goa. From cultural festivals, beach carnivals, food fests,
            music concerts, to village traditions — everything is in one place.
          </p>

          <p>
            Our mission is to help both locals and tourists discover, explore,
            and enjoy the beauty and excitement of Goa’s celebrations.
          </p>

          <p>
            We provide updated details of events happening in Panaji, Calangute,
            Baga, Anjuna, Margao, Vasco, and more.
          </p>

          <p>
            Whether you're planning your next adventure or simply exploring —{" "}
            <span className="highlight">
              we ensure you never miss an event in Goa!
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
