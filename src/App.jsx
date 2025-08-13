import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import Features from "@/components/Features";
import GlobalAnimatedBackground from "@/components/GlobalAnimatedBackground";
import ScrollBasedVelocitySection from "@/components/UI/ScrollBasedVelocity";
import { AnimatedGradientButton } from "@/components/animated-gradient-button";
import EnhancedHeroWithLamp from "@/components/Hero"; // Import the new hero

// Lazy load components for better performance
const LoginPage = lazy(() => import("@/pages/Login"));
const SignupPage = lazy(() => import("@/pages/Signup"));

// Loading Component
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-black">
    <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
  </div>
);

function HomePage() {
  return (
    <MainLayout>
      <div className="space-y-0">
        <EnhancedHeroWithLamp />
        <ScrollBasedVelocitySection />
        <Features />
      </div>
    </MainLayout>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen">
      {/* Global Animated Background - Only for other sections */}
      <GlobalAnimatedBackground />

      {/* Global Styles */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(180deg); }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out 0.5s both;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }
        
        /* Performance optimizations */
        * {
          will-change: auto;
        }
        
        .transform {
          transform: translateZ(0);
        }
        
        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }
        
        /* Reduce motion for users with motion sensitivity */
        @media (prefers-reduced-motion: reduce) {
          .animate-pulse,
          .animate-float,
          .animate-fade-in,
          .animate-fade-in-up {
            animation: none;
          }
          
          .transform {
            transform: none !important;
          }
          
          canvas {
            display: none;
          }
          
          /* Disable framer-motion animations */
          * {
            transition: none !important;
            animation: none !important;
          }
        }
        
        /* Enhanced focus states for accessibility */
        button:focus,
        a:focus {
          outline: 2px solid #8b5cf6;
          outline-offset: 2px;
        }
        
        /* High contrast mode support */
        @media (prefers-contrast: high) {
          .text-gray-300 {
            color: white;
          }
          
          .border-white\/10 {
            border-color: rgba(255, 255, 255, 0.5);
          }
        }
      `}</style>

      {/* App Content */}
      <div className="relative z-10 min-h-screen">
        <Router>
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
            </Routes>
          </Suspense>
        </Router>
      </div>
    </div>
  );
}