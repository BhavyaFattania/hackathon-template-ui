import React from "react";
import { BentoGrid, BentoGridItem } from "@/components/UI/bento-grid";

const Skeleton = () => (
  <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-200 dark:from-neutral-900 dark:to-neutral-800 to-neutral-100"></div>
);

export default function Features() {
  const items = [
    {
      title: "Login & Authentication",
      description: "Pre-built authentication UI with email and social logins ready for your hackathon project.",
      header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-purple-400 to-pink-400"></div>,
      icon: <div className="text-2xl">🔐</div>,
    },
    {
      title: "Responsive Design",
      description: "Mobile-first responsive components that work seamlessly across all devices.",
      header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-blue-400 to-indigo-400"></div>,
      icon: <div className="text-2xl">📱</div>,
    },
    {
      title: "Hero Section",
      description: "Eye-catching hero sections designed to convert visitors into users.",
      header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-green-400 to-teal-400"></div>,
      icon: <div className="text-2xl">🚀</div>,
      className: "md:col-span-2",
    },
    {
      title: "Modern Navigation",
      description: "Sleek navigation menus with hover effects and dropdown support.",
      header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-yellow-400 to-orange-400"></div>,
      icon: <div className="text-2xl">🧭</div>,
    },
    {
      title: "Component Library",
      description: "Reusable components built with Tailwind CSS for rapid development.",
      header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-red-400 to-pink-400"></div>,
      icon: <div className="text-2xl">🧩</div>,
    },
    {
      title: "Dark Mode Support",
      description: "Built-in dark mode toggle with system preference detection.",
      header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-gray-400 to-gray-600"></div>,
      icon: <div className="text-2xl">🌙</div>,
      className: "md:col-span-2",
    },
  ];

  return (
    <section id="features" className="w-full py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 text-black dark:text-white">
          Everything You Need for Your Next Hackathon
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400 text-center mb-10 max-w-2xl mx-auto">
          Pre-built components and layouts to help you focus on building your core features instead of starting from scratch.
        </p>
        <BentoGrid className="max-w-4xl mx-auto">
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