import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import Features from "@/components/Features";
import GlobalAnimatedBackground from "@/components/GlobalAnimatedBackground";
import ScrollBasedVelocitySection from "@/components/UI/ScrollBasedVelocity";
import { AnimatedGradientButton } from "@/components/animated-gradient-button";
import EnhancedHeroWithLamp from "@/components/Hero"; // Import the enhanced hero
import SmoothTransition from "@/components/SmoothTransition"; // Import smooth transition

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
    <div className="relative">
      {/* Hero Section - No MainLayout wrapper needed as it's full-screen */}
      <EnhancedHeroWithLamp />
      
      {/* Smooth Transition */}
      <SmoothTransition />
      
      {/* Main Content with Layout */}
      <MainLayout>
        <div className="space-y-0">
          <ScrollBasedVelocitySection />
          <Features />
        </div>
      </MainLayout>
    </div>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen">
      {/* Global Animated Background - Only for non-hero sections */}
      <div className="fixed inset-0 z-[-1]">
        <GlobalAnimatedBackground />
      </div>

      {/* Global Styles */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg); 
          }
          50% { 
            transform: translateY(-10px) rotate(180deg); 
          }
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

        @keyframes gradient-shift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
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

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient-shift 4s ease infinite;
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
          .animate-fade-in-up,
          .animate-gradient {
            animation: none !important;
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
        button:focus-visible,
        a:focus-visible {
          outline: 2px solid #8b5cf6;
          outline-offset: 2px;
          border-radius: 8px;
        }
        
        /* High contrast mode support */
        @media (prefers-contrast: high) {
          .text-gray-300 {
            color: white;
          }
          
          .border-white\/10 {
            border-color: rgba(255, 255, 255, 0.5);
          }

          .bg-white\/5 {
            background-color: rgba(255, 255, 255, 0.2);
          }
        }

        /* Improved scrollbar styling */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.1);
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(45deg, #8b5cf6, #3b82f6);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(45deg, #7c3aed, #2563eb);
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