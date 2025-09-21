"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full nav-glass flex items-center justify-between px-6 py-4 z-50"
    >
      {/* Logo */}
      <Link href="/" className="text-xl font-extrabold text-gradient-primary">
        Creatify 🚀
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8">
        <Link href="/" className="text-gray-800 hover:text-blue-600 font-medium transition">
          Home
        </Link>
        <Link href="/product" className="text-gray-800 hover:text-blue-600 font-medium transition">
          Product
        </Link>
        <Link href="/lead-magnet" className="text-gray-800 hover:text-blue-600 font-medium transition">
          Free Guide
        </Link>
        <Link href="/thank-you" className="text-gray-800 hover:text-blue-600 font-medium transition">
          Thank You
        </Link>

        <motion.a
          href="/product"
          whileHover={{ scale: 1.08 }}
          className="px-6 py-2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-white font-semibold shadow-lg hover:shadow-xl transition"
        >
          Get Started
        </motion.a>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden text-gray-800 focus:outline-none"
      >
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 70 }}
            className="fixed top-0 right-0 h-screen w-3/4 bg-white shadow-2xl flex flex-col items-start gap-6 p-8 z-40"
          >
            <button
              onClick={() => setMenuOpen(false)}
              className="self-end mb-4 text-gray-700"
            >
              <X size={28} />
            </button>

            <Link href="/" className="text-lg font-medium" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            <Link href="/product" className="text-lg font-medium" onClick={() => setMenuOpen(false)}>
              Product
            </Link>
            <Link href="/lead-magnet" className="text-lg font-medium" onClick={() => setMenuOpen(false)}>
              Free Guide
            </Link>
            <Link href="/thank-you" className="text-lg font-medium" onClick={() => setMenuOpen(false)}>
              Thank You
            </Link>

            <motion.a
              href="/product"
              whileHover={{ scale: 1.05 }}
              className="mt-6 w-full text-center px-6 py-3 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-white font-semibold shadow-lg hover:shadow-xl transition"
            >
              Get Started
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
