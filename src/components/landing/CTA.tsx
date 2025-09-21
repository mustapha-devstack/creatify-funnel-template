// components/landing/CTA.tsx
"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CTA() {
  const router = useRouter();
  return (
    <section id="cta" className="relative py-28 px-6 bg-gradient-to-r from-[#3B82F6] via-[#6366F1] to-[#8B5CF6] text-white overflow-hidden">
      {/* Floating gradient shapes */}
      <motion.div
        className="absolute w-72 h-72 bg-white/10 rounded-full top-10 left-10 blur-3xl"
        animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.8, 0.6] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />
      <motion.div
        className="absolute w-64 h-64 bg-white/10 rounded-full bottom-10 right-10 blur-2xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.7, 0.5] }}
        transition={{ repeat: Infinity, duration: 7 }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          Ready to Launch Your Funnel Today?
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl mb-10 text-white/90"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          viewport={{ once: true }}
        >
          Get this premium Next.js funnel template now and start converting visitors into customers.
        </motion.p>

        <motion.button
          onClick={() => router.push("/product")}
          className="inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold rounded-full bg-white text-[#3B82F6] shadow-lg hover:shadow-2xl hover:scale-105 transition transform relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.08 }}
        >
          Get Started <ArrowRight size={22} />
        </motion.button>
      </div>
    </section>
  );
}
