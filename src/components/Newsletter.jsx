import React, { useState } from 'react'
import './Newsletter.css'

const Newsletter = () => {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle newsletter subscription
    console.log('Subscribed:', email)
    setEmail('')
    alert('Thank you for subscribing!')
  }

  return (
    <section className="newsletter">
      <div className="newsletter-container">
        <div className="newsletter-content">
          <div className="newsletter-logo">
            <div className="newsletter-logo-icon">W</div>
          </div>
          <div className="newsletter-form-section">
            <h2 className="newsletter-title">Subscribe To Our Newsletter</h2>
            <p className="newsletter-subtitle">
              Be the first to know about new arrivals and offers
            </p>
            <form onSubmit={handleSubmit} className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="newsletter-input"
                required
              />
              <button type="submit" className="newsletter-button">
                Subscribe
              </button>
            </form>
            <div className="newsletter-brand">WIBI</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Newsletter


