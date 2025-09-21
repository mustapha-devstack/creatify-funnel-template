"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Hero() {
  const router = useRouter();
  return (
    <section className="hero-bg relative min-h-screen flex items-center justify-center overflow-hidden px-6">
      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/70 via-white/60 to-white/70" />

      {/* Floating Shapes */}
      <motion.div
        className="absolute w-96 h-96 bg-gradient-to-r from-[#3B82F6]/30 to-[#8B5CF6]/30 rounded-full blur-3xl top-[-100px] left-[-80px]"
        animate={{ y: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 9 }}
      />
      <motion.div
        className="absolute w-72 h-72 bg-gradient-to-r from-[#F87171]/20 to-[#FBBF24]/20 rounded-full blur-3xl bottom-[-100px] right-[-100px]"
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6"
        >
          Unlock Your <span className="text-gradient">Free Guide</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-700 mb-8"
        >
          Learn the proven strategies to skyrocket your growth — packed into a
          simple downloadable PDF.
        </motion.p>
        <motion.button
          onClick={() => router.push("/thank-you")}
          whileHover={{ scale: 1.08 }}
          className="inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-white shadow-lg hover:shadow-2xl transition"
        >
          Download Free Guide <Download size={22} />
        </motion.button>
      </div>
    </section>
  );
}
