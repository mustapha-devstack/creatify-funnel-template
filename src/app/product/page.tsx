"use client";


import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function ProductPage() {
  const router = useRouter();
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 bg-gradient-to-r from-[#FDFCFB] via-[#E2EBF0] to-[#FDFCFB] overflow-hidden">
      {/* Floating Gradient Shapes */}
      <motion.div
        className="absolute w-80 h-80 bg-gradient-to-r from-[#3B82F6]/30 to-[#8B5CF6]/30 rounded-full blur-3xl top-10 left-[-100px]"
        animate={{ y: [0, 25, 0] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />
      <motion.div
        className="absolute w-72 h-72 bg-gradient-to-r from-[#F87171]/20 to-[#FBBF24]/20 rounded-full blur-3xl bottom-[-80px] right-[-80px]"
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 7 }}
      />

      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
            Launch Your Product <br />
            <span className="text-gradient-primary">Faster Than Ever</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8">
            A premium Next.js funnel page template designed to help you convert
            visitors into loyal customers. Clean, modern, and easy to customize.
          </p>
          <motion.button
            onClick={() => router.push("/lead-magnet")}
            className="inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-white shadow-lg hover:shadow-2xl hover:scale-105 transition transform"
            whileHover={{ scale: 1.08 }}
          >
            Get Started <ArrowRight size={22} />
          </motion.button>
        </motion.div>

        {/* Product Image Mockup */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="px-4 w-full h-[400px] rounded-2xl shadow-xl overflow-hidden flex items-center justify-center bg-white">
            <Image
              src="/bg/mockup.webp" // ✅ Put your mockup image inside /public/mockup.png
              alt="Product Mockup"
              width={600}
              height={400}
              className="object-contain"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
