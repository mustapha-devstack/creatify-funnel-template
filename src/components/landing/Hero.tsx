// components/landing/Hero.tsx
"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      className="relative w-full min-h-screen flex items-center justify-center text-center px-6"
      style={{
        backgroundImage: "url('/bg/hero-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#6EE7B7]/80 via-[#3B82F6]/50 to-[#6EE7B7]/80 z-0"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl flex flex-col items-center">
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Launch Your Product Faster
        </motion.h1>

        <motion.p
          className="text-lg md:text-2xl text-white mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          A modern, plug-and-play Next.js funnel with a vibrant gradient theme.
        </motion.p>

        {/* CTA Button */}
        <motion.a
          href="/product"
          className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-white font-semibold px-8 py-4 rounded-md shadow-lg hover:shadow-xl hover:scale-105 transition-transform z-20"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1, duration: 0.6, type: "spring" }}
        >
          Get Started
        </motion.a>
      </div>

      {/* floating shapes */}
      <motion.div
        className="absolute w-40 h-40 bg-blue-400 rounded-full top-10 left-10 opacity-30 z-5"
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />
      <motion.div
        className="absolute w-32 h-32 bg-pink-400 rounded-full bottom-20 right-10 opacity-20 z-5"
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
      />
    </section>
  );
}
