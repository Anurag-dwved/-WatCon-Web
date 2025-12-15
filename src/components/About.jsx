import React from 'react'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="about-title">Crafting the Future of Water Spaces</h2>
            <p className="about-description">
              We're enabling a new era of swimming pool infrastructure - where design meets technology, and every solution is as functional as it is visually transparent. Our digital catalogue brings this vision to life: design-driven layouts, technically advanced details and crystal-clear product presentation. From precision specifications to stunning visuals, it's everything you need to build with confidence, all in one place.
            </p>
            <button className="about-button">Learn More About Us</button>
          </div>
          <div className="about-visual">
            <div className="about-icon-container">
              <div className="about-icon-circle">
                <div className="about-icon">🏆</div>
              </div>
              <p className="about-icon-text">Excellence in Innovation</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About


