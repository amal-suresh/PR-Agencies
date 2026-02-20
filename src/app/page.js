'use client'
import { Shield, IndianRupee, Clock, Star, Phone, Truck, MessageCircle, MapPin } from 'lucide-react'
import Hero from '@/components/ui/Hero'
import SectionTitle from '@/components/ui/SectionTitle'
import ServiceCard from '@/components/ui/ServiceCard'
import ProductCard from '@/components/ui/ProductCard'
import Button from '@/components/ui/Button'
import { services, crackerCategories } from '@/data/services'
import { products } from '@/data/products'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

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

export default function Home() {
  const featuredProducts = products.slice(0, 6)

  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* About Brief Section */}
      <section className="py-20 md:py-32 bg-white relative overflow-hidden">
        {/* Subtle Decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#C71585]/5 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#FFD700]/5 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

            {/* Left Content */}
            <AnimatedSection>
              <motion.div variants={slideInLeft}>
                {/* Simple Badge */}
                <motion.div
                  className="inline-flex items-center gap-2 mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <motion.div
                    className="w-12 h-0.5 bg-gradient-to-r from-[#C71585] to-[#FFD700]"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                  />
                  <span className="text-[#C71585] font-bold text-sm tracking-widest uppercase">
                    About Us
                  </span>
                </motion.div>

                {/* Main Heading */}
                <motion.h2
                  className="font-display text-5xl md:text-6xl font-bold mb-8 leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  <span className="bg-gradient-to-r from-[#C71585] to-[#DC143C] bg-clip-text text-transparent">
                    Your Trusted Partner
                  </span>
                  <br />
                  <span className="text-gray-900">
                    for Every Celebration
                  </span>
                </motion.h2>

                {/* Description */}
                <motion.div
                  className="space-y-6 mb-10"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <p className="text-gray-600 text-lg leading-relaxed">
                    With over <span className="font-bold text-[#C71585]">8+ years of excellence</span> in Wayanad, PR Agencies is your premier destination for premium quality fireworks and crackers.
                  </p>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    We source <span className="font-bold text-[#C71585]">directly from Sivakasi</span> with no middlemen, ensuring you get the <span className="font-bold text-[#C71585]">best prices in the district</span> for all your celebrations.
                  </p>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                  className="flex flex-col sm:flex-row gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  {/* Primary Button */}
                  <motion.a
                    href="/about"
                    className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#C71585] to-[#DC143C] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Learn More About Us
                  </motion.a>

                  {/* Secondary Button */}
                  <motion.a
                    href="tel:09207576740"
                    className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#C71585] font-bold rounded-xl border-2 border-[#C71585] shadow-lg hover:bg-[#C71585] hover:text-white transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Call: 09207576740
                  </motion.a>
                </motion.div>
              </motion.div>
            </AnimatedSection>

            {/* Right Logo Section */}
            <AnimatedSection>
              <motion.div
                variants={slideInRight}
                className="relative h-full flex items-center justify-center"
              >
                {/* Glow effect */}
                <motion.div
                  className="absolute -inset-4 bg-gradient-to-br from-[#C71585]/20 to-[#FFD700]/20 rounded-3xl blur-2xl"
                  animate={{
                    scale: [1, 1.05, 1],
                    opacity: [0.5, 0.7, 0.5]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                />

                {/* Logo container */}
                <motion.div
                  className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-[#0a0a0a] via-[#1a0515] to-[#0a0a0a] p-12 md:p-16"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Inner glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#C71585]/10 to-[#FFD700]/10"></div>

                  {/* Logo Content */}
                  <div className="relative z-10 text-center">
                    {/* Logo Icon */}
                    <motion.div
                      className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-8 bg-gradient-to-br from-[#C71585] via-[#DC143C] to-[#4A0E4E] rounded-2xl flex items-center justify-center border-4 border-[#FFD700]/50 shadow-2xl"
                      animate={{
                        boxShadow: [
                          "0 0 30px rgba(199, 21, 133, 0.5)",
                          "0 0 60px rgba(255, 215, 0, 0.5)",
                          "0 0 30px rgba(199, 21, 133, 0.5)"
                        ]
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <motion.span
                        className="text-6xl md:text-7xl"
                        animate={{
                          rotate: [0, 10, -10, 0],
                          scale: [1, 1.1, 1]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        {/* 🎆 */}
                        <Image className='rounded-sm object-fit' src="/logo-without-text.png" alt='pr-agencies-logo' width={90} height={90} />
                      </motion.span>
                    </motion.div>

                    {/* Brand Name */}
                    <motion.h3
                      className="font-display text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-[#FFD700] via-[#FF8C00] to-[#FFD700] bg-clip-text text-transparent"
                      style={{ backgroundSize: '200%' }}
                      animate={{ backgroundPosition: ['0%', '100%', '0%'] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      PR AGENCIES
                    </motion.h3>

                    {/* Tagline */}
                    <p className="text-[#C71585] text-sm md:text-base tracking-[0.2em] font-semibold uppercase mb-6">
                      Fireworks & Crackers
                    </p>

                    {/* USP Tags */}
                    <div className="flex flex-wrap justify-center gap-3">
                      <span className="px-4 py-2 bg-[#FFD700]/10 border border-[#FFD700]/30 rounded-full text-[#FFD700] text-xs font-bold">
                        Direct from Sivakasi
                      </span>
                      <span className="px-4 py-2 bg-[#FFD700]/10 border border-[#FFD700]/30 rounded-full text-[#FFD700] text-xs font-bold">
                        Best Prices
                      </span>
                    </div>
                  </div>

                  {/* Decorative border */}
                  <div className="absolute inset-0 border-2 border-[#C71585]/30 rounded-3xl"></div>
                </motion.div>

                {/* Floating elements */}
                <motion.div
                  className="absolute -top-6 -right-6 w-24 h-24 bg-[#FFD700]/30 rounded-full blur-xl"
                  animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <motion.div
                  className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#DC143C]/30 rounded-full blur-xl"
                  animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
              </motion.div>
            </AnimatedSection>

          </div>
        </div>
      </section>



      {/* Crackers Categories Section */}
      <section className="py-20 md:py-32 relative overflow-hidden bg-gradient-to-br from-[#0a0a0a] via-[#1a0515] to-[#0a0a0a]">
        {/* Enhanced Animated background */}
        <div className="absolute inset-0">
          {/* Gradient blobs */}
          <motion.div
            className="absolute top-0 left-1/4 w-96 h-96 bg-[#C71585]/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              x: [0, 50, 0],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#FFD700]/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.4, 1],
              x: [0, -50, 0],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />

          {/* Floating sparkles */}
          <div className="absolute inset-0 opacity-20">
            {[...Array(25)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 bg-[#FFD700] rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  scale: [0, 2, 0],
                  opacity: [0, 1, 0],
                  y: [0, -30, 0],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 3,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-10">

          {/* Section Header */}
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
                  className="w-12 h-0.5 bg-gradient-to-r from-transparent to-[#FFD700]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
                <motion.span
                  className="text-[#FFD700] font-bold text-sm tracking-widest uppercase"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Our Categories
                </motion.span>
                <motion.div
                  className="w-12 h-0.5 bg-gradient-to-l from-transparent to-[#FFD700]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
              </motion.div>

              <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
                <motion.span
                  className="bg-gradient-to-r from-[#FFD700] via-[#FF8C00] to-[#FFD700] bg-clip-text text-transparent"
                  style={{ backgroundSize: "200%" }}
                  animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                >
                  Fireworks Categories
                </motion.span>
              </h2>
              <p className="text-white/80 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                Explore our wide range of premium quality crackers for every celebration
              </p>
            </motion.div>
          </AnimatedSection>

          {/* Categories Grid */}
          <AnimatedSection>
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
              variants={staggerContainer}
            >
              {crackerCategories.map((category, index) => (
                <motion.div
                  key={category.id}
                  variants={scaleIn}
                  custom={index}
                >
                  <motion.div
                    className="group relative rounded-2xl overflow-hidden shadow-2xl cursor-pointer border-2 border-[#FFD700]/10 hover:border-[#FFD700]/30 transition-all duration-300"
                    whileHover={{ y: -10, scale: 1.02 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    {/* Image Container */}
                    <div className="relative h-80 overflow-hidden">
                      <motion.div
                        className="absolute inset-0"
                        whileHover={{ scale: 1.15 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Image
                          src={category.image}
                          alt={category.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      </motion.div>

                      {/* Dark gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>

                      {/* Hover gradient overlay */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-[#C71585]/60 via-[#DC143C]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      />

                      {/* Glowing border effect on hover */}
                      <motion.div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{
                          boxShadow: "inset 0 0 30px rgba(255, 215, 0, 0.3)"
                        }}
                      />
                    </div>

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                      <motion.div
                        initial={{ y: 0 }}
                        whileHover={{ y: -5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <h3 className="font-display text-2xl md:text-3xl font-bold mb-3 text-[#FFD700] group-hover:text-white transition-colors duration-300">
                          {category.name}
                        </h3>
                        <p className="text-gray-200 text-sm md:text-base leading-relaxed">
                          {category.description}
                        </p>
                      </motion.div>

                      {/* Animated arrow icon */}
                      <motion.div
                        className="absolute top-6 right-6 w-10 h-10 rounded-full bg-[#FFD700]/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100"
                        initial={{ scale: 0, rotate: -180 }}
                        whileHover={{ scale: 1, rotate: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <svg className="w-5 h-5 text-[#FFD700]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </motion.div>
                    </div>

                    {/* Corner sparkle effect */}
                    <motion.div
                      className="absolute top-4 left-4 opacity-0 group-hover:opacity-100"
                      animate={{
                        rotate: [0, 360],
                        scale: [1, 1.2, 1]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <div className="w-3 h-3 bg-[#FFD700] rounded-full blur-sm"></div>
                    </motion.div>
                    <motion.div
                      className="absolute bottom-24 right-4 opacity-0 group-hover:opacity-100"
                      animate={{
                        rotate: [360, 0],
                        scale: [1, 1.3, 1]
                      }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                    >
                      <div className="w-2 h-2 bg-[#FFD700] rounded-full blur-sm"></div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatedSection>

          {/* Optional CTA Button */}
          <AnimatedSection>
            <motion.div
              className="text-center mt-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <motion.a
                href="/products"
                className="inline-flex items-center justify-center px-10 py-5 bg-gradient-to-r from-[#FFD700] to-[#FF8C00] text-black font-bold text-lg rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(255, 215, 0, 0.6)" }}
                whileTap={{ scale: 0.95 }}
              >
                View All Products
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-white via-gray-50/50 to-white relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-10 right-10 w-72 h-72 bg-[#C71585]/5 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-10 left-10 w-72 h-72 bg-[#FFD700]/5 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />

          {/* Floating sparkles */}
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-[#FFD700] rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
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

        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-10">

          {/* Section Header */}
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
                <motion.span
                  className="text-[#C71585] font-bold text-sm tracking-widest uppercase"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Best Sellers
                </motion.span>
                <motion.div
                  className="w-12 h-0.5 bg-gradient-to-l from-transparent to-[#C71585]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
              </motion.div>

              <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
                <span className="bg-gradient-to-r from-[#C71585] via-[#DC143C] to-[#C71585] bg-clip-text text-transparent">
                  Featured Products
                </span>
              </h2>
              <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                Handpicked selection of our most popular crackers for your celebrations
              </p>
            </motion.div>
          </AnimatedSection>

          {/* Products Grid */}
          <AnimatedSection>
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
              variants={staggerContainer}
            >
              {featuredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  variants={scaleIn}
                  custom={index}
                >
                  <motion.div
                    whileHover={{ y: -12, scale: 1.02 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatedSection>

          {/* CTA Button */}
          <AnimatedSection>
            <motion.div
              className="text-center mt-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <motion.a
                href="/products"
                className="inline-flex items-center justify-center px-10 py-5 bg-gradient-to-r from-[#C71585] to-[#DC143C] text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-[#C71585]/20"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 60px rgba(199, 21, 133, 0.4)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                Browse All Products
                <motion.svg
                  className="w-5 h-5 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </motion.svg>
              </motion.a>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>
      {/* Why Choose Us Section */}
      <section className="py-20 md:py-32 relative overflow-hidden bg-gradient-to-br from-[#0a0a0a] via-[#1a0515] to-[#0a0a0a]">
        {/* Enhanced background effects */}
        <div className="absolute inset-0">
          {/* Gradient blobs */}
          <motion.div
            className="absolute top-0 left-1/3 w-96 h-96 bg-[#C71585]/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              x: [0, 50, 0],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-0 right-1/3 w-96 h-96 bg-[#FFD700]/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.4, 1],
              x: [0, -50, 0],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />

          {/* Floating sparkles - deterministic positions to avoid hydration mismatch */}
          <div className="absolute inset-0">
            {[
              { left: '3%', top: '8%', duration: 3.5, delay: 0 },
              { left: '12%', top: '25%', duration: 4, delay: 0.2 },
              { left: '22%', top: '55%', duration: 3.8, delay: 0.4 },
              { left: '8%', top: '75%', duration: 4.2, delay: 0.6 },
              { left: '18%', top: '90%', duration: 3.6, delay: 0.8 },
              { left: '28%', top: '15%', duration: 4.5, delay: 1 },
              { left: '35%', top: '40%', duration: 3.9, delay: 1.2 },
              { left: '42%', top: '70%', duration: 4.1, delay: 1.4 },
              { left: '38%', top: '85%', duration: 3.7, delay: 1.6 },
              { left: '48%', top: '5%', duration: 4.3, delay: 1.8 },
              { left: '55%', top: '30%', duration: 3.5, delay: 2 },
              { left: '52%', top: '60%', duration: 4, delay: 2.2 },
              { left: '62%', top: '20%', duration: 3.8, delay: 2.4 },
              { left: '58%', top: '80%', duration: 4.2, delay: 2.6 },
              { left: '68%', top: '45%', duration: 3.6, delay: 2.8 },
              { left: '72%', top: '10%', duration: 4.5, delay: 0.1 },
              { left: '78%', top: '35%', duration: 3.9, delay: 0.3 },
              { left: '75%', top: '65%', duration: 4.1, delay: 0.5 },
              { left: '82%', top: '88%', duration: 3.7, delay: 0.7 },
              { left: '88%', top: '22%', duration: 4.3, delay: 0.9 },
              { left: '92%', top: '50%', duration: 3.5, delay: 1.1 },
              { left: '85%', top: '72%', duration: 4, delay: 1.3 },
              { left: '95%', top: '12%', duration: 3.8, delay: 1.5 },
              { left: '90%', top: '95%', duration: 4.2, delay: 1.7 },
              { left: '5%', top: '42%', duration: 3.6, delay: 1.9 },
              { left: '15%', top: '68%', duration: 4.5, delay: 2.1 },
              { left: '25%', top: '3%', duration: 3.9, delay: 2.3 },
              { left: '32%', top: '92%', duration: 4.1, delay: 2.5 },
              { left: '45%', top: '38%', duration: 3.7, delay: 2.7 },
              { left: '65%', top: '78%', duration: 4.3, delay: 2.9 },
              { left: '2%', top: '58%', duration: 3.5, delay: 0.15 },
              { left: '97%', top: '32%', duration: 4, delay: 0.35 },
              { left: '50%', top: '95%', duration: 3.8, delay: 0.55 },
              { left: '70%', top: '2%', duration: 4.2, delay: 0.75 },
              { left: '40%', top: '52%', duration: 3.6, delay: 0.95 },
              { left: '60%', top: '48%', duration: 4.5, delay: 1.15 },
              { left: '80%', top: '58%', duration: 3.9, delay: 1.35 },
              { left: '20%', top: '82%', duration: 4.1, delay: 1.55 },
              { left: '30%', top: '28%', duration: 3.7, delay: 1.75 },
              { left: '85%', top: '42%', duration: 4.3, delay: 1.95 },
            ].map((pos, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-[#FFD700] rounded-full"
                style={{
                  left: pos.left,
                  top: pos.top,
                }}
                animate={{
                  scale: [0, 2, 0],
                  opacity: [0, 1, 0],
                  y: [0, -30, 0],
                }}
                transition={{
                  duration: pos.duration,
                  repeat: Infinity,
                  delay: pos.delay,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-10">

          {/* Section Header */}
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
                  className="w-12 h-0.5 bg-gradient-to-r from-transparent to-[#FFD700]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
                <span className="text-[#FFD700] font-bold text-sm tracking-widest uppercase">
                  Why Choose Us
                </span>
                <motion.div
                  className="w-12 h-0.5 bg-gradient-to-l from-transparent to-[#FFD700]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
              </motion.div>

              <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
                <span className="bg-gradient-to-r from-[#FFD700] via-[#FF8C00] to-[#FFD700] bg-clip-text text-transparent">
                  Why PR Agencies?
                </span>
              </h2>
              <p className="text-white/80 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                Your trusted partner for quality crackers in Wayanad - Direct from Sivakasi
              </p>
            </motion.div>
          </AnimatedSection>

          {/* Features Grid */}
          <AnimatedSection>
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10"
              variants={staggerContainer}
            >
              {[
                {
                  icon: Star,
                  title: 'Quality Products',
                  desc: 'Quality crackers direct from Sivakasi',
                  color: '#FFD700'
                },
                {
                  icon: Truck,
                  title: 'No Middleman',
                  desc: 'Direct sourcing ensures best quality & prices',
                  color: '#FF8C00'
                },
                {
                  icon: IndianRupee,
                  title: 'Best Prices',
                  desc: 'Lowest prices in the district guaranteed',
                  color: '#FFD700'
                },
                {
                  icon: Clock,
                  title: '8+ Years',
                  desc: 'Trusted by 2000+ happy customers in Wayanad',
                  color: '#FF8C00'
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  custom={index}
                >
                  <motion.div
                    className="relative group text-center"
                    whileHover={{ y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Card background */}
                    <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border-2 border-white/10 group-hover:border-[#FFD700]/50 transition-all duration-300">

                      {/* Glow effect on hover */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-[#C71585]/20 to-[#FFD700]/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"
                        style={{ zIndex: -1 }}
                      />

                      {/* Icon */}
                      <motion.div
                        className="relative mx-auto mb-6 w-20 h-20 flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#C71585] to-[#DC143C] shadow-lg group-hover:shadow-2xl transition-all duration-300"
                        whileHover={{
                          rotate: 360,
                          scale: 1.1
                        }}
                        transition={{ duration: 0.6 }}
                      >
                        <item.icon className="w-10 h-10 text-[#FFD700]" strokeWidth={2.5} />

                        {/* Animated ring */}
                        <motion.div
                          className="absolute inset-0 rounded-2xl border-2 border-[#FFD700]"
                          animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.5, 0, 0.5]
                          }}
                          transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                        />
                      </motion.div>

                      {/* Content */}
                      <h3 className="font-display text-2xl font-bold mb-3 text-[#FFD700] group-hover:text-white transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className="text-white/70 leading-relaxed group-hover:text-white/90 transition-colors duration-300">
                        {item.desc}
                      </p>

                      {/* Corner decoration */}
                      <motion.div
                        className="absolute top-3 right-3 w-2 h-2 bg-[#FFD700] rounded-full opacity-0 group-hover:opacity-100"
                        animate={{
                          scale: [1, 1.5, 1],
                        }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatedSection>
        </div>
      </section>
      {/* Contact CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-white via-gray-50/50 to-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-10 left-10 w-72 h-72 bg-[#C71585]/5 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-10 right-10 w-72 h-72 bg-[#FFD700]/5 rounded-full blur-3xl"
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-10">
          <AnimatedSection>
            <motion.div
              className="relative rounded-3xl p-12 md:p-16 lg:p-20 text-center text-white shadow-2xl overflow-hidden bg-gradient-to-br from-[#C71585] via-[#DC143C] to-[#4A0E4E]"
              variants={scaleIn}
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
            >
              {/* Animated background effects - deterministic positions */}
              <div className="absolute inset-0">
                {[
                  { width: 4, height: 3, left: '5%', top: '10%', duration: 3.5, delay: 0 },
                  { width: 3, height: 4, left: '15%', top: '30%', duration: 4, delay: 0.3 },
                  { width: 5, height: 3, left: '25%', top: '60%', duration: 3.8, delay: 0.6 },
                  { width: 3, height: 5, left: '35%', top: '20%', duration: 4.2, delay: 0.9 },
                  { width: 4, height: 4, left: '45%', top: '80%', duration: 3.6, delay: 1.2 },
                  { width: 5, height: 5, left: '55%', top: '15%', duration: 4.5, delay: 1.5 },
                  { width: 3, height: 3, left: '65%', top: '50%', duration: 3.9, delay: 1.8 },
                  { width: 4, height: 5, left: '75%', top: '70%', duration: 4.1, delay: 0.2 },
                  { width: 5, height: 4, left: '85%', top: '25%', duration: 3.7, delay: 0.5 },
                  { width: 3, height: 4, left: '95%', top: '85%', duration: 4.3, delay: 0.8 },
                  { width: 4, height: 3, left: '10%', top: '75%', duration: 3.5, delay: 1.1 },
                  { width: 5, height: 5, left: '20%', top: '45%', duration: 4, delay: 1.4 },
                  { width: 3, height: 3, left: '30%', top: '90%', duration: 3.8, delay: 1.7 },
                  { width: 4, height: 4, left: '40%', top: '5%', duration: 4.2, delay: 0.1 },
                  { width: 5, height: 3, left: '50%', top: '55%', duration: 3.6, delay: 0.4 },
                  { width: 3, height: 5, left: '60%', top: '35%', duration: 4.5, delay: 0.7 },
                  { width: 4, height: 4, left: '70%', top: '95%', duration: 3.9, delay: 1 },
                  { width: 5, height: 5, left: '80%', top: '40%', duration: 4.1, delay: 1.3 },
                  { width: 3, height: 3, left: '90%', top: '65%', duration: 3.7, delay: 1.6 },
                  { width: 4, height: 5, left: '2%', top: '50%', duration: 4.3, delay: 1.9 },
                ].map((particle, i) => (
                  <motion.div
                    key={i}
                    className="absolute rounded-full bg-[#FFD700]"
                    style={{
                      width: `${particle.width}px`,
                      height: `${particle.height}px`,
                      left: particle.left,
                      top: particle.top,
                    }}
                    animate={{
                      y: [0, -40, 0],
                      opacity: [0.2, 1, 0.2],
                      scale: [1, 1.5, 1],
                    }}
                    transition={{
                      duration: particle.duration,
                      repeat: Infinity,
                      delay: particle.delay,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </div>

              <div className="relative z-10">
                {/* Heading */}
                <motion.h2
                  className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="bg-gradient-to-r from-[#FFD700] via-[#FF8C00] to-[#FFD700] bg-clip-text text-transparent">
                    Ready to Light Up
                  </span>
                  <br />
                  <span className="text-white">
                    Your Celebration?
                  </span>
                </motion.h2>

                {/* Description */}
                <motion.p
                  className="text-xl md:text-2xl mb-10 text-white/90 max-w-3xl mx-auto leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  Visit our shop in Pulpally, Wayanad or call us for the best deals on crackers
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                  className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center items-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  {/* Contact Button */}
                  <motion.a
                    href="/contact"
                    className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#C71585] font-bold text-base rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
                    whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(255, 255, 255, 0.3)" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Contact Us
                  </motion.a>

                  {/* WhatsApp Button */}
                  <motion.a
                    href="https://wa.me/919207576740?text=Hi%2C%20I%27m%20interested%20in%20buying%20crackers.%20Please%20share%20the%20details."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-8 py-4 bg-[#25D366] text-white font-bold text-base rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
                    whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(37, 211, 102, 0.3)" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    WhatsApp
                  </motion.a>

                  {/* Google Maps Button */}
                  <motion.a
                    href="https://maps.google.com/?q=PR+Agencies+Pulpally+Wayanad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-white font-bold text-base rounded-xl border-2 border-white hover:bg-white hover:text-[#C71585] transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <MapPin className="w-5 h-5 mr-2" />
                    Get Directions
                  </motion.a>
                </motion.div>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}