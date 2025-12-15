import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="footer-quote-section">
        <div className="footer-quote-container">
          <div className="footer-quote-text">
            <p className="footer-quote-label">Get a Quote for Your Pool Business</p>
            <p className="footer-quote-headline">Talk to us today.</p>
          </div>
          <button className="footer-quote-button">Contact our experts</button>
        </div>
      </div>
      <div className="footer-about-section">
        <div className="footer-about-overlay">
          <div className="footer-about-content">
            <div className="footer-logo-nav">
              <div className="footer-logo">
                <div className="footer-logo-icon">W</div>
                <div className="footer-logo-text">
                  <div className="footer-logo-bottom">WATCON</div>
                </div>
              </div>
              <div className="footer-nav-links">
                <a href="#home">Home</a>
                <a href="#products">Products</a>
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
              </div>
            </div>
            <h2 className="footer-about-title">About Us</h2>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer


