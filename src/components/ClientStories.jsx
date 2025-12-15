import React from 'react'
import './ClientStories.css'

const ClientStories = () => {
  return (
    <section className="client-stories">
      <div className="client-stories-container">
        <div className="client-stories-content">
          <div className="client-stories-text">
            <h2 className="client-stories-title">
              Clients Success
              <br />
              Stories
            </h2>
            <p className="client-stories-description">
              Manufactured with care, trusted by professionals across every stage of the 
              project. From blueprint to build, our partners rely on us for precision, 
              performance, and peace of mind.
            </p>
          </div>
          <div className="client-stories-image">
            <div className="stories-image-placeholder">
              <div className="image-overlay">
                <p className="image-text">Mountain Lake Installation</p>
                <p className="image-subtext">Fjord Installation, Norway</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ClientStories


