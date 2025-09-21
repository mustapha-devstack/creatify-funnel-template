// components/landing/Testimonials.tsx
"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Alice Smith",
    role: "SaaS Founder",
    quote: "This funnel template saved me weeks of work and looks amazing!",
  },
  {
    name: "John Doe",
    role: "Digital Marketer",
    quote: "Beautifully designed and incredibly easy to customize.",
  },
  {
    name: "Emily Johnson",
    role: "Startup Founder",
    quote: "The animations and gradient theme make it feel premium and modern.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white text-gray-900 px-6 relative overflow-hidden">
      {/* Decorative gradient shapes */}
      <motion.div
        className="absolute w-40 h-40 bg-gradient-to-r from-[#6EE7B7]/30 via-[#3B82F6]/30 to-[#6EE7B7]/30 rounded-full top-0 left-10 opacity-50"
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />
      <motion.div
        className="absolute w-32 h-32 bg-gradient-to-r from-[#FDE68A]/20 via-[#F87171]/20 to-[#FDE68A]/20 rounded-full bottom-10 right-10 opacity-40"
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
      />

      <div className="max-w-5xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
        <p className="text-gray-600 text-lg md:text-xl">
          Real feedback from people who have launched their products with this funnel.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            className="bg-gray-50 rounded-xl shadow-lg p-8 relative flex flex-col items-center text-center hover:shadow-2xl transition"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: i * 0.3, duration: 0.6 }}
          >
            {/* Quote icon */}
            <Quote className="text-gradient-primary mb-4 w-8 h-8" />

            <p className="italic text-gray-700 mb-4">{t.quote}</p>
            <h3 className="font-semibold text-lg">{t.name}</h3>
            <span className="text-gray-500 text-sm">{t.role}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
