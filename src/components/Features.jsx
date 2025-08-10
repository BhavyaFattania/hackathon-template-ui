import React from "react";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";

export default function Features() {
  return (
    <section id="features" className="w-full py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">
          Features Ready for Hackathons ⚡
        </h2>
        <BentoGrid>
          <BentoGridItem
            title="Login & Auth"
            description="Pre-built authentication UI with email and social logins."
            header={<div className="h-32 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg" />}
            icon="🔐"
          />
          <BentoGridItem
            title="Responsive Navbar"
            description="A mobile-friendly navigation bar with dropdown support."
            header={<div className="h-32 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-lg" />}
            icon="📱"
          />
          <BentoGridItem
            title="Hero Section"
            description="A ready-made attention grabbing hero section."
            header={<div className="h-32 bg-gradient-to-r from-green-400 to-teal-400 rounded-lg" />}
            icon="🚀"
          />
          <BentoGridItem
            title="Footer"
            description="A clean footer with links and credits."
            header={<div className="h-32 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-lg" />}
            icon="📌"
          />
        </BentoGrid>
      </div>
    </section>
  );
}
