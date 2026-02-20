'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { Target, Shield, Heart, Handshake, Lightbulb, Users, Sparkles, TrendingUp, ArrowRight } from 'lucide-react'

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
      staggerChildren: 0.15,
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

const slideInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" }
  }
}

const slideInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" }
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

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0a0a0a] via-[#1a0515] to-[#0a0a0a] pt-32 pb-20">
        {/* Animated background */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div 
            className="absolute top-10 right-10 w-[500px] h-[500px] bg-[#C71585]/20 rounded-full blur-[120px]"
            animate={{ 
              scale: [1, 1.3, 1],
              x: [0, 50, 0],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div 
            className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-[#FFD700]/15 rounded-full blur-[120px]"
            animate={{ 
              scale: [1, 1.4, 1],
              x: [0, -50, 0],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          
          {/* Floating sparkles */}
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 bg-[#FFD700] rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -40, 0],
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
              className="inline-flex items-center gap-3 mb-8 px-6 py-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-5 h-5 text-[#FFD700]" />
              </motion.div>
              <span className="text-[#FFD700] font-semibold text-sm tracking-widest uppercase">
                About Us
              </span>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-5 h-5 text-[#FFD700]" />
              </motion.div>
            </motion.div>

            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-8">
              <motion.span 
                className="bg-gradient-to-r from-[#FFD700] via-[#FF8C00] to-[#FFD700] bg-clip-text text-transparent inline-block"
                style={{ backgroundSize: "200%" }}
                animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              >
                About PR Agencies
              </motion.span>
            </h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              15+ Years of Excellence in Fireworks & Celebrations
            </motion.p>

            {/* Decorative line */}
            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-[#C71585] via-[#FFD700] to-[#C71585] mx-auto rounded-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
          </motion.div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Our Story */}
      <section className="py-24 md:py-32 bg-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div 
            className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C71585]/5 rounded-full blur-[100px]"
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div 
            className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#FFD700]/5 rounded-full blur-[100px]"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            
            {/* Left Content */}
            <AnimatedSection>
              <motion.div variants={slideInLeft}>
                <motion.div 
                  className="inline-flex items-center gap-3 mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <motion.div
                    className="w-16 h-1 bg-gradient-to-r from-[#C71585] to-[#FFD700] rounded-full"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                  />
                  <span className="text-[#C71585] font-bold text-sm tracking-widest uppercase">
                    Our Story
                  </span>
                </motion.div>

                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
                  <span className="bg-gradient-to-r from-[#C71585] to-[#DC143C] bg-clip-text text-transparent">
                    From Humble Beginnings
                  </span>
                  <br />
                  <span className="text-gray-900">
                    to Wayanad's Trusted Brand
                  </span>
                </h2>

                <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                  <p>
                    Founded in <span className="font-bold text-[#C71585]">2008</span>, PR Agencies began with a simple mission: to bring joy to celebrations while maintaining the highest standards of quality. What started as a small fireworks shop in Wayanad has grown into the region's premier destination for premium crackers.
                  </p>
                  <p>
                    Over the years, we've built a reputation for reliability, quality, and fair pricing. Our commitment to customer satisfaction has made us the go-to choice for families, businesses, and event organizers across Wayanad.
                  </p>
                  <p>
                    Today, we serve thousands of satisfied customers annually, from families celebrating festivals to major events. Our commitment to excellence and safety remains unwavering.
                  </p>
                </div>

                {/* Stats inline */}
                <div className="flex flex-wrap gap-8 mt-10 pt-10 border-t border-gray-200">
                  <div>
                    <div className="text-4xl font-display font-bold text-[#C71585]">15+</div>
                    <div className="text-gray-500 text-sm mt-1">Years Experience</div>
                  </div>
                  <div>
                    <div className="text-4xl font-display font-bold text-[#C71585]">5000+</div>
                    <div className="text-gray-500 text-sm mt-1">Happy Customers</div>
                  </div>
                  <div>
                    <div className="text-4xl font-display font-bold text-[#C71585]">100%</div>
                    <div className="text-gray-500 text-sm mt-1">Quality Assured</div>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
            
            {/* Right Image */}
            <AnimatedSection>
              <motion.div 
                variants={slideInRight}
                className="relative"
              >
                <motion.div 
                  className="absolute -inset-6 bg-gradient-to-br from-[#C71585]/20 to-[#FFD700]/20 rounded-3xl blur-3xl"
                  animate={{ 
                    scale: [1, 1.05, 1],
                    opacity: [0.5, 0.7, 0.5]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                
                <motion.div 
                  className="relative rounded-3xl overflow-hidden shadow-2xl h-[450px] md:h-[550px] border-4 border-white"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative w-full h-full bg-gradient-to-br from-[#C71585] to-[#DC143C]">
                    <Image
                      src="https://images.unsplash.com/photo-1514443177563-06ca8a1e0ca5?w=800&q=80&auto=format&fit=crop"
                      alt="Our story - fireworks celebration"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#C71585]/40 via-transparent to-transparent"></div>
                  </div>
                  
                  {/* Badge overlay */}
                  <motion.div
                    className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-xl"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#C71585] to-[#DC143C] flex items-center justify-center">
                        <Shield className="w-7 h-7 text-[#FFD700]" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-lg">Trusted Since 2008</div>
                        <div className="text-gray-500 text-sm">Serving Wayanad with Pride</div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
                
                {/* Floating elements */}
                <motion.div
                  className="absolute -top-8 -right-8 w-28 h-28 bg-[#FFD700]/30 rounded-full blur-2xl"
                  animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <motion.div
                  className="absolute -bottom-8 -left-8 w-36 h-36 bg-[#DC143C]/30 rounded-full blur-2xl"
                  animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          
          <AnimatedSection>
            <motion.div 
              className="text-center mb-20"
              variants={fadeInUp}
            >
              <motion.div 
                className="inline-flex items-center justify-center gap-3 mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="w-16 h-1 bg-gradient-to-r from-transparent to-[#C71585] rounded-full"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
                <span className="text-[#C71585] font-bold text-sm tracking-widest uppercase">
                  Our Values
                </span>
                <motion.div
                  className="w-16 h-1 bg-gradient-to-l from-transparent to-[#C71585] rounded-full"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
              </motion.div>

              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-[#C71585] to-[#DC143C] bg-clip-text text-transparent">
                  What We Stand For
                </span>
              </h2>
              <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto">
                The principles that guide everything we do
              </p>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection>
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={staggerContainer}
            >
              {[
                {
                  icon: Target,
                  title: 'Quality Products',
                  desc: 'We never compromise on quality. Every product is carefully checked and verified before reaching our customers.',
                  gradient: 'from-[#C71585] to-[#DC143C]'
                },
                {
                  icon: Shield,
                  title: 'Safe & Tested',
                  desc: 'All our crackers are rigorously tested and meet safety standards for your complete peace of mind.',
                  gradient: 'from-[#DC143C] to-[#FF6B6B]'
                },
                {
                  icon: Heart,
                  title: 'Customer First',
                  desc: 'Your satisfaction is our success. We go above and beyond to ensure every customer leaves happy.',
                  gradient: 'from-[#FF8C00] to-[#FFD700]'
                },
                {
                  icon: Handshake,
                  title: 'Fair Pricing',
                  desc: 'Honest pricing, transparent dealings, and ethical business practices you can always count on.',
                  gradient: 'from-[#C71585] to-[#8B0A50]'
                },
                {
                  icon: Lightbulb,
                  title: 'Wide Selection',
                  desc: 'Constantly updating our inventory with new and exciting products to make your celebrations special.',
                  gradient: 'from-[#DC143C] to-[#C71585]'
                },
                {
                  icon: Users,
                  title: 'Community Focus',
                  desc: 'Deeply rooted in Wayanad, serving our community with pride and dedication for over 15 years.',
                  gradient: 'from-[#8B0A50] to-[#4A0E4E]'
                }
              ].map((value, index) => (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="group"
                >
                  <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 h-full border border-gray-100 hover:border-[#C71585]/20 relative overflow-hidden">
                    {/* Hover gradient overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${value.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`} />
                    
                    <motion.div
                      className={`relative w-16 h-16 mb-6 flex items-center justify-center rounded-2xl bg-gradient-to-br ${value.gradient} shadow-lg`}
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <value.icon className="w-8 h-8 text-white" strokeWidth={2} />
                    </motion.div>
                    
                    <h3 className="font-display text-xl font-bold mb-3 text-gray-900 group-hover:text-[#C71585] transition-colors">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {value.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-24 md:py-32 relative overflow-hidden bg-gradient-to-br from-[#0a0a0a] via-[#1a0515] to-[#0a0a0a]">
        {/* Animated sparkles */}
        <div className="absolute inset-0">
          {[...Array(40)].map((_, i) => (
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

        {/* Gradient orbs */}
        <motion.div 
          className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#C71585]/10 rounded-full blur-[150px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#FFD700]/10 rounded-full blur-[150px]"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-10">
          <AnimatedSection>
            <motion.div 
              className="text-center mb-20"
              variants={fadeInUp}
            >
              <motion.div 
                className="inline-flex items-center justify-center gap-3 mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="w-16 h-1 bg-gradient-to-r from-transparent to-[#FFD700] rounded-full"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
                <span className="text-[#FFD700] font-bold text-sm tracking-widest uppercase">
                  Our Impact
                </span>
                <motion.div
                  className="w-16 h-1 bg-gradient-to-l from-transparent to-[#FFD700] rounded-full"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
              </motion.div>

              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="text-white">Why Wayanad </span>
                <span className="bg-gradient-to-r from-[#FFD700] to-[#FF8C00] bg-clip-text text-transparent">Trusts Us</span>
              </h2>
              <p className="text-white/60 text-lg md:text-xl max-w-3xl mx-auto">
                Numbers that speak for themselves
              </p>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection>
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
              variants={staggerContainer}
            >
              {[
                { number: '15+', label: 'Years Experience', icon: TrendingUp },
                { number: '5000+', label: 'Happy Customers', icon: Users },
                { number: '120+', label: 'Product Varieties', icon: Sparkles },
                { number: '100%', label: 'Quality Assured', icon: Shield }
              ].map((stat, index) => (
                <motion.div 
                  key={index} 
                  className="text-center"
                  variants={scaleIn}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    className="inline-flex items-center justify-center w-20 h-20 mb-6 rounded-2xl bg-gradient-to-br from-[#C71585] to-[#DC143C] shadow-lg shadow-[#C71585]/30"
                    animate={{ 
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      delay: index * 0.3
                    }}
                  >
                    <stat.icon className="w-10 h-10 text-[#FFD700]" />
                  </motion.div>
                  <motion.div 
                    className="text-5xl md:text-6xl font-display font-bold mb-3"
                    style={{
                      background: 'linear-gradient(to right, #FFD700, #FF8C00)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-white/70 text-lg font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#C71585]/5 rounded-full blur-[100px]"
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-10">
          <AnimatedSection>
            <motion.div
              className="relative rounded-[2.5rem] p-12 md:p-20 text-center overflow-hidden"
              variants={scaleIn}
              style={{
                background: 'linear-gradient(135deg, #1a0515 0%, #2d0a1f 50%, #0a0a0a 100%)',
              }}
            >
              {/* Animated border glow */}
              <div className="absolute inset-0 rounded-[2.5rem] p-[2px] bg-gradient-to-r from-[#C71585] via-[#FFD700] to-[#C71585] opacity-50" 
                style={{ 
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              />

              {/* Animated background elements */}
              <div className="absolute inset-0 overflow-hidden rounded-[2.5rem]">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-3 h-3 bg-[#FFD700] rounded-full"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      y: [0, -50, 0],
                      opacity: [0.1, 0.8, 0.1],
                      scale: [0.5, 1.5, 0.5],
                    }}
                    transition={{
                      duration: 4 + Math.random() * 3,
                      repeat: Infinity,
                      delay: Math.random() * 3,
                    }}
                  />
                ))}
                
                {/* Gradient orbs */}
                <motion.div 
                  className="absolute -top-20 -left-20 w-[400px] h-[400px] bg-[#C71585]/20 rounded-full blur-[100px]"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 6, repeat: Infinity }}
                />
                <motion.div 
                  className="absolute -bottom-20 -right-20 w-[400px] h-[400px] bg-[#FFD700]/15 rounded-full blur-[100px]"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 8, repeat: Infinity }}
                />
              </div>

              <div className="relative z-10">
                <motion.div
                  className="inline-flex items-center gap-2 mb-8 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <Sparkles className="w-4 h-4 text-[#FFD700]" />
                  <span className="text-white/90 text-sm font-medium">Join Our Family</span>
                </motion.div>

                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                  <span className="text-white">Ready to Experience</span>
                  <br />
                  <span 
                    className="inline-block mt-2"
                    style={{
                      background: 'linear-gradient(to right, #FFD700, #FF8C00, #FFD700)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    the Difference?
                  </span>
                </h2>
                
                <p className="text-xl md:text-2xl mb-12 text-white/70 max-w-2xl mx-auto leading-relaxed">
                  Join thousands of satisfied customers across Wayanad who trust us for their celebrations
                </p>
                
                <div className="flex flex-col sm:flex-row gap-5 justify-center">
                  <motion.a
                    href="/products"
                    className="group inline-flex items-center justify-center gap-3 px-10 py-5 bg-gradient-to-r from-[#FFD700] to-[#FF8C00] text-gray-900 font-bold text-lg rounded-2xl shadow-lg shadow-[#FFD700]/30 hover:shadow-xl hover:shadow-[#FFD700]/40 transition-all duration-300"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Browse Products
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </motion.a>
                  <motion.a
                    href="/contact"
                    className="group inline-flex items-center justify-center gap-3 px-10 py-5 bg-white/10 backdrop-blur-sm text-white font-bold text-lg rounded-2xl border-2 border-white/30 hover:bg-white hover:text-gray-900 transition-all duration-300"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Contact Us
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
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