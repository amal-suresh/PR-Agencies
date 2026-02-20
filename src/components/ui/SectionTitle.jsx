export default function SectionTitle({ 
  title, 
  subtitle, 
  align = 'center',
  theme = 'dark' 
}) {
  const alignments = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  }
  
  const themes = {
    dark: 'text-brand-black',
    light: 'text-white',
    gradient: 'text-gradient-red'
  }
  
  return (
    <div className={`mb-12 ${alignments[align]}`}>
      <h2 className={`font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 ${themes[theme]} tracking-wide uppercase`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg md:text-xl ${theme === 'light' ? 'text-gray-200' : 'text-gray-600'} max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}