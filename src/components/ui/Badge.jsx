import React from 'react'

const Badge = ({ children, className = '' }) => {
  return (
    <span className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full glass border border-primary-cyan/30 text-primary-cyan ${className}`}>
      {children}
    </span>
  )
}

export default Badge