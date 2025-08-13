import React, { useEffect, useState } from 'react';
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { SparklesCore } from "@/components/UI/sparkles";
import { LampContainer } from "@/components/UI/lamp";

// Enhanced Typing Animation Component
const TypingAnimation = ({
  text,
  duration = 100,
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
      {!isComplete && (
        <span className="animate-pulse ml-1 text-purple-400">|</span>
      )}
    </span>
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
        overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 via-purple-500 to-blue-500 
        text-white font-semibold text-lg shadow-xl 
        hover:shadow-2xl hover:shadow-purple-500/25 
        transform hover:scale-105 active:scale-95 
        transition-all duration-300 ease-out
        ${className}
      `}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-3">
        {children}
      </span>
      {/* Shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-out" />
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 opacity-0 group-hover:opacity-40 blur-xl transition-opacity duration-500" />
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
      className={`
        group relative inline-flex items-center px-8 py-4 
        border-2 border-white/20 text-white rounded-xl 
        hover:border-purple-400/60 hover:bg-white/5 
        transition-all duration-300 ease-out font-semibold text-lg 
        backdrop-blur-sm transform hover:scale-105 active:scale-95 
        overflow-hidden
        ${className}
      `}
      {...props}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <span className="relative z-10 flex items-center gap-3">
        {children}
      </span>
      {/* Border glow effect */}
      <div className="absolute inset-0 rounded-xl border border-purple-400/0 group-hover:border-purple-400/40 transition-all duration-300" />
    </Component>
  );
};

// Feature Card Component
const FeatureCard = ({ icon, text, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        delay: index * 0.15,
        duration: 0.6,
        ease: "easeOut"
      }}
      className="group relative flex flex-col items-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-400/30 transition-all duration-500 hover:bg-white/10 backdrop-blur-sm transform hover:scale-105 hover:-translate-y-2"
    >
      {/* Background glow */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10 text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 filter drop-shadow-lg">
        {icon}
      </div>
      <span className="relative z-10 text-gray-300 group-hover:text-white transition-colors duration-300 font-medium text-center leading-relaxed">
        {text}
      </span>
    </motion.div>
  );
};

// Scroll Indicator Component
const ScrollIndicator = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.5, duration: 0.8 }}
      className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-3"
    >
      <span className="text-gray-400 text-sm font-medium">Scroll to explore</span>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="w-6 h-10 border-2 border-purple-400/40 rounded-full flex justify-center"
      >
        <motion.div
          animate={{ y: [2, 18, 2] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-1 h-3 bg-gradient-to-b from-purple-400 to-blue-400 rounded-full mt-2"
        />
      </motion.div>
    </motion.div>
  );
};

// Main Enhanced Hero Component
const EnhancedHeroWithLamp = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      {/* Background Sparkles - More controlled */}
      <div className="absolute inset-0 w-full h-full opacity-60">
        <SparklesCore
          id="background-sparkles"
          background="transparent"
          minSize={0.8}
          maxSize={2}
          particleDensity={80}
          className="w-full h-full"
          particleColor="#8b5cf6"
          speed={0.8}
        />
      </div>

      {/* Lamp Container with Content */}
      <LampContainer className="min-h-screen bg-transparent">
        <div className="relative z-50 flex flex-col items-center px-6 max-w-6xl mx-auto text-center">
          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-8"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight">
              <div className="mb-4">
                <TypingAnimation
                  text="Build Fast at"
                  duration={120}
                  className="bg-gradient-to-r from-white via-purple-100 to-white bg-clip-text text-transparent"
                />
              </div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5, duration: 0.8, ease: "easeOut" }}
                className="relative inline-block"
              >
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent font-extrabold animate-pulse">
                  Hackathons 🚀
                </span>
                
                {/* Concentrated sparkles around the word */}
                <div className="absolute inset-0 w-full h-full -z-10">
                  <SparklesCore
                    id="heading-sparkles"
                    background="transparent"
                    minSize={1.5}
                    maxSize={4}
                    particleDensity={50}
                    className="w-full h-full"
                    particleColor="#06b6d4"
                    speed={1.5}
                  />
                </div>
              </motion.div>
            </h1>
          </motion.div>

          {/* Enhanced Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
            className="mb-12"
          >
            <p className="max-w-4xl mx-auto text-lg md:text-xl text-gray-300 leading-relaxed">
              A pre-built UI template with all the essential components you need to ship your next hackathon project
              <span className="text-purple-300 font-semibold mx-2 animate-pulse">faster than ever</span>
              Focus on your idea, not the boilerplate.
            </p>
          </motion.div>

          {/* Enhanced CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          >
            <ShimmerButton>
              <span>Get Started</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </ShimmerButton>
            
            <GlowButton href="https://github.com/BhavyaFattania/hackathon-template-ui" target="_blank">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
              </svg>
              <span>View on GitHub</span>
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </GlowButton>
          </motion.div>

          {/* Enhanced Feature Highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.8 }}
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
        </div>

        {/* Scroll Indicator */}
        <ScrollIndicator />
      </LampContainer>

      {/* Smooth Transition Gradient - positioned at bottom of hero */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black via-black/50 to-transparent z-40 pointer-events-none" />
      
      {/* Animated transition border */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full z-50"
      />
    </div>
  );
};

export default EnhancedHeroWithLamp;