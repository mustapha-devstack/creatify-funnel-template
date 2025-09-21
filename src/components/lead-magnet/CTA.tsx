"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CTA() {
  const router = useRouter();
  return (
    <section className="relative py-24 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] overflow-hidden">
      {/* Floating Shape */}
      <motion.div
        className="absolute w-72 h-72 bg-white/10 rounded-full blur-3xl top-[-80px] left-[-60px]"
        animate={{ x: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />

      <div className="relative z-10 text-center max-w-2xl mx-auto text-white">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-extrabold mb-6"
        >
          Ready to Start Growing Faster?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg mb-8"
        >
          Get instant access to your free growth guide today.
        </motion.p>
        <motion.button
          onClick={() => router.push("/thank-you")}
          whileHover={{ scale: 1.1 }}
          className="inline-flex items-center gap-2 px-10 py-4 text-lg font-semibold rounded-full bg-white text-[#3B82F6] shadow-lg hover:shadow-2xl transition"
        >
          Download Now <ArrowRight size={22} />
        </motion.button>
      </div>
    </section>
  );
}
