import React from 'react'
import './ProductCategories.css'

const ProductCategories = () => {
  const categories = [
    {
      icon: (
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="15" width="40" height="30" stroke="currentColor" strokeWidth="2" fill="none" rx="2"/>
          <circle cx="20" cy="30" r="3" fill="currentColor"/>
          <circle cx="30" cy="30" r="3" fill="currentColor"/>
          <circle cx="40" cy="30" r="3" fill="currentColor"/>
          <line x1="15" y1="45" x2="15" y2="30" stroke="currentColor" strokeWidth="2"/>
          <line x1="45" y1="45" x2="45" y2="30" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      title: 'Filtration'
    },
    {
      icon: (
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="30" cy="30" r="15" stroke="currentColor" strokeWidth="2" fill="none"/>
          <circle cx="30" cy="30" r="8" fill="currentColor"/>
          <rect x="25" y="10" width="10" height="8" stroke="currentColor" strokeWidth="2" fill="none" rx="1"/>
        </svg>
      ),
      title: 'Pumps'
    },
    {
      icon: (
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="30" cy="30" r="12" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M18 30 L25 25 L25 35 Z" fill="currentColor"/>
          <path d="M42 30 L35 25 L35 35 Z" fill="currentColor"/>
          <path d="M30 18 L25 25 L35 25 Z" fill="currentColor"/>
          <path d="M30 42 L25 35 L35 35 Z" fill="currentColor"/>
        </svg>
      ),
      title: 'Air Blowers'
    },
    {
      icon: (
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="15" y="20" width="30" height="25" stroke="currentColor" strokeWidth="2" fill="none" rx="2"/>
          <line x1="20" y1="25" x2="40" y2="25" stroke="currentColor" strokeWidth="2"/>
          <line x1="20" y1="30" x2="40" y2="30" stroke="currentColor" strokeWidth="2"/>
          <line x1="20" y1="35" x2="40" y2="35" stroke="currentColor" strokeWidth="2"/>
          <line x1="10" y1="32" x2="15" y2="32" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      title: 'Pool Cleaning Equipment'
    },
    {
      icon: (
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="25" width="36" height="20" stroke="currentColor" strokeWidth="2" fill="none" rx="3"/>
          <circle cx="20" cy="35" r="4" fill="currentColor"/>
          <circle cx="40" cy="35" r="4" fill="currentColor"/>
          <rect x="18" y="15" width="24" height="12" stroke="currentColor" strokeWidth="2" fill="none" rx="2"/>
        </svg>
      ),
      title: 'Robotic Pool Cleaners'
    }
  ]

  return (
    <section id="products" className="product-categories">
      <div className="categories-top">
        <div className="categories-container">
          {categories.map((category, index) => (
            <div key={index} className="category-item">
              <div className="category-icon" style={{ color: 'white' }}>{category.icon}</div>
              <div className="category-title">{category.title}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="categories-bottom">
        <p className="categories-tagline">
          Trusted leader in pool equipment and technology solutions
        </p>
      </div>
    </section>
  )
}

export default ProductCategories


