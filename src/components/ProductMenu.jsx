import React, { useState } from 'react'
import './ProductMenu.css'

const ProductMenu = ({ isOpen, onClose }) => {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedSubcategory, setSelectedSubcategory] = useState(null)

  const productCategories = {
    'Swimming Pools': {
      subcategories: [
        { name: 'Standard Pool', price: '₹2,50,000 - ₹5,00,000' },
        { name: 'Infinity Pool', price: '₹5,00,000 - ₹10,00,000' },
        { name: 'Lap Pool', price: '₹3,00,000 - ₹6,00,000' },
        { name: 'Plunge Pool', price: '₹1,50,000 - ₹3,00,000' }
      ]
    },
    'tiles in pool': {
      subcategories: [
        { name: 'Ceramic Tiles', price: '₹150 - ₹300 per sq ft' },
        { name: 'Porcelain Tiles', price: '₹200 - ₹400 per sq ft' },
        { name: 'Glass Mosaic Tiles', price: '₹300 - ₹600 per sq ft' },
        { name: 'Natural Stone Tiles', price: '₹400 - ₹800 per sq ft' }
      ]
    },
    'water bodies': {
      subcategories: [
        { name: 'Fountains', price: '₹50,000 - ₹2,00,000' },
        { name: 'Waterfalls', price: '₹1,00,000 - ₹5,00,000' },
        { name: 'Ponds', price: '₹30,000 - ₹1,50,000' },
        { name: 'Streams', price: '₹80,000 - ₹3,00,000' }
      ]
    },
    'dehumodifier': {
      subcategories: [
        { name: 'Residential Dehumidifier', price: '₹25,000 - ₹50,000' },
        { name: 'Commercial Dehumidifier', price: '₹50,000 - ₹2,00,000' },
        { name: 'Industrial Dehumidifier', price: '₹1,00,000 - ₹5,00,000' }
      ]
    },
    'koi ponds': {
      subcategories: [
        { name: 'Small Koi Pond', price: '₹50,000 - ₹1,50,000' },
        { name: 'Medium Koi Pond', price: '₹1,50,000 - ₹4,00,000' },
        { name: 'Large Koi Pond', price: '₹4,00,000 - ₹10,00,000' }
      ]
    },
    'Competition Pool': {
      subcategories: [
        { name: 'Olympic Size Pool', price: '₹50,00,000 - ₹1,00,00,000' },
        { name: 'Training Pool', price: '₹20,00,000 - ₹50,00,000' },
        { name: 'Diving Pool', price: '₹30,00,000 - ₹70,00,000' }
      ]
    },
    'spa': {
      subcategories: [
        { name: 'Indoor Spa', price: '₹3,00,000 - ₹8,00,000' },
        { name: 'Outdoor Spa', price: '₹2,00,000 - ₹6,00,000' },
        { name: 'Portable Spa', price: '₹1,00,000 - ₹3,00,000' }
      ]
    },
    'jacuzzi': {
      subcategories: [
        { name: '2-Person Jacuzzi', price: '₹1,50,000 - ₹3,00,000' },
        { name: '4-Person Jacuzzi', price: '₹2,50,000 - ₹5,00,000' },
        { name: '6-Person Jacuzzi', price: '₹4,00,000 - ₹8,00,000' }
      ]
    },
    'sauna': {
      subcategories: [
        { name: 'Traditional Sauna', price: '₹2,00,000 - ₹5,00,000' },
        { name: 'Infrared Sauna', price: '₹1,50,000 - ₹4,00,000' },
        { name: 'Steam Sauna', price: '₹2,50,000 - ₹6,00,000' }
      ]
    },
    'steam': {
      subcategories: [
        { name: 'Steam Room', price: '₹3,00,000 - ₹8,00,000' },
        { name: 'Steam Generator', price: '₹1,00,000 - ₹3,00,000' },
        { name: 'Steam Shower', price: '₹2,00,000 - ₹5,00,000' }
      ]
    },
    'cryo room': {
      subcategories: [
        { name: 'Cryotherapy Chamber', price: '₹15,00,000 - ₹30,00,000' },
        { name: 'Cryo Sauna', price: '₹10,00,000 - ₹20,00,000' }
      ]
    },
    'outdoor furniture': {
      subcategories: [
        { name: 'Poolside Chairs', price: '₹5,000 - ₹25,000' },
        { name: 'Sun Loungers', price: '₹8,000 - ₹30,000' },
        { name: 'Outdoor Tables', price: '₹10,000 - ₹50,000' },
        { name: 'Umbrellas', price: '₹15,000 - ₹40,000' }
      ]
    },
    'outdoor firepalces': {
      subcategories: [
        { name: 'Fire Pit', price: '₹30,000 - ₹1,50,000' },
        { name: 'Outdoor Fireplace', price: '₹1,00,000 - ₹5,00,000' },
        { name: 'Fire Table', price: '₹50,000 - ₹2,00,000' }
      ]
    }
  }

  const handleCategoryClick = (category) => {
    setSelectedCategory(category)
    setSelectedSubcategory(null)
  }

  const handleBack = () => {
    setSelectedCategory(null)
    setSelectedSubcategory(null)
  }

  const handleBackToSubcategories = () => {
    setSelectedSubcategory(null)
  }

  if (!isOpen) return null

  return (
    <div className="product-menu-overlay" onClick={onClose}>
      <div className="product-menu" onClick={(e) => e.stopPropagation()}>
        <button className="product-menu-close" onClick={onClose}>×</button>
        
        {!selectedCategory ? (
          <div className="product-menu-categories">
            <h2 className="product-menu-title">Our Services</h2>
            <div className="product-categories-grid">
              {Object.keys(productCategories).map((category) => (
                <div
                  key={category}
                  className="product-category-card"
                  onClick={() => handleCategoryClick(category)}
                >
                  <div className="category-card-icon">
                    {category === 'Swimming Pools' && '🏊'}
                    {category === 'tiles in pool' && '🔲'}
                    {category === 'water bodies' && '💧'}
                    {category === 'dehumodifier' && '🌬️'}
                    {category === 'koi ponds' && '🐟'}
                    {category === 'Competition Pool' && '🏆'}
                    {category === 'spa' && '🧖'}
                    {category === 'jacuzzi' && '🛁'}
                    {category === 'sauna' && '🔥'}
                    {category === 'steam' && '💨'}
                    {category === 'cryo room' && '❄️'}
                    {category === 'outdoor furniture' && '🪑'}
                    {category === 'outdoor firepalces' && '🔥'}
                  </div>
                  <h3 className="category-card-title">{category}</h3>
                  <p className="category-card-arrow">→</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="product-menu-details">
            <button className="back-button" onClick={handleBack}>
              ← Back to Categories
            </button>
            <h2 className="product-menu-title">{selectedCategory}</h2>

            {!selectedSubcategory ? (
              <div className="subcategories-list">
                {productCategories[selectedCategory].subcategories.map((item, index) => (
                  <div key={index} className="subcategory-item">
                    <div className="subcategory-info">
                      <h3 className="subcategory-name">{item.name}</h3>
                      <p className="subcategory-price">{item.price}</p>
                    </div>
                    <button
                      className="subcategory-button"
                      onClick={() => setSelectedSubcategory(item)}
                    >
                      View Details
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="subcategory-details">
                <button className="back-button secondary" onClick={handleBackToSubcategories}>
                  ← Back to {selectedCategory}
                </button>
                <h3 className="subcategory-name">{selectedSubcategory.name}</h3>
                <p className="subcategory-price">{selectedSubcategory.price}</p>
                <p className="subcategory-description">
                  Detailed specifications, sizing, and finish options are available for this product.
                  Contact us for tailored recommendations, lead times, and bundled pricing.
                </p>
                <div className="subcategory-actions">
                  <button className="subcategory-button primary">Contact for Quote</button>
                  <button className="subcategory-button secondary">Download Spec</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductMenu

