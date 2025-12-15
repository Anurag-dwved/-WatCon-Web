import React from 'react'
import './Clients.css'

const Clients = () => {
  return (
    <section id="clients" className="clients">
      <div className="clients-container">
        <h2 className="clients-title">Our Clients</h2>
        <p className="clients-description">
          We are proud to have served numerous satisfied clients across various sectors, 
          delivering exceptional water solutions and landscaping services.
        </p>
        <div className="clients-grid">
          {/* Client logos or names can be added here */}
          <div className="client-placeholder">Client 1</div>
          <div className="client-placeholder">Client 2</div>
          <div className="client-placeholder">Client 3</div>
          <div className="client-placeholder">Client 4</div>
          <div className="client-placeholder">Client 5</div>
          <div className="client-placeholder">Client 6</div>
        </div>
      </div>
    </section>
  )
}

export default Clients

