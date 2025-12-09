import React from "react";
import "./home.css";   // We will create this file next

// Import Images
import sunburn from "../images/sunburn.webp";
import iffi from "../images/iffi.jpeg";
import motoverse from "../images/motoverse.jpg.avif";
import purplefest from "../images/puplfest.webp";

import holi from "../images/holi.jpg";
import christmas from "../images/christ.jpg";
import narkasur from "../images/narkasur.jpg";
import saojiao from "../images/sao jao.jpg";

import coconutLogo from "../images/coconut.png";



export default function home() {
  return (
    <div className="overlay">

      {/* NAVBAR */}
      <div className="navbar">
        <div className="logo">
          <img src={coconutLogo} alt="Logo" />
        </div>

        <div className="nav-center">
          <a href="/home">Home</a>
          <a href="/explore">Explore Events</a>
          <a href="/register">Registration</a>
          <a href="/contact">Contact Us</a>
          <a href="/about">About Us</a>
          <a href="/sponsorship">Sponsorship</a>
          <a href="/volunteer">Volunteer</a>
        </div>

        <div className="profile">
          <img src="https://cdn-icons-png.flaticon.com/512/201/201623.png" alt="User Profile" />
        </div>
      </div>

      {/* Main Content */}
      <h1>Events of Goa</h1>
      <h3>Welcome to events happening in Goa</h3>

      <div className="content-box">
        <h2>Upcoming Events</h2>
        <p>Goa hosts a vibrant mix of cultural, music, and traditional festivals...</p>
        <p>Stay tuned for exciting happenings across Goa!</p>

        {/* International Events */}
        <div className="event-gallery">
          <h2>International Events</h2>
          <div className="scroll-container">
            <img src={sunburn} alt="Sunburn Festival" />
            <img src={iffi} alt="IFFI Goa" />
            <img src={motoverse} alt="Motoverse Goa" />
            <img src={purplefest} alt="Purple Fest" />
          </div>
        </div>

        {/* State Events */}
        <div className="event-gallery">
          <h2>State Events</h2>
          <div className="scroll-container">
            <img src={holi} alt="Holi Festival" />
            <img src={christmas} alt="Christmas" />
            <img src={narkasur} alt="Narkasur Parade" />
            <img src={saojiao} alt="Sao Jao Festival" />
          </div>
        </div>
      </div>
    </div>
  );
}
