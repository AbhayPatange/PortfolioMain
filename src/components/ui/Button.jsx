import React from 'react'

const Button = ({ children, variant = 'primary', className = '', onClick, href }) => {
  const baseStyles = "px-6 py-3 rounded-full font-medium transition-all duration-300 inline-flex items-center justify-center gap-2"
  
  const variants = {
    primary: "bg-gradient-primary text-white shadow-glass hover:shadow-glass-hover hover:scale-105",
    outline: "glass text-white border-2 border-primary-cyan/50 hover:border-primary-cyan hover:shadow-glow-cyan",
    ghost: "text-primary-cyan hover:bg-white/5"
  }

  const Component = href ? 'a' : 'button'

  return (
    <Component
      href={href}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...(href && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
    </Component>
  )
}

export default Button