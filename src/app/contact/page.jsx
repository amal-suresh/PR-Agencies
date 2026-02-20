'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import ContactForm from '@/components/ui/ContactForm'
import { Phone, MessageCircle, MapPin, Clock, Sparkles, ChevronDown, Mail } from 'lucide-react'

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

export default function Contact() {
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
                <Mail className="w-6 h-6 text-[#FFD700]" />
              </motion.div>
              <span className="text-[#FFD700] font-bold text-sm tracking-widest uppercase">
                Contact Us
              </span>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Mail className="w-6 h-6 text-[#FFD700]" />
              </motion.div>
            </motion.div>

            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">
              <motion.span 
                className="bg-gradient-to-r from-[#FFD700] via-[#FF8C00] to-[#FFD700] bg-clip-text text-transparent"
                style={{ backgroundSize: "200%" }}
                animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              >
                Get In Touch
              </motion.span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              We're here to help make your celebrations spectacular
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
          
          <AnimatedSection>
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
              variants={staggerContainer}
            >
              {/* Phone */}
              <motion.div 
                variants={scaleIn}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all border-2 border-gray-100 hover:border-[#C71585]/30">
                  <motion.div 
                    className="w-20 h-20 bg-gradient-to-br from-[#C71585] to-[#DC143C] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Phone className="w-10 h-10 text-[#FFD700]" />
                  </motion.div>
                  <h3 className="font-display text-2xl font-bold mb-3 text-gray-900">Call Us</h3>
                  <p className="text-gray-600 mb-4">Mon-Sat: 9AM - 8PM</p>
                  <motion.a 
                    href="tel:09207576740" 
                    className="text-[#C71585] font-bold text-xl hover:text-[#DC143C] transition-colors inline-block"
                    whileHover={{ scale: 1.05 }}
                  >
                    09207576740
                  </motion.a>
                </div>
              </motion.div>

              {/* WhatsApp */}
              <motion.div 
                variants={scaleIn}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all border-2 border-gray-100 hover:border-green-500/30">
                  <motion.div 
                    className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <MessageCircle className="w-10 h-10 text-white" />
                  </motion.div>
                  <h3 className="font-display text-2xl font-bold mb-3 text-gray-900">WhatsApp</h3>
                  <p className="text-gray-600 mb-4">Quick Response</p>
                  <motion.a 
                    href="https://wa.me/919207576740" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 font-bold text-xl hover:text-green-700 transition-colors inline-block"
                    whileHover={{ scale: 1.05 }}
                  >
                    Chat Now
                  </motion.a>
                </div>
              </motion.div>

              {/* Location */}
              <motion.div 
                variants={scaleIn}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all border-2 border-gray-100 hover:border-[#C71585]/30">
                  <motion.div 
                    className="w-20 h-20 bg-gradient-to-br from-[#C71585] to-[#DC143C] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <MapPin className="w-10 h-10 text-[#FFD700]" />
                  </motion.div>
                  <h3 className="font-display text-2xl font-bold mb-3 text-gray-900">Visit Us</h3>
                  <p className="text-gray-600 leading-relaxed">
                    PR Agencies<br />
                    Pulpally, Wayanad<br />
                    Kerala, India
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </AnimatedSection>

          {/* Contact Form & Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <AnimatedSection>
              <motion.div variants={fadeInUp}>
                <motion.div 
                  className="inline-flex items-center gap-2 mb-6"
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
                    Message Us
                  </span>
                </motion.div>

                <h2 className="font-display text-4xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-[#C71585] to-[#DC143C] bg-clip-text text-transparent">
                    Send Us a Message
                  </span>
                </h2>
                <p className="text-gray-600 text-lg mb-8">
                  Fill out the form and we'll get back to you soon
                </p>
                <ContactForm />
              </motion.div>
            </AnimatedSection>

            {/* Map & Info */}
            <AnimatedSection>
              <motion.div variants={fadeInUp}>
                <motion.div 
                  className="inline-flex items-center gap-2 mb-6"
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
                    Location
                  </span>
                </motion.div>

                <h2 className="font-display text-4xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-[#C71585] to-[#DC143C] bg-clip-text text-transparent">
                    Find Us Here
                  </span>
                </h2>
                <p className="text-gray-600 text-lg mb-8">
                  Visit our store for the best selection
                </p>
                
                {/* Map */}
                <motion.div 
                  className="bg-gray-200 rounded-2xl h-80 mb-8 overflow-hidden shadow-lg border-2 border-gray-200"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62537.89092563654!2d76.0420!3d11.8057!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba6142f39b1b7d7%3A0x5e8c8b5c8b8c8b8c!2sWayanad%2C%20Kerala!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="PR Agencies Location"
                  ></iframe>
                </motion.div>

                {/* Business Hours */}
                <motion.div 
                  className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-100"
                  whileHover={{ boxShadow: "0 20px 60px rgba(199, 21, 133, 0.1)" }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#C71585] to-[#DC143C] rounded-xl flex items-center justify-center">
                      <Clock className="w-6 h-6 text-[#FFD700]" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-gray-900">Business Hours</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-gray-200">
                      <span className="text-gray-600 font-medium">Monday - Saturday</span>
                      <span className="font-bold text-gray-900">9:00 AM - 8:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-gray-200">
                      <span className="text-gray-600 font-medium">Sunday</span>
                      <span className="font-bold text-gray-900">10:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center py-3">
                      <span className="text-gray-600 font-medium">Holidays</span>
                      <span className="font-bold text-green-600 flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></span>
                        Open
                      </span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Quick Action Buttons */}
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
              className="text-center mb-12"
              variants={fadeInUp}
            >
              <h2 className="font-display text-5xl md:text-6xl font-bold mb-6 text-[#FFD700]">
                Need Immediate Assistance?
              </h2>
              <p className="text-white/80 text-lg md:text-xl max-w-3xl mx-auto">
                Our team is ready to help you right away
              </p>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection>
            <motion.div 
              className="flex flex-col sm:flex-row gap-6 justify-center max-w-2xl mx-auto"
              variants={staggerContainer}
            >
              <motion.a
                href="tel:09207576740"
                className="flex-1 inline-flex items-center justify-center px-10 py-5 bg-white text-[#C71585] font-bold text-lg rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
                variants={scaleIn}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone className="w-6 h-6 mr-2" />
                Call: 09207576740
              </motion.a>
              <motion.a
                href="https://wa.me/919207576740"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center px-10 py-5 bg-green-500 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-2xl hover:bg-green-600 transition-all duration-300"
                variants={scaleIn}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle className="w-6 h-6 mr-2" />
                WhatsApp Chat
              </motion.a>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-6 md:px-8 lg:px-12">
          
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
                  FAQ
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
                  Common Questions
                </span>
              </h2>
              <p className="text-gray-600 text-lg md:text-xl">
                Quick answers to help you
              </p>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection>
            <motion.div 
              className="space-y-4"
              variants={staggerContainer}
            >
              {[
                {
                  q: 'What are your business hours?',
                  a: 'We are open Monday to Saturday from 9:00 AM to 8:00 PM, and Sunday from 10:00 AM to 6:00 PM. We remain open on all holidays.'
                },
                {
                  q: 'Are your fireworks safe and certified?',
                  a: 'Yes, all our products are tested and meet safety standards. We only source from reliable manufacturers.'
                },
                {
                  q: 'Do you offer bulk discounts?',
                  a: 'Absolutely! We have special wholesale pricing for bulk orders. Contact us for a customized quote.'
                },
                {
                  q: 'Can I return unused fireworks?',
                  a: 'Yes, unused and unopened products can be returned within 7 days with original receipt.'
                },
                {
                  q: 'How can I place an order?',
                  a: 'You can visit our store, call us at 09207576740, or WhatsApp us. We\'re happy to help you choose the right products.'
                }
              ].map((faq, index) => (
                <motion.details 
                  key={index} 
                  className="bg-white rounded-2xl p-6 shadow-lg cursor-pointer group border-2 border-gray-100 hover:border-[#C71585]/30 transition-all"
                  variants={scaleIn}
                  whileHover={{ scale: 1.02 }}
                >
                  <summary className="font-bold text-lg text-gray-900 list-none flex items-center justify-between">
                    {faq.q}
                    <motion.div
                      animate={{ rotate: 0 }}
                      whileHover={{ rotate: 180 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="w-6 h-6 text-[#C71585] group-open:rotate-180 transition-transform" />
                    </motion.div>
                  </summary>
                  <p className="mt-4 text-gray-600 leading-relaxed">{faq.a}</p>
                </motion.details>
              ))}
            </motion.div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}