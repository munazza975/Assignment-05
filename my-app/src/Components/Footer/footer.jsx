import React from 'react';
import './footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-left">
          <h2>STAY AHEAD</h2>
          <p>GET EXCLUSIVE UPDATES ON BYD</p>
        </div>
        <div className="footer-right">
          <div className="logo">BYD</div>
          <p>Mega Motor Company</p>
          <div className="social-icons">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="YouTube">▶</a>
            <a href="#" aria-label="LinkedIn">in</a>
          </div>
        </div>
      </div>
      <nav className="footer-nav">
        <a href="#about">ABOUT US</a>
        <a href="#vehicles">VEHICLES</a>
        <a href="#experience">EXPERIENCE</a>
      </nav>
      <div className="footer-bottom">
        <p>© 2026 BYD Mega Motor | Terms &amp; Conditions | Privacy Policy</p>
      </div>
    </footer>
  );
};

export default Footer;
