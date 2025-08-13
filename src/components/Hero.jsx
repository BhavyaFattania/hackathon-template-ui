import React from 'react';
import { motion } from 'framer-motion';
import SparklesBackground from '@/components/UI/SparklesBackground';
import { ANIMATION_DELAYS } from '@/constants';
import { TypingAnimation } from './UI';
import { Meteors } from '@/components/magicui/meteors';
import { AnimatedGradientButton } from './animated-gradient-button';
import { AnimatedHoverLinkButton } from './magicui/AnimatedHoverLinkButton';

const Hero = () => {
  return (

    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Sparkles Background */}

      <SparklesBackground />

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: ANIMATION_DELAYS.FADE_IN / 1000 }}
          className="space-y-8"
        >
          {/* Main Heading */}
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >

            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent">
              Hackathon
            </span>
            <br />
            <TypingAnimation text="Template" speed={200} repeat={true} />
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Build amazing projects with our modern, responsive, and feature-rich hackathon template.
            Get started quickly with pre-built components and animations.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <AnimatedHoverLinkButton href="https://github.com">
              Get Started
            </AnimatedHoverLinkButton>

            <AnimatedGradientButton text="Try now" />
          </motion.div>

          {/* Tech Stack */}
          <motion.div
            className="mt-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <p className="text-gray-400 mb-6 text-lg">Built with modern technologies</p>
            <div className="flex flex-wrap justify-center gap-8 opacity-60">
              <div className="flex items-center space-x-2">
                <img src="/src/assets/react-original.svg" alt="React" className="w-8 h-8" />
                <span className="text-white">React</span>
              </div>
              <div className="flex items-center space-x-2">
                <img src="/vite.svg" alt="Vite" className="w-8 h-8" />
                <span className="text-white">Vite</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-white text-lg">⚡</span>
                <span className="text-white">Tailwind</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-white text-lg">🎭</span>
                <span className="text-white">Framer Motion</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-white/60 rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>

  );
};

export default Hero;
