// components/landing/Features.tsx
"use client";

import { motion } from "framer-motion";
import { Rocket, Smartphone, Shield, Zap } from "lucide-react";

const features = [
  {
    icon: <Rocket size={48} />,
    title: "Fast Setup",
    desc: "Deploy your funnel in minutes with prebuilt, modular components.",
  },
  {
    icon: <Smartphone size={48} />,
    title: "Responsive Design",
    desc: "Looks perfect on all devices from mobile to desktop.",
  },
  {
    icon: <Shield size={48} />,
    title: "Secure & Reliable",
    desc: "Built with modern best practices for performance and security.",
  },
  {
    icon: <Zap size={48} />,
    title: "High Performance",
    desc: "Optimized for speed to give your users a smooth experience.",
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-gray-50 text-gray-900 px-6">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features</h2>
        <p className="text-lg md:text-xl text-gray-700">
          Everything you need to launch your product funnel quickly and effectively.
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transition"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
          >
            <div className="text-gradient-primary mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-600">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
