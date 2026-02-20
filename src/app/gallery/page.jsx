'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import Image from 'next/image'
import { Sparkles, Play, Star, Quote, Camera } from 'lucide-react'

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
}

// Animated Section Component
function AnimatedSection({ children, className = "" }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function Gallery() {
  const galleryImages = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1514443177563-06ca8a1e0ca5?w=800&q=80',
      title: 'Vishu Celebration 2024',
      category: 'Festivals'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1482575832494-771f74bf6857?w=800&q=80',
      title: 'Sparkler Magic',
      category: 'Products'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=800&q=80',
      title: 'Ground Chakkar Display',
      category: 'Products'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1516205651411-aef33a44f7c2?w=800&q=80',
      title: 'Wedding Fireworks',
      category: 'Events'
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80',
      title: 'New Year Celebration',
      category: 'Festivals'
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1530047625168-4b29bfbbe1fc?w=800&q=80',
      title: 'Colorful Display',
      category: 'Products'
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1481162854517-d9e353af153d?w=800&q=80',
      title: 'Aerial Fireworks Show',
      category: 'Events'
    },
    {
      id: 8,
      src: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&q=80',
      title: 'Festival Crackers',
      category: 'Festivals'
    },
    {
      id: 9,
      src: 'https://images.unsplash.com/photo-1464629524846-b20650e6460c?w=800&q=80',
      title: 'Fountain Show',
      category: 'Products'
    },
    {
      id: 10,
      src: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80',
      title: 'Birthday Celebration',
      category: 'Events'
    },
    {
      id: 11,
      src: 'https://images.unsplash.com/photo-1451772741724-d20990422508?w=800&q=80',
      title: 'Christmas Special',
      category: 'Festivals'
    },
    {
      id: 12,
      src: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80',
      title: 'Sky Shots Display',
      category: 'Products'
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0a0a0a] via-[#1a0515] to-[#0a0a0a] pt-32 pb-20">
        {/* Animated background */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div 
            className="absolute top-10 right-10 w-96 h-96 bg-[#C71585]/20 rounded-full blur-3xl"
            animate={{ 
              scale: [1, 1.3, 1],
              x: [0, 50, 0],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div 
            className="absolute bottom-10 left-10 w-96 h-96 bg-[#FFD700]/20 rounded-full blur-3xl"
            animate={{ 
              scale: [1, 1.4, 1],
              x: [0, -50, 0],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          
          {/* Floating sparkles */}
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-[#FFD700] rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Camera className="w-6 h-6 text-[#FFD700]" />
              </motion.div>
              <span className="text-[#FFD700] font-bold text-sm tracking-widest uppercase">
                Gallery
              </span>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Camera className="w-6 h-6 text-[#FFD700]" />
              </motion.div>
            </motion.div>

            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">
              <motion.span 
                className="bg-gradient-to-r from-[#FFD700] via-[#FF8C00] to-[#FFD700] bg-clip-text text-transparent"
                style={{ backgroundSize: "200%" }}
                animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              >
                Our Gallery
              </motion.span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              Capturing the magic of celebrations and the beauty of our fireworks
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          
          <AnimatedSection>
            <motion.div 
              className="text-center mb-16"
              variants={fadeInUp}
            >
              <motion.div 
                className="inline-flex items-center justify-center gap-2 mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="w-12 h-0.5 bg-gradient-to-r from-transparent to-[#C71585]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
                <span className="text-[#C71585] font-bold text-sm tracking-widest uppercase">
                  Our Work
                </span>
                <motion.div
                  className="w-12 h-0.5 bg-gradient-to-l from-transparent to-[#C71585]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
              </motion.div>

              <h2 className="font-display text-5xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-[#C71585] to-[#DC143C] bg-clip-text text-transparent">
                  Moments of Joy
                </span>
              </h2>
              <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto">
                Captured through our premium fireworks displays
              </p>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection>
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={staggerContainer}
            >
              {galleryImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  variants={scaleIn}
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer aspect-square border-2 border-gray-100 hover:border-[#C71585]/30">
                    <Image
                      src={image.src}
                      alt={image.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Content */}
                    <motion.div 
                      className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                      initial={{ y: 20, opacity: 0 }}
                      whileHover={{ y: 0, opacity: 1 }}
                    >
                      <div className="inline-block px-3 py-1 bg-gradient-to-r from-[#C71585] to-[#DC143C] rounded-full text-xs font-bold mb-2 uppercase">
                        {image.category}
                      </div>
                      <h3 className="text-xl font-bold">{image.title}</h3>
                    </motion.div>

                    {/* Corner sparkle */}
                    <motion.div
                      className="absolute top-4 right-4 opacity-0 group-hover:opacity-100"
                      animate={{ 
                        rotate: [0, 360],
                        scale: [1, 1.2, 1]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Sparkles className="w-6 h-6 text-[#FFD700]" />
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 md:py-32 relative overflow-hidden bg-gradient-to-br from-[#0a0a0a] via-[#1a0515] to-[#0a0a0a]">
        {/* Animated sparkles */}
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-[#FFD700] rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [0, 1.5, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-10">
          <AnimatedSection>
            <motion.div 
              className="text-center mb-16"
              variants={fadeInUp}
            >
              <h2 className="font-display text-5xl md:text-6xl font-bold mb-6 text-[#FFD700]">
                Watch Our Displays
              </h2>
              <p className="text-white/80 text-lg md:text-xl max-w-3xl mx-auto">
                Experience the spectacular shows we create
              </p>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection>
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
              variants={staggerContainer}
            >
              {[
                { title: 'Wedding Celebration Display', desc: 'Beautiful wedding fireworks in Wayanad' },
                { title: 'Festival Fireworks Show', desc: 'Spectacular display for Vishu celebrations' }
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  variants={scaleIn}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border-2 border-white/10 hover:border-[#FFD700]/30 transition-all">
                    <div className="relative aspect-video bg-gradient-to-br from-[#C71585] to-[#DC143C] rounded-xl mb-4 flex items-center justify-center overflow-hidden group">
                      <motion.div
                        className="absolute inset-0 bg-black/40"
                        whileHover={{ opacity: 0 }}
                      />
                      <motion.div
                        whileHover={{ scale: 1.2 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Play className="w-16 h-16 text-[#FFD700]" fill="currentColor" />
                      </motion.div>
                      <span className="absolute bottom-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-sm rounded-full text-white text-xs">
                        Coming Soon
                      </span>
                    </div>
                    <h3 className="text-white font-bold text-xl mb-2">
                      {item.title}
                    </h3>
                    <p className="text-white/70 text-sm">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          
          <AnimatedSection>
            <motion.div 
              className="text-center mb-16"
              variants={fadeInUp}
            >
              <motion.div 
                className="inline-flex items-center justify-center gap-2 mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="w-12 h-0.5 bg-gradient-to-r from-transparent to-[#C71585]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
                <span className="text-[#C71585] font-bold text-sm tracking-widest uppercase">
                  Testimonials
                </span>
                <motion.div
                  className="w-12 h-0.5 bg-gradient-to-l from-transparent to-[#C71585]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
              </motion.div>

              <h2 className="font-display text-5xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-[#C71585] to-[#DC143C] bg-clip-text text-transparent">
                  What Our Clients Say
                </span>
              </h2>
              <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto">
                Trusted by thousands across Wayanad
              </p>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection>
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
              variants={staggerContainer}
            >
              {[
                {
                  name: 'Rajesh Kumar',
                  role: 'Wedding Client',
                  text: 'The fireworks display at our wedding was absolutely stunning! PR Agencies made our special day even more memorable. Highly recommended!'
                },
                {
                  name: 'Priya Menon',
                  role: 'Festival Shopper',
                  text: 'Best quality crackers in Wayanad! Safe, colorful, and reasonably priced. The staff is very helpful in selecting the right products.'
                },
                {
                  name: 'Suresh Babu',
                  role: 'Event Organizer',
                  text: 'Professional service and high-quality products. They helped make our corporate event a grand success. Will definitely use again!'
                }
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border-2 border-gray-100 hover:border-[#C71585]/30 h-full">
                    <motion.div
                      className="mb-4"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Quote className="w-10 h-10 text-[#FFD700]" />
                    </motion.div>
                    
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <Star className="w-5 h-5 text-[#FFD700] fill-[#FFD700]" />
                        </motion.div>
                      ))}
                    </div>
                    
                    <p className="text-gray-600 mb-6 italic leading-relaxed">
                      "{testimonial.text}"
                    </p>
                    
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C71585] to-[#DC143C] flex items-center justify-center text-white font-bold">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-gray-900">{testimonial.name}</div>
                        <div className="text-sm text-gray-500">{testimonial.role}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <AnimatedSection>
            <motion.div
              className="relative rounded-3xl p-12 md:p-16 text-center text-white shadow-2xl overflow-hidden bg-gradient-to-br from-[#C71585] via-[#DC143C] to-[#4A0E4E]"
              variants={scaleIn}
              whileHover={{ scale: 1.01 }}
            >
              {/* Animated background */}
              <div className="absolute inset-0">
                {[...Array(15)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-3 h-3 bg-[#FFD700] rounded-full"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      y: [0, -30, 0],
                      opacity: [0.2, 1, 0.2],
                      scale: [1, 1.5, 1],
                    }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                    }}
                  />
                ))}
              </div>

              <div className="relative z-10">
                <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-[#FFD700]">
                  Create Your Own Spectacular Moment
                </h2>
                <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
                  Let us help make your celebration unforgettable with our premium fireworks
                </p>
                <div className="flex flex-col sm:flex-row gap-5 justify-center">
                  <motion.a
                    href="/products"
                    className="inline-flex items-center justify-center px-10 py-5 bg-white text-[#C71585] font-bold text-lg rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Browse Products
                  </motion.a>
                  <motion.a
                    href="/contact"
                    className="inline-flex items-center justify-center px-10 py-5 bg-transparent text-white font-bold text-lg rounded-xl border-2 border-white hover:bg-white hover:text-[#C71585] transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Contact Us
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}