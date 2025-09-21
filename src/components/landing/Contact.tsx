"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [hovered, setHovered] = useState(false);

  return (
    <section className="relative w-full py-20 bg-gradient-to-br from-white to-gray-100 overflow-hidden">
      {/* Floating Shapes */}
      <motion.div
        className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full blur-3xl opacity-30"
        animate={{ y: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-r from-blue-400 to-teal-500 rounded-full blur-3xl opacity-30"
        animate={{ y: [0, -40, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Heading */}
        <motion.h2
          className="text-4xl font-extrabold text-gray-900 mb-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Get in Touch
        </motion.h2>
        <motion.p
          className="text-lg text-gray-600 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Have questions or ready to start? Drop us a message and we’ll respond as soon as possible.
        </motion.p>

        {/* Contact Grid */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* Left: Info */}
          <motion.div
            className="bg-white/70 nav-glass rounded-2xl p-8 shadow-xl backdrop-blur-md"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Info</h3>
            <ul className="space-y-4 text-left">
              <li className="flex items-center gap-3">
                <Mail className="text-pink-500 w-6 h-6" />
                <span>hello@creatify.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-purple-500 w-6 h-6" />
                <span>+1 (234) 567-890</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="text-blue-500 w-6 h-6" />
                <span>123 Startup Street, Silicon Valley, CA</span>
              </li>
            </ul>
          </motion.div>

          {/* Right: Form */}
          <motion.form
            className="bg-white/70 nav-glass rounded-2xl p-8 shadow-xl backdrop-blur-md text-left"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:outline-none"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:outline-none"
              />
              <textarea
                rows={4}
                placeholder="Your Message"
                className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <motion.button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
              >
                Send Message
                <motion.span
                  animate={hovered ? { x: [0, 5, 0] } : {}}
                  transition={{ repeat: Infinity, duration: 1.2 }}
                >
                  <Send className="w-5 h-5" />
                </motion.span>
              </motion.button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
