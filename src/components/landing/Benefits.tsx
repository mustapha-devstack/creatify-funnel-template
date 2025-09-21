// components/landing/Benefits.tsx
"use client";

import { motion } from "framer-motion";
import { Zap, Users, Cpu, Layers } from "lucide-react";

const benefits = [
  {
    icon: <Zap size={48} />,
    title: "Instant Setup",
    desc: "Deploy your funnel in minutes with ready-made, modular components.",
  },
  {
    icon: <Users size={48} />,
    title: "User-Friendly",
    desc: "Intuitive design that converts visitors into customers effortlessly.",
  },
  {
    icon: <Cpu size={48} />,
    title: "High Performance",
    desc: "Optimized for speed, SEO, and smooth user experience.",
  },
  {
    icon: <Layers size={48} />,
    title: "Fully Customizable",
    desc: "Swap sections, change gradients, and customize content easily.",
  },
];

export default function Benefits() {
  return (
    <section className="py-20 bg-gray-50 text-gray-900 px-6 relative overflow-hidden">
      {/* Decorative floating shapes */}
      <motion.div
        className="absolute w-56 h-56 bg-gradient-to-r from-[#A78BFA]/30 via-[#F472B6]/30 rounded-full top-0 left-10 opacity-40"
        animate={{ y: [0, 25, 0], x: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />
      <motion.div
        className="absolute w-48 h-48 bg-gradient-to-r from-[#FDE68A]/20 via-[#F87171]/20 rounded-full bottom-0 right-10 opacity-40"
        animate={{ y: [0, -20, 0], x: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 7 }}
      />

      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose This Funnel</h2>
        <p className="text-lg md:text-xl text-gray-700">
          Powerful features and benefits that make your funnel premium and high-converting.
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {benefits.map((b, i) => (
          <motion.div
            key={i}
            className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center hover:shadow-2xl hover:scale-105 transition-transform"
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: i * 0.3, duration: 0.6, type: "spring" }}
          >
            <div className="text-gradient-primary mb-4">{b.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{b.title}</h3>
            <p className="text-gray-600">{b.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
