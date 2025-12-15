import React, { useEffect } from 'react'
import './ProductDetailModal.css'

const ProductDetailModal = ({ isOpen, onClose, product }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const handleDownload = () => {
    if (!product) return

    // Create HTML content for the spec sheet
    let htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${product.title} - Product Specification Sheet</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Inter', 'Arial', sans-serif;
      padding: 40px;
      color: #1a365d;
      line-height: 1.6;
    }
    .header {
      text-align: center;
      margin-bottom: 40px;
      border-bottom: 3px solid #1a365d;
      padding-bottom: 20px;
    }
    .header h1 {
      font-size: 2.5rem;
      font-weight: 800;
      color: #1a365d;
      margin-bottom: 10px;
    }
    .header .company {
      font-size: 1.2rem;
      color: #4a5568;
      font-weight: 600;
    }
    .section {
      margin-bottom: 30px;
    }
    .section-title {
      font-size: 1.5rem;
      font-weight: 700;
      color: #1a365d;
      margin-bottom: 15px;
      border-left: 4px solid #2563eb;
      padding-left: 15px;
    }
    .summary {
      font-size: 1.1rem;
      color: #4a5568;
      margin-bottom: 30px;
      line-height: 1.8;
    }
    .specs-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 15px;
      margin-bottom: 20px;
    }
    .spec-item {
      background: #f5f5f0;
      padding: 15px;
      border-radius: 8px;
      border: 2px solid rgba(37, 99, 235, 0.1);
    }
    .spec-label {
      font-size: 0.875rem;
      font-weight: 600;
      color: #4a5568;
      text-transform: uppercase;
      margin-bottom: 5px;
    }
    .spec-value {
      font-size: 1.1rem;
      font-weight: 700;
      color: #1a365d;
    }
    .features-list {
      list-style: none;
      padding: 0;
    }
    .features-list li {
      padding: 10px 0;
      padding-left: 25px;
      position: relative;
      color: #4a5568;
      border-bottom: 1px solid rgba(37, 99, 235, 0.1);
    }
    .features-list li:last-child {
      border-bottom: none;
    }
    .features-list li::before {
      content: '✓';
      position: absolute;
      left: 0;
      color: #2563eb;
      font-weight: 700;
      font-size: 1.2rem;
    }
    .specifications-table {
      background: #f5f5f0;
      border-radius: 8px;
      overflow: hidden;
      border: 2px solid rgba(37, 99, 235, 0.1);
    }
    .specification-row {
      display: flex;
      justify-content: space-between;
      padding: 12px 20px;
      border-bottom: 1px solid rgba(37, 99, 235, 0.1);
    }
    .specification-row:last-child {
      border-bottom: none;
    }
    .specification-key {
      font-weight: 600;
      color: #4a5568;
    }
    .specification-value {
      color: #1a365d;
      font-weight: 500;
    }
    .footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 2px solid rgba(37, 99, 235, 0.1);
      text-align: center;
      color: #4a5568;
      font-size: 0.9rem;
    }
    @media print {
      body { padding: 20px; }
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>${product.title}</h1>
    <div class="company">Noble Nautica - Product Specification Sheet</div>
  </div>

  <div class="section">
    <div class="summary">${product.summary || product.description}</div>
  </div>

  <div class="section">
    <div class="section-title">Product Specifications</div>
    <div class="specs-grid">
      <div class="spec-item">
        <div class="spec-label">Price</div>
        <div class="spec-value">${product.price}</div>
      </div>
      <div class="spec-item">
        <div class="spec-label">Quality</div>
        <div class="spec-value">${product.quality}</div>
      </div>
      <div class="spec-item">
        <div class="spec-label">Weight</div>
        <div class="spec-value">${product.weight}</div>
      </div>
      <div class="spec-item">
        <div class="spec-label">Dimensions</div>
        <div class="spec-value">${product.dimensions}</div>
      </div>
      <div class="spec-item">
        <div class="spec-label">Power Rating</div>
        <div class="spec-value">${product.powerRating}</div>
      </div>
      <div class="spec-item">
        <div class="spec-label">Warranty</div>
        <div class="spec-value">${product.warranty}</div>
      </div>
    </div>
  </div>
`

    if (product.features && product.features.length > 0) {
      htmlContent += `
  <div class="section">
    <div class="section-title">Key Features</div>
    <ul class="features-list">
      ${product.features.map(feature => `<li>${feature}</li>`).join('')}
    </ul>
  </div>
`
    }

    if (product.specifications && Object.keys(product.specifications).length > 0) {
      htmlContent += `
  <div class="section">
    <div class="section-title">Technical Specifications</div>
    <div class="specifications-table">
      ${Object.entries(product.specifications).map(([key, value]) => `
      <div class="specification-row">
        <span class="specification-key">${key}</span>
        <span class="specification-value">${value}</span>
      </div>
      `).join('')}
    </div>
  </div>
`
    }

    htmlContent += `
  <div class="footer">
    <p>For more information, please contact Noble Nautica</p>
    <p>Generated on ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
  </div>
</body>
</html>
`

    // Create a blob and download
    const blob = new Blob([htmlContent], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${product.title.replace(/\s+/g, '_')}_Specification_Sheet.html`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  if (!isOpen || !product) return null

  return (
    <div className="product-modal-overlay" onClick={onClose}>
      <div className="product-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="product-modal-close" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        
        <div className="product-modal-body">
          <div className="product-modal-image">
            <div className="product-modal-icon">{product.image}</div>
          </div>
          
          <div className="product-modal-info">
            <h2 className="product-modal-title">{product.title}</h2>
            <p className="product-modal-summary">{product.summary || product.description}</p>
            
            <div className="product-modal-specs">
              <div className="specs-grid">
                <div className="spec-item">
                  <div className="spec-label">Price</div>
                  <div className="spec-value">{product.price}</div>
                </div>
                <div className="spec-item">
                  <div className="spec-label">Quality</div>
                  <div className="spec-value">{product.quality}</div>
                </div>
                <div className="spec-item">
                  <div className="spec-label">Weight</div>
                  <div className="spec-value">{product.weight}</div>
                </div>
                <div className="spec-item">
                  <div className="spec-label">Dimensions</div>
                  <div className="spec-value">{product.dimensions}</div>
                </div>
                <div className="spec-item">
                  <div className="spec-label">Power Rating</div>
                  <div className="spec-value">{product.powerRating}</div>
                </div>
                <div className="spec-item">
                  <div className="spec-label">Warranty</div>
                  <div className="spec-value">{product.warranty}</div>
                </div>
              </div>
            </div>

            {product.features && product.features.length > 0 && (
              <div className="product-modal-features">
                <h3 className="features-title">Key Features</h3>
                <ul className="features-list">
                  {product.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}

            {product.specifications && Object.keys(product.specifications).length > 0 && (
              <div className="product-modal-specifications">
                <h3 className="specifications-title">Technical Specifications</h3>
                <div className="specifications-table">
                  {Object.entries(product.specifications).map(([key, value], index) => (
                    <div key={index} className="specification-row">
                      <span className="specification-key">{key}</span>
                      <span className="specification-value">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="product-modal-actions">
              <button className="product-modal-contact-btn">Contact for Quote</button>
              <button className="product-modal-download-btn" onClick={handleDownload}>Download Spec Sheet</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailModal

