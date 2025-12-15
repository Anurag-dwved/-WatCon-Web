import React, { useState } from 'react'
import ProductMenu from './ProductMenu'
import './Catalogue.css'

const Catalogue = () => {
  const [productMenuOpen, setProductMenuOpen] = useState(false)

  return (
    <>
      <section className="catalogue">
        <div className="catalogue-container">
          <div className="catalogue-top-button">
            <button className="catalogue-cta-top" onClick={() => setProductMenuOpen(true)}>Explore Our Product</button>
          </div>
        <div className="catalogue-content">
          <div className="catalogue-text">
            <h2 className="catalogue-title">Our Catalogue</h2>
            <p className="catalogue-description">
              Our digital catalogue redefines product discovery, visually immersive, 
              technically robust, and intuitively structured. From spec sheets to standout 
              visuals, everything you need to specify with confidence, all in one place.
            </p>
            <button className="catalogue-button">Download Now</button>
          </div>
          <div className="catalogue-visual">
            <div className="catalogue-mockups">
              <div className="mockup mockup-1">
                <div className="mockup-content">
                  <div className="mockup-title">PRODUCT CATALOGUE</div>
                  <div className="mockup-subtitle">Redefining water solutions for MODERN HOMES</div>
                </div>
              </div>
              <div className="mockup mockup-2">
                <div className="mockup-content">
                  <div className="mockup-title-small">NN-AquaNova Elite</div>
                </div>
              </div>
              <div className="mockup mockup-3">
                <div className="mockup-content">
                  <div className="mockup-title-small">NN-AquaNova Pro</div>
                </div>
              </div>
              <div className="mockup mockup-4">
                <div className="mockup-content"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <ProductMenu isOpen={productMenuOpen} onClose={() => setProductMenuOpen(false)} />
    </>
  )
}

export default Catalogue


