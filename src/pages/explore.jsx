import React from "react";
import "./explore.css";

export default function Explore () {
  return (
    <div className="overlay">
     <h1>Explore Events</h1>

      {/* NAVBAR */}
      <div className="navbar">
        <div className="logo">
          <img src="/images/coconut.png" alt="Logo" />
        </div>

        <div className="nav-center">
          <a link="/home">Home</a>
          <a link="/explore">Explore Events</a>
          <a link="/register">Registration</a>
          <a link="/contact">Contact Us</a>
          <a link="/about">About Us</a>
          <a link="/sponsorship">Sponsorship</a>
          <a link="/volunteer">Volunteer</a>
        </div>

        <div className="profile">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/201/201623.png"
            alt="User Profile"
          />
        </div>
      </div>

      <h1>Explore Events in Goa</h1>

      <div className="container">

        {/* MUSICAL EVENTS */}
        <div className="category-box">
          <h2>Musical Events</h2>
          <div className="event-list">

            <div className="event-card">
              <img src="/images/sunburn.webp" alt="Sunburn Festival Goa" />
              <div className="event-info">
                <h3>Sunburn Music Festival</h3>
                <p>Asia’s biggest electronic music festival.</p>
              </div>
            </div>

            <div className="event-card">
              <img src="/images/beachconcert.jpg" alt="Beach concert in Goa" />
              <div className="event-info">
                <h3>Goa Beach Concert</h3>
                <p>Live performances right by the waves.</p>
              </div>
            </div>

            <div className="event-card">
              <img src="/images/jaxbybay.jpeg" alt="Jazz by the Bay Goa" />
              <div className="event-info">
                <h3>Jazz by the Bay</h3>
                <p>Smooth jazz evenings in Panaji.</p>
              </div>
            </div>

            <div className="event-card">
              <img src="/images/rocknroll.jpeg" alt="Rock n Roll Night Goa" />
              <div className="event-info">
                <h3>Rock & Roll Night</h3>
                <p>Classic rock performances across Goa clubs.</p>
              </div>
            </div>

            <div className="event-card">
              <img src="/images/indiemusfest.png" alt="Indie Music Festival Goa" />
              <div className="event-info">
                <h3>Indie Music Fest</h3>
                <p>Showcasing fresh independent artists.</p>
              </div>
            </div>

          </div>
        </div>

        {/* CULTURAL EVENTS */}
        <div className="category-box">
          <h2>Cultural Events</h2>
          <div className="event-list">

            <div className="event-card">
              <img src="/images/carnival.jpg.avif" alt="Goa Carnival Parade" />
              <div className="event-info">
                <h3>Goa Carnival</h3>
                <p>Portugal-inspired celebration with parades and music.</p>
              </div>
            </div>

            <div className="event-card">
              <img src="/images/shigmo.jpg" alt="Shigmo Festival Goa" />
              <div className="event-info">
                <h3>Shigmo Festival</h3>
                <p>Traditional spring festival of Goa.</p>
              </div>
            </div>

            <div className="event-card">
              <img src="/images/folk.jpg" alt="Traditional Folk Dances Goa" />
              <div className="event-info">
                <h3>Folk Dance Nights</h3>
                <p>Traditional Goan dances like Fugdi & Dhalo.</p>
              </div>
            </div>

            <div className="event-card">
              <img src="/images/handicraft.jpg" alt="Handicraft Exhibition Goa" />
              <div className="event-info">
                <h3>Handicraft Exhibition</h3>
                <p>Local artisans displaying handcrafted items.</p>
              </div>
            </div>

            <div className="event-card">
              <img src="/images/good_heritage.jpeg" alt="Goa Heritage Week Celebrations" />
              <div className="event-info">
                <h3>Goa Heritage Week</h3>
                <p>Celebration of Goan history & culture.</p>
              </div>
            </div>

          </div>
        </div>

        {/* FOOD EVENTS */}
        <div className="category-box">
          <h2>Food Events</h2>
          <div className="event-list">

            <div className="event-card">
              <img src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327" alt="Goa Seafood Festival" />
              <div className="event-info">
                <h3>Goa Seafood Festival</h3>
                <p>Fresh seafood and coastal delicacies.</p>
              </div>
            </div>

            <div className="event-card">
              <img src="/images/spice.webp" alt="Spice Route Food Fest" />
              <div className="event-info">
                <h3>Spice Route Food Fest</h3>
                <p>Celebrating Goa’s spice-rich cuisine.</p>
              </div>
            </div>

            <div className="event-card">
              <img src="/images/street_food.JPG" alt="Street Food Fiesta Goa" />
              <div className="event-info">
                <h3>Street Food Fiesta</h3>
                <p>Local vendors serving authentic Goan snacks.</p>
              </div>
            </div>

            <div className="event-card">
              <img src="/images/feni.jpg" alt="Feni and Tapas Night" />
              <div className="event-info">
                <h3>Feni & Tapas Night</h3>
                <p>Goan drinks paired with tapas.</p>
              </div>
            </div>

            <div className="event-card">
              <img src="https://images.unsplash.com/photo-1550547660-d9450f859349" alt="Beach BBQ Festival Goa" />
              <div className="event-info">
                <h3>Beach BBQ Festival</h3>
                <p>Barbecues by the shore with live music.</p>
              </div>
            </div>

          </div>
        </div>

        {/* FESTIVAL EVENTS */}
        <div className="category-box">
          <h2>Festival Events</h2>
          <div className="event-list">

            <div className="event-card">
              <img src="/images/diwli.jpeg.webp" alt="Diwali Festival Goa" />
              <div className="event-info">
                <h3>Diwali Festival</h3>
                <p>Lights, fireworks & celebrations.</p>
              </div>
            </div>

            <div className="event-card">
              <img src="/images/christ.jpg" alt="Christmas in Goa" />
              <div className="event-info">
                <h3>Christmas in Goa</h3>
                <p>Midnight masses, celebrations & beach parties.</p>
              </div>
            </div>

            <div className="event-card">
              <img src="/images/newyear.jpg" alt="New Year Bash Goa" />
              <div className="event-info">
                <h3>New Year Bash</h3>
                <p>World-famous fireworks and celebrations.</p>
              </div>
            </div>

            <div className="event-card">
              <img src="/images/chavath.jpeg" alt="Ganesh Chaturthi in Goa" />
              <div className="event-info">
                <h3>Ganesh Chaturthi</h3>
                <p>Traditional celebration with rituals & music.</p>
              </div>
            </div>

            <div className="event-card">
              <img src="/images/easter.jpg" alt="Easter Festival Goa" />
              <div className="event-info">
                <h3>Easter Festival</h3>
                <p>Parades and feasts across Goa.</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
