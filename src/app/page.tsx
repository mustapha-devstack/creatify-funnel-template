"use client";
import Hero from "@/components/landing/Hero";
import Benefits from "@/components/landing/Benefits";
import CTA from "@/components/landing/CTA";
import Testimonials from "@/components/landing/Testimonials";
import Features from "@/components/landing/Features";
import Navbar from "@/components/Navbar";
import Contact from "@/components/landing/Contact";


export default function Home() {
  return (
    <main className="font-sans bg-green-50 text-gray-900">
      <Navbar />
      <Hero />
      <Features />
      <Testimonials/>
      <Benefits />
      <CTA />
      <Contact />
    </main>
  );
}
