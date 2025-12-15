import React, { useState } from 'react'
import ProductMenu from './ProductMenu'
import './Hero.css'

const Hero = () => {
  const [productMenuOpen, setProductMenuOpen] = useState(false)

  return (
    <>
      <section id="home" className="hero">
        <div className="hero-background">
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">
            Engineering the Future of
            <br />
            <span className="hero-title-accent">Aquatic Infrastructure</span>
          </h1>
          <p className="hero-description">
            From Olympic-sized pools to wellness retreats, Noble Nautica delivers precision-engineered systems and exclusive products, defined by a legacy of craftsmanship and trusted by professionals across the globe.
          </p>
          <button className="hero-cta" onClick={() => setProductMenuOpen(true)}>Explore Our Product</button>
        </div>
      </section>
      <ProductMenu isOpen={productMenuOpen} onClose={() => setProductMenuOpen(false)} />
    </>
  )
}

export default Hero


