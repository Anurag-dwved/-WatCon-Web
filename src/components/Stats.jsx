import React from 'react'
import './Stats.css'

const Stats = () => {
  const stats = [
    {
      icon: (
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="20" width="40" height="25" stroke="currentColor" strokeWidth="2" fill="none" rx="2"/>
          <line x1="15" y1="30" x2="45" y2="30" stroke="currentColor" strokeWidth="2"/>
          <line x1="12" y1="50" x2="12" y2="45" stroke="currentColor" strokeWidth="2"/>
          <line x1="48" y1="50" x2="48" y2="45" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      value: '12,000+',
      label: 'Installed in sites'
    },
    {
      icon: (
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 5 C20 5 12 13 12 23 C12 33 30 55 30 55 C30 55 48 33 48 23 C48 13 40 5 30 5 Z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <circle cx="30" cy="23" r="5" fill="currentColor"/>
        </svg>
      ),
      value: '80+',
      label: 'Exporting to countries'
    },
    {
      icon: (
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="25" r="8" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M10 45 Q10 35 20 35 Q30 35 30 45" stroke="currentColor" strokeWidth="2" fill="none"/>
          <circle cx="40" cy="25" r="8" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M30 45 Q30 35 40 35 Q50 35 50 45" stroke="currentColor" strokeWidth="2" fill="none"/>
          <circle cx="30" cy="25" r="8" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M20 45 Q20 35 30 35 Q40 35 40 45" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
      ),
      value: '100+',
      label: 'Worldwide distributors'
    }
  ]

  return (
    <section className="stats">
      <div className="stats-container">
        {stats.map((stat, index) => (
          <div key={index} className="stat-item">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Stats


