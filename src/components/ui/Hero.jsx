"use client";

import { motion } from "framer-motion";
import { Sparkles, Rocket, Phone, ArrowDown, Star, Zap, Award, ShieldCheck } from "lucide-react";

export default function Hero() {
  // Deterministic sparkle positions to avoid hydration mismatch
  const sparklePositions = [
    { left: '5%', top: '10%', duration: 3.5, delay: 0 },
    { left: '15%', top: '30%', duration: 4, delay: 0.2 },
    { left: '25%', top: '60%', duration: 3.8, delay: 0.4 },
    { left: '35%', top: '20%', duration: 4.2, delay: 0.6 },
    { left: '45%', top: '80%', duration: 3.6, delay: 0.8 },
    { left: '55%', top: '40%', duration: 4.5, delay: 1 },
    { left: '65%', top: '70%', duration: 3.9, delay: 1.2 },
    { left: '75%', top: '15%', duration: 4.1, delay: 1.4 },
    { left: '85%', top: '50%', duration: 3.7, delay: 1.6 },
    { left: '95%', top: '85%', duration: 4.3, delay: 1.8 },
    { left: '10%', top: '45%', duration: 3.5, delay: 2 },
    { left: '20%', top: '75%', duration: 4, delay: 2.2 },
    { left: '30%', top: '25%', duration: 3.8, delay: 2.4 },
    { left: '40%', top: '55%', duration: 4.2, delay: 2.6 },
    { left: '50%', top: '90%', duration: 3.6, delay: 2.8 },
    { left: '60%', top: '35%', duration: 4.5, delay: 0.1 },
    { left: '70%', top: '65%', duration: 3.9, delay: 0.3 },
    { left: '80%', top: '5%', duration: 4.1, delay: 0.5 },
    { left: '90%', top: '95%', duration: 3.7, delay: 0.7 },
    { left: '2%', top: '55%', duration: 4.3, delay: 0.9 },
    { left: '12%', top: '85%', duration: 3.5, delay: 1.1 },
    { left: '22%', top: '15%', duration: 4, delay: 1.3 },
    { left: '32%', top: '45%', duration: 3.8, delay: 1.5 },
    { left: '42%', top: '75%', duration: 4.2, delay: 1.7 },
    { left: '52%', top: '25%', duration: 3.6, delay: 1.9 },
    { left: '62%', top: '55%', duration: 4.5, delay: 2.1 },
    { left: '72%', top: '85%', duration: 3.9, delay: 2.3 },
    { left: '82%', top: '35%', duration: 4.1, delay: 2.5 },
    { left: '92%', top: '65%', duration: 3.7, delay: 2.7 },
    { left: '8%', top: '95%', duration: 4.3, delay: 2.9 },
  ];

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0a0a0a] via-[#1a0515] to-[#0a0a0a]"
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          className="absolute top-10 left-10 w-96 h-96 bg-gradient-to-br from-[#C71585]/40 to-[#DC143C]/30 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-tl from-[#FFD700]/30 to-[#FF8C00]/20 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.3, 1],
            x: [0, -50, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-[#4A0E4E]/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Floating sparkles - using deterministic positions */}
        {sparklePositions.map((pos, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-[#FFD700] rounded-full"
            style={{
              left: pos.left,
              top: pos.top,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: pos.duration,
              repeat: Infinity,
              delay: pos.delay,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-32 pb-20 text-center">
        {/* Badge */}
        <motion.div
          className="inline-flex items-center bg-gradient-to-r from-[#C71585]/20 to-[#DC143C]/20 backdrop-blur-xl border-2 border-[#FFD700]/40 rounded-full px-8 py-3 mb-8 shadow-lg shadow-[#C71585]/20"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          whileHover={{ scale: 1.05, borderColor: "rgba(255, 215, 0, 0.8)" }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="w-5 h-5 text-[#FFD700] mr-3" />
          </motion.div>
          <span className="text-white font-bold tracking-widest text-sm uppercase">
            Direct from Sivakasi - Best Prices in District
          </span>
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="w-5 h-5 text-[#FFD700] ml-3" />
          </motion.div>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold mb-8 leading-tight uppercase"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.span 
            className="block text-white mb-4"
            whileInView={{ 
              textShadow: [
                "0 0 20px rgba(255, 215, 0, 0)",
                "0 0 40px rgba(255, 215, 0, 0.5)",
                "0 0 20px rgba(255, 215, 0, 0)"
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Light Up Your
          </motion.span>
          <motion.span 
            className="block bg-gradient-to-r from-[#FFD700] via-[#FF8C00] to-[#FFD700] bg-clip-text text-transparent"
            style={{ backgroundSize: "200%" }}
            animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          >
            Celebrations
          </motion.span>
        </motion.h1>

        {/* Decorative line */}
        <motion.div 
          className="w-32 h-1 bg-gradient-to-r from-transparent via-[#C71585] to-transparent mx-auto mb-8"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        />

        {/* Tagline */}
        <motion.p
          className="text-lg md:text-xl lg:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed mb-6 font-medium px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Premium fireworks & crackers for all your celebrations - {" "}
          <span className="text-[#FFD700] font-bold">Weddings</span>,{" "}
          <span className="text-[#FFD700] font-bold">Birthday Parties</span>,{" "}
          <span className="text-[#FFD700] font-bold">Inaugurations</span>,{" "}
          <span className="text-[#FFD700] font-bold">Religious Festivals (Perunnal, Utsavam)</span>,{" "}
          <span className="text-[#FFD700] font-bold">Diwali</span>,{" "}
          <span className="text-[#FFD700] font-bold">Vishu</span>,{" "}
          <span className="text-[#FFD700] font-bold">Christmas</span> &{" "}
          <span className="text-[#FFD700] font-bold">New Year</span>.
        </motion.p>

        {/* USP Line */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="flex items-center gap-2 bg-[#FFD700]/10 px-4 py-2 rounded-full border border-[#FFD700]/30">
            <ShieldCheck className="w-5 h-5 text-[#FFD700]" />
            <span className="text-white text-sm font-medium">No Middleman</span>
          </div>
          <div className="flex items-center gap-2 bg-[#FFD700]/10 px-4 py-2 rounded-full border border-[#FFD700]/30">
            <Award className="w-5 h-5 text-[#FFD700]" />
            <span className="text-white text-sm font-medium">Direct from Sivakasi</span>
          </div>
          <div className="flex items-center gap-2 bg-[#FFD700]/10 px-4 py-2 rounded-full border border-[#FFD700]/30">
            <Zap className="w-5 h-5 text-[#FFD700]" />
            <span className="text-white text-sm font-medium">Best Price Guaranteed</span>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {/* Primary Button */}
          <motion.a
            href="/products"
            className="group relative px-8 md:px-10 py-4 md:py-5 rounded-full bg-gradient-to-r from-[#C71585] to-[#DC143C] text-white font-bold text-base md:text-lg flex items-center gap-3 shadow-2xl shadow-[#C71585]/50 border-2 border-[#FFD700]/30 overflow-hidden"
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(255, 215, 0, 0.6)" }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.span 
              className="absolute inset-0 bg-gradient-to-r from-[#DC143C] to-[#C71585]"
              initial={{ x: "-100%" }}
              whileHover={{ x: "0%" }}
              transition={{ duration: 0.3 }}
            />
            <motion.div
              className="relative z-10"
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Rocket className="w-5 h-5 md:w-6 md:h-6" />
            </motion.div>
            <span className="relative z-10">View Products</span>
            <motion.div
              className="relative z-10"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Zap className="w-4 h-4 md:w-5 md:h-5" />
            </motion.div>
          </motion.a>

          {/* Secondary Button */}
          <motion.a
            href="/contact"
            className="group relative px-8 md:px-10 py-4 md:py-5 rounded-full bg-white/10 backdrop-blur-md text-white font-bold text-base md:text-lg flex items-center gap-3 border-2 border-[#C71585]/50 hover:border-[#FFD700] overflow-hidden"
            whileHover={{ 
              scale: 1.05,
              backgroundColor: "rgba(199, 21, 133, 0.3)",
              boxShadow: "0 0 30px rgba(199, 21, 133, 0.5)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
            >
              <Phone className="w-5 h-5 md:w-6 md:h-6" />
            </motion.div>
            <span>Contact Us</span>
          </motion.a>
        </motion.div>

        {/* Statistics */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {[
            { value: "2000+", label: "Happy Customers", icon: Star },
            { value: "100+", label: "Variety Crackers", icon: Sparkles },
            { value: "8+", label: "Years Experience", icon: Award },
            { value: "Best", label: "Price in District", icon: Zap },
          ].map((item, index) => (
            <motion.div 
              key={index} 
              className="relative group"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              {/* Background glow */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-[#C71585]/30 to-[#DC143C]/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100"
                transition={{ duration: 0.3 }}
              />
              
              <div className="relative text-center p-4 md:p-6 rounded-2xl border-2 border-[#C71585]/30 bg-black/40 backdrop-blur-sm group-hover:border-[#FFD700]/50 transition-all duration-300">
                <motion.div
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.2, 1]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2
                  }}
                >
                  <item.icon className="w-8 h-8 md:w-10 md:h-10 text-[#FFD700] mx-auto mb-3" />
                </motion.div>
                <motion.div 
                  className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-[#FFD700] to-[#FF8C00] bg-clip-text text-transparent mb-2"
                  whileHover={{ scale: 1.1 }}
                >
                  {item.value}
                </motion.div>
                <div className="text-white/90 font-medium text-xs md:text-sm">
                  {item.label}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <span className="text-white/60 text-xs md:text-sm uppercase tracking-wider font-semibold">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="p-2 rounded-full border-2 border-[#FFD700]/40"
        >
          <ArrowDown className="w-5 h-5 md:w-6 md:h-6 text-[#FFD700]" />
        </motion.div>
      </motion.div>

      {/* Decorative corner elements */}
      <motion.div
        className="absolute top-28 left-4 md:left-8 w-16 h-16 md:w-20 md:h-20 border-t-4 border-l-4 border-[#FFD700]/30 rounded-tl-3xl"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
      />
      <motion.div
        className="absolute bottom-16 right-4 md:right-8 w-16 h-16 md:w-20 md:h-20 border-b-4 border-r-4 border-[#C71585]/30 rounded-br-3xl"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
      />
    </section>
  );
}