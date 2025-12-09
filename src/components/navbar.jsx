import React from "react";
import "./Navbar.css";

export default function Navbar() {
  return (
    <div className="navbar">
      <div className="logo">
        <img src="/images/coconut.png" alt="Logo" />
      </div>

      <div className="nav-center">
        <a href="/home">Home</a>
        <a href="/explore">Explore Events</a>
        <a href="/register">Registration</a>
        <a href="/contact_us">Contact Us</a>
        <a href="/about_us">About Us</a>
        <a href="/sponsorship">Sponsorship</a>
        <a href="/volunteer">Volunteer</a>
      </div>

      <div className="profile">
        <img
          src="https://cdn-icons-png.flaticon.com/512/201/201623.png"
          alt="User Profile"
        />
      </div>
    </div>
  );
}
