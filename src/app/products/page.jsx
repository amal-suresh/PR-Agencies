'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import ProductCard from '@/components/ui/ProductCard'
import { products, categories } from '@/data/products'
import { Sparkles, CheckCircle2, MessageCircle, Phone, Filter } from 'lucide-react'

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

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('All Products')

  const filteredProducts = selectedCategory === 'All Products' 
    ? products 
    : products.filter(p => p.category === selectedCategory)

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
                <Sparkles className="w-6 h-6 text-[#FFD700]" />
              </motion.div>
              <span className="text-[#FFD700] font-bold text-sm tracking-widest uppercase">
                Our Products
              </span>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-6 h-6 text-[#FFD700]" />
              </motion.div>
            </motion.div>

            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">
              <motion.span 
                className="bg-gradient-to-r from-[#FFD700] via-[#FF8C00] to-[#FFD700] bg-clip-text text-transparent"
                style={{ backgroundSize: "200%" }}
                animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              >
                Premium Crackers
              </motion.span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              Quality fireworks and crackers for every celebration
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-6 bg-white/95 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <div className="flex items-center gap-3 mb-4">
            <Filter className="w-5 h-5 text-[#C71585]" />
            <span className="font-bold text-gray-700">Filter by Category:</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-[#C71585] to-[#DC143C] text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          <AnimatePresence mode="wait">
            {filteredProducts.length > 0 ? (
              <motion.div
                key={selectedCategory}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Results count */}
                <motion.div 
                  className="text-center mb-12"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <p className="text-gray-600 text-lg">
                    Showing <span className="font-bold text-[#C71585]">{filteredProducts.length}</span> {selectedCategory === 'All Products' ? 'products' : `products in ${selectedCategory}`}
                  </p>
                </motion.div>

                {/* Products Grid */}
                <AnimatedSection>
                  <motion.div 
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                    variants={staggerContainer}
                  >
                    {filteredProducts.map((product, index) => (
                      <motion.div
                        key={product.id}
                        variants={scaleIn}
                        custom={index}
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatedSection>
              </motion.div>
            ) : (
              <motion.div 
                className="text-center py-20"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="text-6xl mb-4">🎆</div>
                <p className="text-2xl text-gray-500">No products found in this category</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Safety Guidelines */}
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
                  Safety First
                </span>
                <motion.div
                  className="w-12 h-0.5 bg-gradient-to-l from-transparent to-[#FFD700]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
              </motion.div>

              <h2 className="font-display text-5xl md:text-6xl font-bold mb-6 text-[#FFD700]">
                Safety Guidelines
              </h2>
              <p className="text-white/80 text-lg md:text-xl max-w-3xl mx-auto">
                Your safety is our priority. Please follow these guidelines
              </p>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection>
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={staggerContainer}
            >
              {[
                'Always read instructions before use',
                'Keep water nearby for emergencies',
                'Maintain safe distance while lighting',
                'Never hold lit fireworks in hand',
                'Store in cool, dry place away from heat',
                'Supervise children at all times',
                'Use fireworks in open spaces only',
                'Never attempt to relight failed fireworks',
                'Dispose of used fireworks properly'
              ].map((guideline, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-start gap-4 text-white bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10 hover:border-[#FFD700]/30 transition-all"
                  variants={scaleIn}
                  whileHover={{ x: 5 }}
                >
                  <CheckCircle2 className="w-6 h-6 text-[#FFD700] flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span className="text-white/90 leading-relaxed">{guideline}</span>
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
                  Need Help Choosing Products?
                </h2>
                <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
                  Our experts are here to help you select the perfect fireworks for your celebration
                </p>
                <div className="flex flex-col sm:flex-row gap-5 justify-center">
                  <motion.a
                    href="https://wa.me/919207576740?text=Hi! I need help selecting fireworks."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-10 py-5 bg-white text-[#C71585] font-bold text-lg rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <MessageCircle className="w-6 h-6 mr-2" />
                    Chat on WhatsApp
                  </motion.a>
                  <motion.a
                    href="tel:09207576740"
                    className="inline-flex items-center justify-center px-10 py-5 bg-transparent text-white font-bold text-lg rounded-xl border-2 border-white hover:bg-white hover:text-[#C71585] transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Phone className="w-6 h-6 mr-2" />
                    Call: 09207576740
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