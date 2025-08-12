import React from "react";
import { BentoGrid, BentoGridItem } from "@/components/UI/bento-grid";
import { AnimatedGradientText } from "@/components/magicui/animated-gradient-text.jsx"
export default function Features() {
  const items = [
    {
      title: "Login & Authentication",
      description: "Pre-built authentication UI with email and social logins ready for your hackathon project. Secure, fast, and user-friendly.",
      header: (
        <div className="flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br from-purple-400 via-purple-500 to-pink-500 p-4">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-full bg-white/20 backdrop-blur-sm"></div>
            <div className="space-y-1">
              <div className="h-2 w-16 rounded bg-white/30"></div>
              <div className="h-2 w-12 rounded bg-white/20"></div>
            </div>
          </div>
        </div>
      ),
      icon: <div className="text-2xl">🔐</div>,
    },
    {
      title: "Responsive Design",
      description: "Mobile-first responsive components that work seamlessly across all devices. Beautiful on desktop, perfect on mobile.",
      header: (
        <div className="flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br from-blue-400 via-blue-500 to-indigo-500 p-4">
          <div className="flex space-x-2">
            <div className="h-12 w-6 rounded bg-white/30"></div>
            <div className="h-12 w-8 rounded bg-white/20"></div>
            <div className="h-12 w-12 rounded bg-white/25"></div>
          </div>
        </div>
      ),
      icon: <div className="text-2xl">📱</div>,
    },
    {
      title: "Hero Sections",
      description: "Eye-catching hero sections designed to convert visitors into users. Multiple layouts and styles to choose from for maximum impact.",
      header: (
        <div className="flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br from-green-400 via-emerald-500 to-teal-500 p-4">
          <div className="w-full space-y-2">
            <div className="h-3 w-3/4 rounded bg-white/40"></div>
            <div className="h-2 w-1/2 rounded bg-white/30"></div>
            <div className="mt-3 flex space-x-2">
              <div className="h-6 w-16 rounded-full bg-white/40"></div>
              <div className="h-6 w-16 rounded-full bg-white/20"></div>
            </div>
          </div>
        </div>
      ),
      icon: <div className="text-2xl">🚀</div>,
      className: "md:col-span-2",
    },
    {
      title: "Modern Navigation",
      description: "Sleek navigation menus with hover effects, dropdown support, and smooth transitions. Fully accessible and keyboard friendly.",
      header: (
        <div className="flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br from-yellow-400 via-orange-400 to-red-400 p-4">
          <div className="flex w-full items-center justify-between">
            <div className="h-4 w-16 rounded bg-white/40"></div>
            <div className="flex space-x-3">
              <div className="h-2 w-12 rounded bg-white/30"></div>
              <div className="h-2 w-10 rounded bg-white/30"></div>
              <div className="h-2 w-8 rounded bg-white/30"></div>
            </div>
          </div>
        </div>
      ),
      icon: <div className="text-2xl">🧭</div>,
    },
    {
      title: "Component Library",
      description: "Reusable components built with Tailwind CSS for rapid development. Copy, paste, and customize to fit your needs.",
      header: (
        <div className="flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br from-pink-400 via-rose-500 to-red-500 p-4">
          <div className="grid grid-cols-2 gap-2">
            <div className="h-4 w-4 rounded bg-white/40"></div>
            <div className="h-4 w-4 rounded bg-white/30"></div>
            <div className="h-4 w-4 rounded bg-white/30"></div>
            <div className="h-4 w-4 rounded bg-white/40"></div>
          </div>
        </div>
      ),
      icon: <div className="text-2xl">🧩</div>,
    },
    {
      title: "Dark Mode Support",
      description: "Built-in dark mode toggle with system preference detection. Smooth transitions and consistent theming throughout the application.",
      header: (
        <div className="flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br from-gray-600 via-gray-700 to-gray-800 p-4">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 rounded-full bg-yellow-400/80"></div>
            <div className="h-8 w-8 rounded-full bg-gray-400/80"></div>
          </div>
        </div>
      ),
      icon: <div className="text-2xl">🌙</div>,
      className: "md:col-span-2",
    },
  ];

  return (
    <section id="features" className="relative w-full py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
    <div className="text-center mb-16">
          
  <h2 className="text-5xl md:text-6xl font-bold mb-8 pb-2 bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
    Everything You Need for Your Next Hackathon
  </h2>
  
  <p className="text-neutral-600 dark:text-neutral-400 text-xl leading-relaxed max-w-3xl mx-auto">
    Pre-built components and layouts to help you focus on building your core features instead of starting from scratch. Ship faster, iterate quicker.
  </p>
</div>

        {/* Bento Grid */}
        <BentoGrid className="max-w-6xl mx-auto">
          {items.map((item, i) => (
            <BentoGridItem
              key={i}
              title={item.title}
              description={item.description}
              header={item.header}
              icon={item.icon}
              className={item.className}
            />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}