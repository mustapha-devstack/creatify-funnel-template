"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const benefits = [
  "Step-by-step actionable insights",
  "Proven strategies used by top experts",
  "Quick wins you can apply immediately",
];

export default function Benefits() {
  return (
    <section className="relative py-20 bg-white overflow-hidden">
      {/* Floating Shape */}
      <motion.div
        className="absolute w-64 h-64 bg-gradient-to-r from-[#8B5CF6]/20 to-[#3B82F6]/20 rounded-full blur-3xl top-[-60px] right-[-80px]"
        animate={{ y: [0, 25, 0] }}
        transition={{ repeat: Infinity, duration: 7 }}
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-gray-900 mb-12"
        >
          Why You’ll Love This Guide
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-gray-50 rounded-2xl p-6 shadow hover:shadow-lg transition"
            >
              <CheckCircle className="text-[#3B82F6] w-8 h-8 mx-auto mb-4" />
              <p className="text-lg text-gray-700">{benefit}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
