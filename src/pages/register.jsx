import React, { useState } from "react";
import "./register.css";
import Navbar from "../components/navbar";

const Registration = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    category: "",
    notes: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("🎉 Your registration is successful!");
    setFormData({
      fullname: "",
      email: "",
      phone: "",
      category: "",
      notes: "",
    });
  };

  return (
    <>
      <Navbar />

      <div className="reg-container">
        <h2>Event Registration</h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="fullname">Full Name</label>
          <input
            id="fullname"
            type="text"
            placeholder="Enter your full name"
            required
            value={formData.fullname}
            onChange={handleChange}
          />

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            required
            value={formData.email}
            onChange={handleChange}
          />

          <label htmlFor="phone">Phone Number</label>
          <input
            id="phone"
            type="tel"
            placeholder="Enter your phone number"
            required
            value={formData.phone}
            onChange={handleChange}
          />

          <label htmlFor="category">Select Event Category</label>
          <select
            id="category"
            required
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">Choose a category</option>
            <option>Music Festivals</option>
            <option>Cultural Events</option>
            <option>Nightlife</option>
            <option>Food & Drink</option>
            <option>Outdoor Activities</option>
          </select>

          <label htmlFor="notes">Additional Notes</label>
          <textarea
            id="notes"
            rows="4"
            placeholder="Enter any notes here..."
            value={formData.notes}
            onChange={handleChange}
          ></textarea>

          <button type="submit">Register Now</button>
        </form>
      </div>
    </>
  );
};

export default Registration;
