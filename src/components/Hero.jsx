import React, { useEffect, useRef, useState } from 'react';

// Magic UI Components Implementation

// Typing Animation Component
const TypingAnimation = ({
  text,
  duration = 200,
  className = "",
}) => {
  const [displayedText, setDisplayedText] = useState("");
  const [i, setI] = useState(0);

  useEffect(() => {
    const typingEffect = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.substring(0, i + 1));
        setI(i + 1);
      } else {
        clearInterval(typingEffect);
      }
    }, duration);

    return () => {
      clearInterval(typingEffect);
    };
  }, [i, text, duration]);

  return (
    <span className={className}>
      {displayedText}
      <span className="animate-pulse">|</span>
    </span>
  );
};

// Video Text Component
const VideoText = ({ 
  children, 
  videoSrc = "https://videos.pexels.com/video-files/5377684/5377684-uhd_2732_1440_25fps.mp4",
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
            : 'linear-gradient(45deg, #8b5cf6, #06b6d4, #10b981)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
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
        <source src={videoSrc} type="video/mp4" />
      </video>
    </div>
  );
};

// Shimmer Button Component
const ShimmerButton = ({ children, className = "", ...props }) => {
  return (
    <button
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
    </button>
  );
};

// Animated Background Component (Performance Optimized)
const AnimatedBackground = () => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Create particles
    const createParticles = () => {
      const particles = [];
      const particleCount = Math.min(50, Math.floor(window.innerWidth / 20)); // Performance optimization
      
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 1,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5,
          opacity: Math.random() * 0.5 + 0.2,
        });
      }
      return particles;
    };

    particlesRef.current = createParticles();

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Create gradient background
      const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height)
      );
      gradient.addColorStop(0, 'rgba(139, 92, 246, 0.1)');
      gradient.addColorStop(0.5, 'rgba(59, 130, 246, 0.05)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0.8)');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Animate particles
      particlesRef.current.forEach((particle) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139, 92, 246, ${particle.opacity})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none"
      style={{ zIndex: -1 }}
    />
  );
};

// Spotlight Effect Component
const Spotlight = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: -2 }}
    >
      <div
        className="absolute w-96 h-96 rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)',
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          transition: 'all 0.3s ease-out',
        }}
      />
    </div>
  );
};

// Main Hero Component
const ImprovedHero = () => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-black">
        <AnimatedBackground />
        <Spotlight />
      </div>

      {/* Content */}
      <section className="relative z-10 w-full py-32 flex items-center justify-center min-h-screen">
        <div className="w-full max-w-7xl text-center px-4">
          {/* Main heading with animations */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
            <span className="block mb-4">
              <TypingAnimation
                text="Build Fast at"
                duration={150}
                className="bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent"
              />
            </span>
            <VideoText className="block">
              <span className="animate-pulse">Hackathons 🚀</span>
            </VideoText>
          </h1>

          {/* Enhanced Subtitle */}
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 mb-12 leading-relaxed opacity-90 animate-fade-in">
            A pre-built UI template with all the essential components you need to ship your next hackathon project 
            <span className="text-purple-300 font-semibold animate-pulse"> faster than ever</span>. 
            Focus on your idea, not the boilerplate.
          </p>

          {/* Enhanced CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <ShimmerButton>
              <span className="relative z-10">Get Started</span>
              <svg className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </ShimmerButton>
            
            <button className="group inline-flex items-center px-8 py-4 border-2 border-white/20 text-white rounded-xl hover:border-white/40 hover:bg-white/5 transition-all duration-300 font-semibold text-lg backdrop-blur-sm transform hover:scale-105 active:scale-95 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <svg className="mr-3 w-5 h-5 relative z-10" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
              </svg>
              <span className="relative z-10">View on GitHub</span>
              <svg className="ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </button>
          </div>

          {/* Enhanced feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: "⚡", text: "Lightning Fast Setup", delay: "0ms" },
              { icon: "🎨", text: "Beautiful Components", delay: "200ms" },
              { icon: "📱", text: "Fully Responsive", delay: "400ms" }
            ].map((feature, index) => (
              <div 
                key={index}
                className="group flex flex-col items-center p-6 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-500 hover:bg-white/10 backdrop-blur-sm transform hover:scale-105 hover:-translate-y-2"
                style={{
                  animationDelay: feature.delay,
                  animation: 'fadeInUp 0.8s ease-out forwards'
                }}
              >
                <span className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300 filter drop-shadow-lg">
                  {feature.icon}
                </span>
                <span className="text-gray-300 group-hover:text-white transition-colors duration-300 font-medium">
                  {feature.text}
                </span>
                {/* Subtle glow effect */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 1s ease-out 0.5s both;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default ImprovedHero;