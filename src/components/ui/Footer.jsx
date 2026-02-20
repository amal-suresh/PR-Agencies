"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Phone,
  MessageCircle,
  MapPin,
  Sparkles,
  ChevronRight,
  ArrowUp,
} from "lucide-react";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "About Us", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact Us", href: "/contact" },
  ];

  const categories = [
    "Sparklers",
    "Sound Crackers",
    "Sky Shots",
    "Flower Pots",
    "Gift Boxes",
  ];

  // Deterministic sparkle positions to avoid hydration mismatch
  const sparklePositions = [
    { left: "5%", top: "10%", delay: 0 },
    { left: "15%", top: "30%", delay: 0.3 },
    { left: "25%", top: "60%", delay: 0.6 },
    { left: "35%", top: "20%", delay: 0.9 },
    { left: "45%", top: "80%", delay: 1.2 },
    { left: "55%", top: "40%", delay: 1.5 },
    { left: "65%", top: "70%", delay: 1.8 },
    { left: "75%", top: "15%", delay: 2.1 },
    { left: "85%", top: "50%", delay: 2.4 },
    { left: "95%", top: "85%", delay: 2.7 },
    { left: "10%", top: "45%", delay: 0.15 },
    { left: "20%", top: "75%", delay: 0.45 },
    { left: "30%", top: "25%", delay: 0.75 },
    { left: "40%", top: "55%", delay: 1.05 },
    { left: "50%", top: "90%", delay: 1.35 },
    { left: "60%", top: "35%", delay: 1.65 },
    { left: "70%", top: "65%", delay: 1.95 },
    { left: "80%", top: "5%", delay: 2.25 },
    { left: "90%", top: "95%", delay: 2.55 },
    { left: "2%", top: "55%", delay: 2.85 },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-[#0a0a0a] via-[#1a0515] to-[#0a0a0a] text-white overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-[#C71585]/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-96 h-96 bg-[#FFD700]/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        {/* Sparkles - using deterministic positions */}
        {sparklePositions.map((pos, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#FFD700] rounded-full"
            style={{
              left: pos.left,
              top: pos.top,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: pos.delay,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <motion.div
                className="w-12 h-12  flex items-center justify-center shadow-lg"
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
              >
                <Image
                  className="rounded-sm object-cover"
                  src="/logo-without-text.png"
                  alt="pr-agencies-logo"
                  width={44}
                  height={44}
                />
                {/* <Sparkles className="w-6 h-6 text-[#FFD700]" /> */}
              </motion.div>
              <div className="font-display text-2xl bg-gradient-to-r from-[#FFD700] to-[#FF8C00] bg-clip-text text-transparent">
                PR AGENCIES
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Wayanad's premier destination for premium quality fireworks &
              crackers. Celebrating life's special moments with safety and joy.
            </p>
            <div className="flex gap-3">
              {[0, 0.1, 0.2].map((delay, index) => (
                <motion.div
                  key={index}
                  animate={{
                    y: [0, -5, 0],
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: delay,
                  }}
                >
                  <Sparkles className="w-5 h-5 text-[#FFD700]" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="font-display text-xl mb-6 text-[#FFD700] flex items-center gap-2">
              <ChevronRight className="w-5 h-5" />
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-[#FFD700] transition-colors flex items-center gap-2 group"
                  >
                    <motion.span
                      className="w-1.5 h-1.5 bg-[#C71585] rounded-full opacity-0 group-hover:opacity-100"
                      whileHover={{ scale: 1.5 }}
                    />
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-display text-xl mb-6 text-[#FFD700] flex items-center gap-2">
              <ChevronRight className="w-5 h-5" />
              Categories
            </h3>
            <ul className="space-y-3">
              {categories.map((category, index) => (
                <motion.li
                  key={category}
                  className="text-gray-400 flex items-center gap-2"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
                >
                  <span className="w-1 h-1 bg-[#FFD700] rounded-full" />
                  {category}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="font-display text-xl mb-6 text-[#FFD700] flex items-center gap-2">
              <ChevronRight className="w-5 h-5" />
              Contact Us
            </h3>
            <div className="space-y-4">
              <motion.a
                href="tel:09207576740"
                className="flex items-center gap-3 text-gray-400 hover:text-[#FFD700] transition-colors group"
                whileHover={{ x: 5 }}
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C71585]/20 to-[#DC143C]/20 flex items-center justify-center group-hover:from-[#C71585]/30 group-hover:to-[#DC143C]/30 transition-all">
                  <Phone className="w-5 h-5 text-[#FFD700]" />
                </div>
                <span>09207576740</span>
              </motion.a>

              <motion.a
                href="https://wa.me/919207576740"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-[#FFD700] transition-colors group"
                whileHover={{ x: 5 }}
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C71585]/20 to-[#DC143C]/20 flex items-center justify-center group-hover:from-[#C71585]/30 group-hover:to-[#DC143C]/30 transition-all">
                  <MessageCircle className="w-5 h-5 text-[#FFD700]" />
                </div>
                <span>WhatsApp</span>
              </motion.a>

              <div className="flex items-start gap-3 text-gray-400 mt-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C71585]/20 to-[#DC143C]/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#FFD700]" />
                </div>
                <div className="text-sm">
                  <p>Pulpally, Wayanad</p>
                  <p>Kerala, India</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Decorative divider */}
        <motion.div
          className="h-px bg-gradient-to-r from-transparent via-[#C71585]/50 to-transparent mb-8"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        />

        {/* Bottom Bar */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-center md:text-left">
            © {currentYear} <span className="text-[#FFD700]">PR Agencies</span>{" "}
            Fireworks & Crackers. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="hover:text-[#FFD700] transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-gray-700">•</span>
            <Link
              href="/terms"
              className="hover:text-[#FFD700] transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </motion.div>

        {/* Back to top button */}
        <motion.button
          className="absolute bottom-8 right-8 w-12 h-12 rounded-full bg-gradient-to-br from-[#C71585] to-[#DC143C] flex items-center justify-center shadow-lg"
          whileHover={{ scale: 1.1, rotate: 360 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <ArrowUp className="w-6 h-6 text-[#FFD700]" />
        </motion.button>
      </div>
    </footer>
  );
}
