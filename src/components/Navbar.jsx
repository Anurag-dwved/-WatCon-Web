import React, { useState, useEffect } from 'react'
import ProductMenu from './ProductMenu'
import './Navbar.css'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [productMenuOpen, setProductMenuOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleProductsClick = (e) => {
    e.preventDefault()
    setProductMenuOpen(true)
    setMobileMenuOpen(false)
  }

  const handleLinkClick = () => {
    setMobileMenuOpen(false)
  }

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          <div className="navbar-logo">
            <div className="logo-icon">W</div>
            <div className="logo-text">
              <div className="logo-text-bottom">WATCON</div>
            </div>
          </div>
          <button 
            className="mobile-menu-toggle"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            <span className={mobileMenuOpen ? 'active' : ''}></span>
            <span className={mobileMenuOpen ? 'active' : ''}></span>
            <span className={mobileMenuOpen ? 'active' : ''}></span>
          </button>
          <div className={`navbar-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <a href="#home" onClick={handleLinkClick}>Home</a>
            <a href="#products" onClick={handleProductsClick}>Products</a>
            <a href="#about" onClick={handleLinkClick}>About</a>
            <a href="#contact" onClick={handleLinkClick}>Contact</a>
          </div>
        </div>
      </nav>
      {mobileMenuOpen && (
        <div 
          className="mobile-menu-backdrop" 
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}
      <ProductMenu isOpen={productMenuOpen} onClose={() => setProductMenuOpen(false)} />
    </>
  )
}

export default Navbar


