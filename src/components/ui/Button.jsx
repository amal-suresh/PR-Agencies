'use client'

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  onClick, 
  href, 
  className = '',
  fullWidth = false 
}) {
  const baseStyles = 'inline-flex items-center justify-center font-semibold transition-all duration-300 rounded-lg hover:scale-105 active:scale-95'
  
  const variants = {
    primary: 'bg-brand-red text-white hover:bg-red-700 shadow-lg hover:shadow-xl glow-red',
    secondary: 'bg-white text-brand-red border-2 border-brand-red hover:bg-brand-red hover:text-white',
    outline: 'bg-transparent text-white border-2 border-white hover:bg-white hover:text-brand-red',
    dark: 'bg-brand-black text-white hover:bg-gray-900'
  }
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }
  
  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`
  
  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }
  
  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  )
}