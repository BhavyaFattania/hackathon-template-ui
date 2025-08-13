import React, { useEffect, useState } from 'react';
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { SparklesCore } from "@/components/UI/sparkles";
import { LampContainer } from "@/components/UI/lamp";

// Enhanced Typing Animation Component
const TypingAnimation = ({
  text,
  duration = 150,
  className = "",
}) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let i = 0;
    const typingEffect = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.substring(0, i + 1));
        i++;
      } else {
        setIsComplete(true);
        clearInterval(typingEffect);
      }
    }, duration);

    return () => clearInterval(typingEffect);
  }, [text, duration]);

  return (
    <span className={className}>
      {displayedText}
      {!isComplete && <span className="animate-pulse ml-1">|</span>}
    </span>
  );
};

// Enhanced VideoText Component with corrected path
const VideoText = ({ 
  children, 
  videoSrc = "/assets/ocean-small.webm", // Corrected path
  className = "" 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative inline-block ${className}`}>
      <span 
        className="relative z-10 bg-clip-text text-transparent"
        style={{
          backgroundImage: isLoaded 
            ? `url(${videoSrc})` 
            : 'linear-gradient(45deg, #ffffff, #e5e7eb, #d1d5db)', // Enhanced contrast
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          filter: 'contrast(1.2) brightness(1.1)', // Improved visibility
        }}
      >
        {children}
      </span>
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-0"
        onLoadedData={() => setIsLoaded(true)}
        style={{ zIndex: -1 }}
      >
        <source src={videoSrc} type="video/webm" />
        <source src="/assets/ocean-small.mp4" type="video/mp4" />
      </video>
    </div>
  );
};

// Enhanced Shimmer Button Component
const ShimmerButton = ({ children, className = "", href, target, ...props }) => {
  const Component = href ? 'a' : 'button';
  
  return (
    <Component
      href={href}
      target={target}
      className={`
        group relative inline-flex items-center justify-center px-8 py-4 
        overflow-hidden rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 
        text-white font-semibold text-lg shadow-lg 
        hover:shadow-2xl hover:shadow-purple-500/25 
        transform hover:scale-105 active:scale-95 
        transition-all duration-300
        ${className}
      `}
      {...props}
    >
      <span className="relative z-10 flex items-center">
        {children}
      </span>
      {/* Shimmer effect */}
      <div className="absolute inset-0 -top-1 -bottom-1 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300" />
    </Component>
  );
};

// Enhanced Glow Button Component
const GlowButton = ({ children, className = "", href, target, ...props }) => {
  const Component = href ? 'a' : 'button';
  
  return (
    <Component
      href={href}
      target={target}
      className={`group inline-flex items-center px-8 py-4 border-2 border-white/20 text-white rounded-xl hover:border-white/40 hover:bg-white/5 transition-all duration-300 font-semibold text-lg backdrop-blur-sm transform hover:scale-105 active:scale-95 relative overflow-hidden ${className}`}
      {...props}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <span className="relative z-10 flex items-center">
        {children}
      </span>
    </Component>
  );
};

// Feature Card Component
const FeatureCard = ({ icon, text, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.2,
        duration: 0.8,
        ease: "easeOut"
      }}
      className="group relative flex flex-col items-center p-6 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-500 hover:bg-white/10 backdrop-blur-sm transform hover:scale-105 hover:-translate-y-2"
    >
      <span className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300 filter drop-shadow-lg">
        {icon}
      </span>
      <span className="text-gray-300 group-hover:text-white transition-colors duration-300 font-medium text-center">
        {text}
      </span>
      {/* Subtle glow effect */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
};

// Main Enhanced Hero Component
const EnhancedHeroWithLamp = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      {/* Background Sparkles */}
      <div className="absolute inset-0 w-full h-full">
        <SparklesCore
          id="background-sparkles"
          background="transparent"
          minSize={0.6}
          maxSize={1.8}
          particleDensity={100}
          className="w-full h-full"
          particleColor="#8b5cf6"
          speed={1}
        />
      </div>

      {/* Lamp Container with Content */}
      <LampContainer className="min-h-screen bg-black -mt-16">
        <motion.div
          initial={{ opacity: 0.5, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="relative z-50 flex flex-col items-center px-4 max-w-7xl mx-auto text-center"
        >
          {/* Main Heading */}
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 leading-tight">
              <span className="block mb-4">
                <TypingAnimation
                  text="Build Fast at"
                  duration={150}
                  className="bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent"
                />
              </span>
              
              {/* Sparkles around the main text */}
              <div className="relative inline-block">
                <VideoText className="block relative z-10">
                  <span className="animate-pulse">Hackathons 🚀</span>
                </VideoText>
                
                {/* Heading Sparkles */}
                <div className="absolute inset-0 w-full h-full">
                  <SparklesCore
                    id="heading-sparkles"
                    background="transparent"
                    minSize={1}
                    maxSize={3}
                    particleDensity={80}
                    className="w-full h-full"
                    particleColor="#06b6d4"
                    speed={2}
                  />
                </div>
              </div>
            </h1>
          </div>

          {/* Enhanced Subtitle */}
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 mb-12 leading-relaxed"
          >
            A pre-built UI template with all the essential components you need to ship your next hackathon project 
            <span className="text-purple-300 font-semibold animate-pulse"> faster than ever</span>. 
            Focus on your idea, not the boilerplate.
          </motion.p>

          {/* Enhanced CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          >
            <ShimmerButton>
              <span className="relative z-10">Get Started</span>
              <svg className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </ShimmerButton>
            
            <GlowButton href="https://github.com/BhavyaFattania/hackathon-template-ui" target="_blank">
              <svg className="mr-3 w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
              </svg>
              View on GitHub
              <svg className="ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </GlowButton>
          </motion.div>

          {/* Enhanced Feature Highlights */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          >
            {[
              { icon: "⚡", text: "Lightning Fast Setup" },
              { icon: "🎨", text: "Beautiful Components" },
              { icon: "📱", text: "Fully Responsive" }
            ].map((feature, index) => (
              <FeatureCard 
                key={index}
                icon={feature.icon} 
                text={feature.text} 
                index={index} 
              />
            ))}
          </motion.div>
        </motion.div>
      </LampContainer>

      {/* Performance and Accessibility Styles */}
      <style jsx>{`
        /* Reduce motion for users with motion sensitivity */
        @media (prefers-reduced-motion: reduce) {
          .animate-pulse {
            animation: none;
          }
          
          * {
            transition: none !important;
            animation: none !important;
          }
        }
        
        /* Ensure sufficient contrast */
        .text-contrast-check {
          text-shadow: 0 0 4px rgba(0, 0, 0, 0.5);
        }
        
        /* Performance optimizations */
        * {
          will-change: auto;
        }
        
        .transform {
          transform: translateZ(0);
        }
      `}</style>
    </div>
  );
};

export default EnhancedHeroWithLamp;