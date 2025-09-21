// components/landing/Footer.tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Twitter, Facebook, Linkedin, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 py-16 px-6 border-t border-gray-200 relative overflow-hidden">
      {/* Decorative gradient blob */}
      <motion.div
        className="absolute w-72 h-72 bg-gradient-to-r from-[#3B82F6]/20 to-[#8B5CF6]/20 rounded-full blur-3xl -top-20 -left-20"
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />

      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-4 gap-12">
        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-gradient-primary">Creatify</h3>
          <p className="mt-4 text-gray-600 text-sm">
            Premium Next.js funnel template to skyrocket your conversions.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-gray-900 transition">Home</Link></li>
            <li><Link href="/product" className="hover:text-gray-900 transition">Product</Link></li>
            <li><Link href="/lead-magnet" className="hover:text-gray-900 transition">Lead-Magnet</Link></li>
            <li><Link href="/thank-you" className="hover:text-gray-900 transition">Thank You</Link></li>
          </ul>
        </motion.div>

        {/* Resources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <h4 className="font-semibold mb-4">Resources</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:text-gray-900 transition">Docs</Link></li>
            <li><Link href="#" className="hover:text-gray-900 transition">Blog</Link></li>
            <li><Link href="#" className="hover:text-gray-900 transition">Support</Link></li>
            <li><Link href="#" className="hover:text-gray-900 transition">Community</Link></li>
          </ul>
        </motion.div>

        {/* Socials */}
        <motion.div
          className="flex flex-col"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <h4 className="font-semibold mb-4">Follow Us</h4>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-[#1DA1F2] transition"><Twitter size={22} /></Link>
            <Link href="#" className="hover:text-[#1877F2] transition"><Facebook size={22} /></Link>
            <Link href="#" className="hover:text-[#0A66C2] transition"><Linkedin size={22} /></Link>
            <Link href="#" className="hover:text-gray-900 transition"><Github size={22} /></Link>
          </div>
        </motion.div>
      </div>

      {/* Copyright */}
      <div className="relative z-10 mt-12 border-t border-gray-300 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Creatify. All rights reserved.
      </div>
    </footer>
  );
}
