import React from 'react'

const GlassCard = ({ children, className = '', hover = true }) => {
  const hoverStyles = hover ? 'hover:shadow-glass-hover hover:-translate-y-2 hover:border-primary-cyan/30' : ''
  
  return (
    <div className={`glass rounded-2xl p-6 transition-all duration-300 ${hoverStyles} ${className}`}>
      {children}
    </div>
  )
}

export default GlassCard