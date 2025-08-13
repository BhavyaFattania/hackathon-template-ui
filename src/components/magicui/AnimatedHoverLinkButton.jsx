// src/components/AnimatedHoverLinkButton.jsx
import React from "react";

export default function AnimatedHoverLinkButton({ href, children }) {
  return (
    <a
      href={href}
      className="relative inline-flex items-center justify-center px-6 py-3 overflow-hidden font-semibold text-white bg-black rounded-lg group"
    >
      {/* Shine effect */}
      <span className="absolute inset-0 w-full h-full transition-transform duration-500 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full" />
      
      {/* Button text */}
      <span className="relative">{children}</span>
    </a>
  );
}
