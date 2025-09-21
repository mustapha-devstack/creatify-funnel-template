"use client";

import { motion } from "framer-motion";
import { CheckCircle, ArrowRight } from "lucide-react";

export default function ThankYouPage() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-[#FDFCFB] via-[#E2EBF0] to-[#FDFCFB] overflow-hidden px-6 text-center">
      {/* Floating Shapes */}
      <motion.div
        className="absolute w-96 h-96 bg-gradient-to-r from-[#3B82F6]/30 to-[#8B5CF6]/30 rounded-full blur-3xl top-[-120px] left-[-100px]"
        animate={{ y: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 9 }}
      />
      <motion.div
        className="absolute w-80 h-80 bg-gradient-to-r from-[#F87171]/25 to-[#FBBF24]/25 rounded-full blur-3xl bottom-[-120px] right-[-100px]"
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-2xl">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex justify-center mb-6"
        >
          <CheckCircle className="w-20 h-20 text-green-500" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6"
        >
          Thank You! 🎉
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-600 mb-10"
        >
          Your free guide is on its way to your inbox.  
          While you wait, check out our exclusive community for even more value!
        </motion.p>

        <motion.a
          whileHover={{ scale: 1.08 }}
          href="/" // 👈 change this to your upsell or next step
          className="inline-flex items-center gap-2 px-10 py-4 text-lg font-semibold rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-white shadow-lg hover:shadow-2xl transition"
        >
          Join the Community <ArrowRight size={22} />
        </motion.a>
      </div>
    </section>
  );
}
