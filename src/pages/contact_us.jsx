import React from "react";
import { Link } from "react-router-dom";
import "./contact.css";

export default function Contact() {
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
        <h1>Contact Us</h1>

        <div className="contact-box">
          <p className="contact-item">
            <span>Email:</span> goaevents@contact.com
          </p>

          <p className="contact-item">
            <span>Phone:</span> +91 9876543210
          </p>

          <p className="contact-item">
            <span>Address:</span> Goa Tourism Office, Panaji, Goa
          </p>

          <p className="contact-item">
            <span>Instagram:</span> @goa_events_official
          </p>

          <p className="contact-item">
            <span>Website:</span> www.goaevents.com
          </p>
        </div>
      </div>
    </div>
  );
}
