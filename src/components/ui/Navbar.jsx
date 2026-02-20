'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'
import Image from 'next/image'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

 const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Products', href: '/products' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
  ]

  const isActive = (href) => pathname === href

  // Deterministic sparkle positions to avoid hydration mismatch
  const logoSparkles = [
    { top: '10%', left: '10%' },
    { top: '20%', left: '80%' },
    { top: '80%', left: '20%' },
    { top: '70%', left: '90%' },
  ]

  const navSparkles = [
    { top: '20%', left: '30%' },
    { top: '70%', left: '60%' },
    { top: '40%', left: '85%' },
  ]

  return (
    <>
      <motion.nav 
        className="fixed w-full z-50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Animated accent stripe */}
        <motion.div 
          className="h-1.5 bg-gradient-to-r from-[#C71585] via-[#FFD700] to-[#DC143C] relative overflow-hidden"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
        
        <div className="bg-gradient-to-r from-[#0a0a0a] via-[#1a0a1a] to-[#0a0a0a] backdrop-blur-md shadow-2xl border-b border-[#C71585]/20">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="flex items-center justify-between h-24">
              {/* Logo */}
              <Link href="/" className="flex items-center space-x-4 group relative z-50">
                <motion.div 
                  className="relative w-16 h-16 bg-gradient-to-br from-[#C71585] via-[#DC143C] to-[#4A0E4E] rounded-xl flex items-center justify-center border-2 border-[#FFD700]/50 shadow-lg"
                  whileHover={{ 
                    scale: 1.1, 
                    rotate: 360,
                    boxShadow: "0 0 30px rgba(199, 21, 133, 0.8)"
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.span 
                    className="text-4xl"
                    animate={{ 
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {/* 🎆 */}
                   <Image className='rounded-sm object-cover' src="/logo-without-text.png" alt='pr-agencies-logo' width={44} height={44}/>
                  </motion.span>
                  {/* Sparkle effects - using deterministic positions to avoid hydration mismatch */}
                  {logoSparkles.map((pos, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-[#FFD700] rounded-full"
                      style={{
                        top: pos.top,
                        left: pos.left,
                      }}
                      animate={{
                        scale: [0, 1.5, 0],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.3,
                      }}
                    />
                  ))}
                </motion.div>
                <div>
                  <motion.div 
                    className="font-display text-nowrap text-3xl text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#FF8C00] to-[#FFD700] leading-none tracking-wider relative"
                    animate={{ 
                      backgroundPosition: ['0%', '100%', '0%']
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    style={{ backgroundSize: '200%' }}
                  >
                    PR AGENCIES
                    <motion.div 
                      className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#FFD700] to-transparent"
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  </motion.div>
                  <motion.div 
                    className="text-[10px] text-[#C71585] tracking-[0.3em] font-semibold mt-1 uppercase"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    Fireworks & Crackers
                  </motion.div>
                </div>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center space-x-1">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    <Link
                      href={link.href}
                      className="relative px-5 py-3 group"
                    >
                      <motion.span 
                        className={`relative z-10 font-semibold text-base tracking-wide uppercase transition-colors duration-300 ${
                          isActive(link.href) 
                            ? 'text-[#FFD700]' 
                            : 'text-white group-hover:text-[#FFD700]'
                        }`}
                      >
                        {link.name}
                      </motion.span>
                      
                      {/* Hover effect background */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-[#C71585]/20 to-[#DC143C]/20 rounded-lg opacity-0 group-hover:opacity-100"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                      />
                      
                      {/* Active indicator */}
                      {isActive(link.href) && (
                        <motion.div
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FFD700] to-[#FF8C00]"
                          layoutId="activeNav"
                          transition={{ duration: 0.3 }}
                        />
                      )}
                      
                      {/* Sparkle on hover - using deterministic positions */}
                      <motion.div
                        className="absolute inset-0 pointer-events-none"
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                      >
                        {navSparkles.map((pos, i) => (
                          <motion.div
                            key={i}
                            className="absolute w-1 h-1 bg-[#FFD700] rounded-full"
                            style={{
                              top: pos.top,
                              left: pos.left,
                            }}
                            animate={{
                              scale: [0, 1, 0],
                              opacity: [0, 1, 0],
                            }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              delay: i * 0.2,
                            }}
                          />
                        ))}
                      </motion.div>
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Call Button - Desktop */}
              <motion.div 
                className="hidden lg:block"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
              >
                <motion.a
                  href="tel:09207576740"
                  className="group relative inline-flex items-center px-8 py-4 overflow-hidden font-bold text-base tracking-wide uppercase bg-gradient-to-r from-[#C71585] to-[#DC143C] text-white rounded-xl border-2 border-[#FFD700]/50 shadow-lg"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 0 30px rgba(255, 215, 0, 0.6)"
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.span 
                    className="absolute inset-0 bg-gradient-to-r from-[#DC143C] to-[#C71585]"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.svg 
                    className="w-5 h-5 mr-3 relative z-10" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </motion.svg>
                  <span className="relative z-10">Call Now</span>
                </motion.a>
              </motion.div>

              {/* Mobile Menu Button */}
              <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden text-white focus:outline-none relative"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <motion.div 
                  className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-[#C71585] to-[#DC143C] border-2 border-[#FFD700]/50 shadow-lg"
                  animate={{
                    boxShadow: [
                      "0 0 10px rgba(199, 21, 133, 0.5)",
                      "0 0 20px rgba(199, 21, 133, 0.8)",
                      "0 0 10px rgba(199, 21, 133, 0.5)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <AnimatePresence mode="wait">
                    {isOpen ? (
                      <motion.svg
                        key="close"
                        className="w-7 h-7"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </motion.svg>
                    ) : (
                      <motion.svg
                        key="menu"
                        className="w-7 h-7"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        initial={{ rotate: 90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M4 6h16M4 12h16M4 18h16"
                        />
                      </motion.svg>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              className="lg:hidden bg-gradient-to-b from-[#0a0a0a] to-[#1a0a1a] backdrop-blur-xl border-b-2 border-[#C71585]/30 shadow-2xl"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8 space-y-2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className={`block px-6 py-4 font-bold text-lg tracking-wide uppercase rounded-xl transition-all border-l-4 ${
                        isActive(link.href)
                          ? 'bg-gradient-to-r from-[#C71585]/30 to-transparent border-[#FFD700] text-[#FFD700]'
                          : 'text-white hover:text-[#FFD700] hover:bg-[#C71585]/20 border-transparent hover:border-[#C71585] hover:translate-x-2'
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
                
                <motion.div 
                  className="pt-8 mt-8 border-t-2 border-[#C71585]/30"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <motion.a
                    href="tel:09207576740"
                    className="group relative flex items-center justify-center w-full px-8 py-5 overflow-hidden font-bold text-xl tracking-wide uppercase bg-gradient-to-r from-[#C71585] to-[#DC143C] text-white rounded-xl border-2 border-[#FFD700]/50 shadow-lg"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <motion.span 
                      className="absolute inset-0 bg-gradient-to-r from-[#DC143C] to-[#C71585]"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                    <motion.svg 
                      className="w-6 h-6 mr-3 relative z-10" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                      animate={{ rotate: [0, 15, -15, 0] }}
                      transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </motion.svg>
                    <span className="relative z-10">Call: 09207576740</span>
                  </motion.a>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
      
      {/* Spacer to prevent content from going under fixed navbar */}
      <div className="h-[100px]"></div>
    </>
  )
}