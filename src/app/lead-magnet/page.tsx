"use client";

import Benefits from "@/components/lead-magnet/Benefits";
import CTA from "@/components/lead-magnet/CTA";
import Hero from "@/components/lead-magnet/Hero";

export default function Leadmagnet() {
  return (
    <main className="font-sans bg-green-50 text-gray-900">
      <Hero />
      <Benefits />
      <CTA/>
    </main>
  );
}
