import React from 'react'
import './Portfolio.css'

const Portfolio = () => {
  const portfolioItems = [
    { id: 1, title: 'Luxury Pool Project', category: 'Swimming Pools' },
    { id: 2, title: 'Resort Water Features', category: 'Water Bodies' },
    { id: 3, title: 'Spa & Wellness Center', category: 'Spa' },
    { id: 4, title: 'Residential Koi Pond', category: 'Koi Ponds' },
    { id: 5, title: 'Competition Pool', category: 'Competition Pool' },
    { id: 6, title: 'Outdoor Living Space', category: 'Outdoor Furniture' }
  ]

  return (
    <section id="portfolio" className="portfolio">
      <div className="portfolio-container">
        <h2 className="portfolio-title">Our Portfolio</h2>
        <p className="portfolio-description">
          Explore our impressive portfolio of completed projects showcasing our expertise 
          in water solutions and landscaping.
        </p>
        <div className="portfolio-grid">
          {portfolioItems.map((item) => (
            <div key={item.id} className="portfolio-item">
              <div className="portfolio-image-placeholder">
                <div className="portfolio-overlay">
                  <h3 className="portfolio-item-title">{item.title}</h3>
                  <p className="portfolio-item-category">{item.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio

