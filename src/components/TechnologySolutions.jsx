import React, { useState } from 'react'
import ProductMenu from './ProductMenu'
import ProductDetailModal from './ProductDetailModal'
import './TechnologySolutions.css'

const TechnologySolutions = () => {
  const [productMenuOpen, setProductMenuOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  const products = [
    {
      title: 'NN-FC-TM SERIES Filtration Combo',
      description: 'Designed for easy setup of domestic pools, the NN-FC-TM SERIES Filtration Combo offers the ideal solution for home users seeking user-friendly operation and excellent filtration performance.',
      summary: 'A complete filtration system designed for residential pools, combining ease of installation with professional-grade performance. Perfect for homeowners who want reliable water filtration without the complexity.',
      image: '🔧',
      price: '₹45,000 - ₹85,000',
      quality: 'Premium Grade',
      weight: '28-35 kg',
      dimensions: '60cm × 45cm × 50cm',
      powerRating: '1.5 HP - 2.5 HP',
      warranty: '2 Years',
      features: [
        'Multi-port valve for easy operation',
        'High-capacity sand filter',
        'Pre-filter basket included',
        'Corrosion-resistant construction',
        'Easy maintenance access',
        'Energy-efficient design'
      ],
      specifications: {
        'Flow Rate': '50-80 GPM',
        'Filter Media': 'Sand (50-100 lbs)',
        'Max Pressure': '50 PSI',
        'Connection Size': '2" NPT',
        'Material': 'Fiberglass/Stainless Steel',
        'Operating Temp': '32°F - 120°F',
        'Certification': 'CE, ISO 9001'
      }
    },
    {
      title: 'NN-VSP-PP Variable-Speed Pumps',
      description: 'NN-VSP-PP variable-speed pumps continuously adjust their water flow to match real-time system demand. This intelligent modulation not only optimizes energy use but also enhances the overall efficiency of plant operations.',
      summary: 'Intelligent variable-speed pump technology that adapts to your pool\'s needs in real-time, reducing energy consumption by up to 80% while maintaining optimal water circulation and filtration.',
      image: '⚙️',
      price: '₹65,000 - ₹1,20,000',
      quality: 'Industrial Grade',
      weight: '18-25 kg',
      dimensions: '45cm × 35cm × 40cm',
      powerRating: '1.0 HP - 3.0 HP (Variable)',
      warranty: '3 Years',
      features: [
        'Variable speed control (30-100%)',
        'Digital control panel',
        'Energy savings up to 80%',
        'Quiet operation (< 60 dB)',
        'Self-priming capability',
        'Built-in timer and scheduling',
        'Remote control compatible'
      ],
      specifications: {
        'Flow Rate': '40-120 GPM',
        'Max Head': '50-80 feet',
        'Voltage': '230V / 50Hz',
        'Motor Type': 'Brushless DC',
        'Efficiency': 'IE4 Premium',
        'Noise Level': '< 60 dB',
        'Control': 'Digital Display',
        'Certification': 'Energy Star, CE'
      }
    },
    {
      title: 'Radial Flow Gas Pump',
      description: 'The Radial Flow Gas Pump is a high-performance air-moving solution, also known as a ring blower, designed to deliver consistent high-pressure airflow for demanding industrial applications.',
      summary: 'High-performance radial flow gas pump engineered for industrial applications requiring consistent high-pressure airflow. Ideal for spa jets, water features, and commercial pool systems.',
      image: '💨',
      price: '₹1,20,000 - ₹2,50,000',
      quality: 'Commercial Grade',
      weight: '45-65 kg',
      dimensions: '70cm × 60cm × 55cm',
      powerRating: '5 HP - 15 HP',
      warranty: '2 Years',
      features: [
        'Radial flow impeller design',
        'High-pressure output',
        'Oil-free operation',
        'Stainless steel construction',
        'Thermal protection',
        'Low maintenance design',
        'Multiple pressure settings'
      ],
      specifications: {
        'Air Flow': '150-500 CFM',
        'Max Pressure': '15 PSI',
        'Power Source': 'Electric / Gas',
        'Motor Type': 'Induction Motor',
        'Material': 'Stainless Steel 316',
        'Operating Temp': '32°F - 140°F',
        'Noise Level': '< 75 dB',
        'Certification': 'UL, CSA, CE'
      }
    }
  ]

  const handleProductClick = (product) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedProduct(null)
  }

  return (
    <>
      <section className="technology-solutions">
        <div className="solutions-container">
          <h2 className="solutions-title">technology solutions</h2>
          <div className="solutions-grid">
            {products.map((product, index) => (
              <div 
                key={index} 
                className="solution-card"
                onClick={() => handleProductClick(product)}
              >
                <div className="solution-image">
                  <div className="solution-icon">{product.image}</div>
                </div>
                <div className="solution-content">
                  <h3 className="solution-card-title">{product.title}</h3>
                  <p className="solution-description">{product.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="solutions-cta">
            <button className="cta-button" onClick={() => setProductMenuOpen(true)}>Explore Our Product</button>
          </div>
        </div>
      </section>
      <ProductMenu isOpen={productMenuOpen} onClose={() => setProductMenuOpen(false)} />
      <ProductDetailModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        product={selectedProduct} 
      />
    </>
  )
}

export default TechnologySolutions


