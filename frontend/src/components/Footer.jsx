import React from "react";
import "../assets/css/footer_css.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Logo & About */}
        <div className="footer-logo">
          <h2>TrackChat</h2>
          <p>
            TrackChat helps you connect with people around the world instantly. 
            Chat safely, explore cultures, and make meaningful connections anytime.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>My Contacts</li>
            <li>Map</li>
            <li>Random Chat</li>
            <li>Help</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: support@trackchat.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: Goa, India</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} TrackChat. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
