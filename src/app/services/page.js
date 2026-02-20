'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Music, IndianRupee, Mic2, Phone, MessageCircle, MapPin, PartyPopper, Music2, Music3, Sparkles } from 'lucide-react'

export default function Services() {
  // Deterministic positions for sparkle effects
  const sparklePositions = [
    { top: '10%', left: '5%' },
    { top: '20%', left: '90%' },
    { top: '40%', left: '15%' },
    { top: '60%', left: '85%' },
    { top: '80%', left: '10%' },
    { top: '15%', left: '70%' },
    { top: '70%', left: '95%' },
    { top: '90%', left: '50%' },
  ]

  const floatingParticles = [
    { left: '5%', top: '20%', delay: 0 },
    { left: '15%', top: '60%', delay: 0.5 },
    { left: '25%', top: '30%', delay: 1 },
    { left: '35%', top: '70%', delay: 1.5 },
    { left: '45%', top: '40%', delay: 2 },
    { left: '55%', top: '80%', delay: 2.5 },
    { left: '65%', top: '25%', delay: 3 },
    { left: '75%', top: '65%', delay: 3.5 },
    { left: '85%', top: '35%', delay: 4 },
    { left: '95%', top: '75%', delay: 4.5 },
  ]

  const services = [
    {
      id: 1,
      title: 'JBL Party Box 800W',
      subtitle: 'Premium Sound System Rental',
      description: 'Experience powerful, crystal-clear sound with our JBL Party Box 800 Watts speaker system. Perfect for parties, weddings, events, and celebrations. Includes 2 wireless microphones for karaoke and announcements.',
      features: [
        '800 Watts of powerful sound',
        '2 Wireless Microphones included',
        'LED Light Show effects',
        'Bluetooth connectivity',
        'USB & Aux input support',
        'Up to 18 hours battery life',
        'Splash-proof design',
        'Easy transport with wheels'
      ],
      price: 'Contact for Pricing',
      image: '/services/jbl-partybox.jpeg',
      badge: 'Most Popular',
      gradient: 'from-[#FF6B35] via-[#F7931E] to-[#FFD700]'
    }
  ]

  const whyChooseUs = [
    {
      icon: Music,
      title: 'Premium Quality',
      description: 'Top-of-the-line JBL equipment for exceptional sound'
    },
    {
      icon: IndianRupee,
      title: 'Affordable Rates',
      description: 'Competitive pricing for all budgets'
    },
    {
      icon: Mic2,
      title: 'Mics Included',
      description: 'Wireless microphones included free'
    }
  ]

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0a0a0a] via-[#1a0a1a] to-[#0a0a0a] overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 pointer-events-none">
        {sparklePositions.map((pos, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-[#FFD700] rounded-full"
            style={{ top: pos.top, left: pos.left }}
            animate={{
              scale: [0, 1.5, 0],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span 
              className="inline-flex items-center gap-2 px-6 py-2 mb-6 text-sm font-bold tracking-widest uppercase bg-gradient-to-r from-[#C71585]/20 to-[#DC143C]/20 border border-[#C71585]/50 rounded-full text-[#FFD700]"
              animate={{ 
                boxShadow: [
                  '0 0 20px rgba(199, 21, 133, 0.3)',
                  '0 0 40px rgba(199, 21, 133, 0.5)',
                  '0 0 20px rgba(199, 21, 133, 0.3)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="w-4 h-4" /> Our Services
            </motion.span>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#FF8C00] to-[#FFD700]">
                Premium Rentals
              </span>
              <br />
              <span className="text-white">For Your Events</span>
            </h1>
            
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Make your celebration unforgettable with our top-quality sound systems and equipment rentals
            </p>
          </motion.div>
        </div>

        {/* Floating music notes */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {floatingParticles.map((particle, i) => (
            <motion.div
              key={i}
              className="absolute text-[#FFD700]/50"
              style={{ left: particle.left, top: particle.top }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.7, 0.3],
                rotate: [0, 10, -10, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: particle.delay,
              }}
            >
              {i % 2 === 0 ? <Music2 className="w-6 h-6" /> : <Music3 className="w-6 h-6" />}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Main Service Card */}
      <section className="relative py-16 px-6">
        <div className="max-w-6xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative"
            >
              {/* Glowing background effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#C71585]/20 via-[#DC143C]/10 to-[#FFD700]/20 rounded-3xl blur-3xl" />
              
              <div className="relative bg-gradient-to-br from-[#1a1a2e] to-[#16213e] rounded-3xl border-2 border-[#C71585]/30 overflow-hidden shadow-2xl">
                {/* Badge */}
                {service.badge && (
                  <motion.div 
                    className="absolute top-6 right-6 z-20"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span className="px-4 py-2 bg-gradient-to-r from-[#C71585] to-[#DC143C] text-white font-bold text-sm rounded-full shadow-lg">
                      {service.badge}
                    </span>
                  </motion.div>
                )}

                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Image Section */}
                  <div className="relative p-8 flex items-center justify-center">
                    <motion.div 
                      className="relative w-full aspect-square max-w-md"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Glow effect behind image */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B35]/30 via-[#C71585]/20 to-[#4A0E4E]/30 rounded-2xl blur-2xl" />
                      
                      <div className="relative bg-gradient-to-br from-[#0a0a0a] to-[#1a0a1a] rounded-2xl p-6 border border-[#FFD700]/20">
                        <Image
                          src="/services/jbl-partybox.jpeg"
                          alt={service.title}
                          width={400}
                          height={400}
                          className="w-full h-full object-contain rounded-xl"
                        />
                        
                        {/* Animated rings */}
                        <motion.div
                          className="absolute inset-0 border-2 border-[#FFD700]/30 rounded-2xl"
                          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.2, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                        <motion.div
                          className="absolute inset-0 border-2 border-[#C71585]/30 rounded-2xl"
                          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.1, 0.3] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                        />
                      </div>

                      {/* Sound wave effects */}
                      <div className="absolute -right-4 top-1/2 -translate-y-1/2 flex flex-col gap-1">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <motion.div
                            key={i}
                            className="w-1 bg-gradient-to-r from-[#FFD700] to-[#FF8C00] rounded-full"
                            animate={{ 
                              height: [8, 20 + i * 5, 8],
                              opacity: [0.5, 1, 0.5]
                            }}
                            transition={{ 
                              duration: 0.5, 
                              repeat: Infinity, 
                              delay: i * 0.1 
                            }}
                          />
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Content Section */}
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                    >
                      <h2 className={`text-4xl md:text-5xl font-display font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r ${service.gradient}`}>
                        {service.title}
                      </h2>
                      <p className="text-xl text-[#C71585] font-semibold mb-4">
                        {service.subtitle}
                      </p>
                      <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                        {service.description}
                      </p>

                      {/* Features Grid */}
                      <div className="grid grid-cols-2 gap-3 mb-8">
                        {service.features.map((feature, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 * i }}
                            className="flex items-center gap-2"
                          >
                            <span className="text-[#FFD700]">✓</span>
                            <span className="text-gray-300 text-sm">{feature}</span>
                          </motion.div>
                        ))}
                      </div>

                      {/* Price & CTA */}
                      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                        <motion.a
                          href="tel:9946563309"
                          className="group relative inline-flex items-center px-6 py-4 overflow-hidden font-bold text-base tracking-wide uppercase bg-gradient-to-r from-[#C71585] to-[#DC143C] text-white rounded-xl border-2 border-[#FFD700]/50 shadow-lg"
                          whileHover={{ 
                            scale: 1.05,
                            boxShadow: "0 0 40px rgba(255, 215, 0, 0.6)"
                          }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <motion.span 
                            className="absolute inset-0 bg-gradient-to-r from-[#FFD700] to-[#FF8C00]"
                            initial={{ x: '-100%' }}
                            whileHover={{ x: 0 }}
                            transition={{ duration: 0.3 }}
                          />
                          <Phone className="w-5 h-5 mr-2 relative z-10" />
                          <span className="relative z-10">Call Now</span>
                        </motion.a>
                        
                        <motion.a
                          href="https://wa.me/919946563309?text=Hi%2C%20I%27m%20interested%20in%20renting%20the%20JBL%20Party%20Box.%20Please%20share%20the%20details."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group relative inline-flex items-center px-6 py-4 overflow-hidden font-bold text-base tracking-wide uppercase bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white rounded-xl shadow-lg"
                          whileHover={{ 
                            scale: 1.05,
                            boxShadow: "0 0 40px rgba(37, 211, 102, 0.6)"
                          }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <MessageCircle className="w-5 h-5 mr-2 relative z-10" />
                          <span className="relative z-10">WhatsApp</span>
                        </motion.a>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              <span className="text-white">Why Choose </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#FF8C00]">
                PR Agencies?
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              We provide the best rental experience with quality equipment and excellent service
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#C71585]/20 to-[#DC143C]/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative bg-gradient-to-br from-[#1a1a2e]/80 to-[#16213e]/80 backdrop-blur-sm p-8 rounded-2xl border border-[#C71585]/20 hover:border-[#FFD700]/50 transition-all duration-300">
                  <motion.div 
                    className="w-14 h-14 mb-4 bg-gradient-to-br from-[#C71585] to-[#DC143C] rounded-xl flex items-center justify-center"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  >
                    <item.icon className="w-7 h-7 text-[#FFD700]" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#C71585]/30 via-[#DC143C]/20 to-[#FFD700]/30 rounded-3xl blur-3xl" />
            
            <div className="relative bg-gradient-to-br from-[#1a1a2e] to-[#0a0a0a] rounded-3xl border-2 border-[#C71585]/30 p-12 text-center overflow-hidden">
              {/* Animated border */}
              <motion.div
                className="absolute inset-0 rounded-3xl"
                style={{
                  background: 'linear-gradient(90deg, #C71585, #FFD700, #DC143C, #C71585)',
                  backgroundSize: '300% 100%',
                }}
                animate={{ backgroundPosition: ['0% 0%', '100% 0%', '0% 0%'] }}
                transition={{ duration: 5, repeat: Infinity }}
              />
              <div className="absolute inset-[2px] bg-gradient-to-br from-[#1a1a2e] to-[#0a0a0a] rounded-3xl" />
              
              <div className="relative z-10">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#C71585] to-[#DC143C] rounded-2xl flex items-center justify-center"
                >
                  <PartyPopper className="w-10 h-10 text-[#FFD700]" />
                </motion.div>
                
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-white">
                  Ready to Make Your Event{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#FF8C00]">
                    Unforgettable?
                  </span>
                </h2>
                
                <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
                  Contact us today to book our JBL Party Box for your next celebration. Early booking recommended!
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.a
                    href="tel:9946563309"
                    className="inline-flex items-center justify-center px-8 py-4 font-bold text-lg uppercase bg-gradient-to-r from-[#C71585] to-[#DC143C] text-white rounded-xl border-2 border-[#FFD700]/50 shadow-lg"
                    whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(255, 215, 0, 0.6)" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Phone className="w-6 h-6 mr-3" />
                    Call: 9946563309
                  </motion.a>
                  
                  <motion.a
                    href="https://wa.me/919946563309?text=Hi%2C%20I%27m%20interested%20in%20renting%20the%20JBL%20Party%20Box.%20Please%20share%20the%20details."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-8 py-4 font-bold text-lg uppercase bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white rounded-xl shadow-lg"
                    whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(37, 211, 102, 0.6)" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <MessageCircle className="w-6 h-6 mr-3" />
                    WhatsApp
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Location Info */}
      <section className="relative py-12 px-6 border-t border-[#C71585]/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <div className="w-12 h-12 mb-4 bg-gradient-to-br from-[#C71585] to-[#DC143C] rounded-xl flex items-center justify-center">
              <MapPin className="w-6 h-6 text-[#FFD700]" />
            </div>
            <p className="text-gray-400 mb-2">Service Area</p>
            <p className="text-xl text-white font-semibold">
              Eriyappally, Pulpally & Surrounding Areas
            </p>
            <p className="text-[#FFD700] mt-2">Wayanad District, Kerala</p>
          </motion.div>
        </div>
      </section>
    </main>
  )
}