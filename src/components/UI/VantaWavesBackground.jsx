import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export const VantaWavesBackground = ({
  className,
  children,
  waveHeight = 20,
  waveSpeed = 1,
  color = 0x1a1a2e,
  shininess = 30,
  zoom = 0.75,
  ...props
}) => {
  const vantaRef = useRef(null);
  const vantaEffect = useRef(null);
  const [isVantaLoaded, setIsVantaLoaded] = useState(false);
  const [showFallback, setShowFallback] = useState(true);

  useEffect(() => {
    let isMounted = true;
    
    const loadScript = (src, id) => {
      return new Promise((resolve, reject) => {
        // Check if script already exists
        if (document.getElementById(id)) {
          resolve();
          return;
        }
        
        const script = document.createElement('script');
        script.id = id;
        script.src = src;
        script.async = false; // Load in order
        
        script.onload = () => resolve();
        script.onerror = () => reject(new Error(`Failed to load ${src}`));
        
        document.head.appendChild(script);
      });
    };

    const initializeVanta = async () => {
      try {
        console.log('🌊 Initializing Vanta Waves...');
        
        // Load Three.js (official CDN from vantajs.com)
        await loadScript('https://cdnjs.cloudflare.com/ajax/libs/three.js/r121/three.min.js', 'threejs-vanta');
        console.log('✅ Three.js loaded');
        
        // Small delay to ensure Three.js is ready
        await new Promise(resolve => setTimeout(resolve, 200));
        
        // Check if Three.js loaded properly
        if (!window.THREE) {
          throw new Error('Three.js not available');
        }
        
        // Load Vanta Waves (official CDN from vantajs.com)
        await loadScript('https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.waves.min.js', 'vanta-waves-effect');
        console.log('✅ Vanta Waves loaded');
        
        // Another small delay
        await new Promise(resolve => setTimeout(resolve, 200));
        
        // Check if Vanta loaded properly
        if (!window.VANTA || !window.VANTA.WAVES) {
          throw new Error('Vanta WAVES not available');
        }
        
        // Initialize Vanta effect only if component is still mounted
        if (isMounted && vantaRef.current) {
          console.log('🎯 Initializing Vanta effect on element:', vantaRef.current);
          
          // Clean up any existing effect
          if (vantaEffect.current) {
            vantaEffect.current.destroy();
            vantaEffect.current = null;
          }

          // Create the Vanta effect with the exact parameters from official docs
          vantaEffect.current = window.VANTA.WAVES({
            el: vantaRef.current,
            THREE: window.THREE, // Pass THREE explicitly
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            scale: 1.00,
            scaleMobile: 1.00,
            color: color,
            shininess: shininess,
            waveHeight: waveHeight,
            waveSpeed: waveSpeed,
            zoom: zoom
          });

          if (vantaEffect.current) {
            console.log('🎉 Vanta effect created successfully!');
            setIsVantaLoaded(true);
            setShowFallback(false);
          }
        }
        
      } catch (error) {
        console.error('❌ Vanta initialization failed:', error);
        setIsVantaLoaded(false);
        setShowFallback(true);
      }
    };

    // Start initialization
    initializeVanta();

    // Cleanup function
    return () => {
      isMounted = false;
      if (vantaEffect.current) {
        try {
          vantaEffect.current.destroy();
          vantaEffect.current = null;
          console.log('🧹 Vanta effect cleaned up');
        } catch (e) {
          console.warn('Cleanup error:', e);
        }
      }
    };
  }, [color, shininess, waveHeight, waveSpeed, zoom]);

  return (
    <div
      ref={vantaRef}
      className={cn(
        "relative min-h-screen w-full overflow-hidden",
        className
      )}
      {...props}
    >
      {/* Content - Always visible */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
      
      {/* Fallback background - shows when Vanta isn't loaded */}
      {showFallback && (
        <div 
          className="absolute inset-0 z-0"
          style={{
            background: `
              radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.4) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(255, 107, 107, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 40% 40%, rgba(44, 182, 125, 0.3) 0%, transparent 50%),
              linear-gradient(135deg, 
                #0f0f23 0%, 
                #1a1a2e 25%,
                #16213e 50%, 
                #0f3460 75%,
                #533483 100%
              )
            `
          }}
        />
      )}

      {/* Animated overlay for fallback */}
      {showFallback && (
        <>
          <div 
            className="absolute inset-0 opacity-30 z-1"
            style={{
              background: `
                radial-gradient(ellipse 1000px 500px at 50% 100%, rgba(120, 119, 198, 0.2) 0%, transparent 70%),
                radial-gradient(ellipse 800px 400px at 0% 50%, rgba(255, 107, 107, 0.15) 0%, transparent 70%)
              `,
              animation: 'waveFloat 8s ease-in-out infinite alternate'
            }}
          />
          
          {/* Moving particles effect */}
          <div className="absolute inset-0 z-2">
            <div className="absolute w-2 h-2 bg-purple-400/30 rounded-full animate-ping" style={{top: '20%', left: '10%', animationDelay: '0s'}} />
            <div className="absolute w-1 h-1 bg-blue-400/40 rounded-full animate-ping" style={{top: '60%', left: '80%', animationDelay: '2s'}} />
            <div className="absolute w-1.5 h-1.5 bg-pink-400/30 rounded-full animate-ping" style={{top: '40%', left: '60%', animationDelay: '4s'}} />
            <div className="absolute w-1 h-1 bg-purple-400/40 rounded-full animate-ping" style={{top: '80%', left: '30%', animationDelay: '6s'}} />
          </div>
        </>
      )}

      {/* Debug info (only in development) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="absolute top-4 left-4 bg-black/50 text-white p-2 rounded text-xs z-50">
          <div>Vanta: {isVantaLoaded ? '✅ Loaded' : '❌ Failed'}</div>
          <div>THREE: {typeof window !== 'undefined' && window.THREE ? '✅' : '❌'}</div>
          <div>VANTA.WAVES: {typeof window !== 'undefined' && window.VANTA?.WAVES ? '✅' : '❌'}</div>
        </div>
      )}

      <style jsx>{`
        @keyframes waveFloat {
          0% {
            transform: translateY(0px) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-30px) scale(1.05);
            opacity: 0.5;
          }
          100% {
            transform: translateY(0px) scale(1);
            opacity: 0.3;
          }
        }
      `}</style>
    </div>
  );
};

// Simple alternative component without Vanta for troubleshooting
export const SimpleWavesBackground = ({ className, children, ...props }) => {
  return (
    <div
      className={cn(
        "relative min-h-screen w-full overflow-hidden",
        className
      )}
      {...props}
    >
      {/* Content */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
      
      {/* Pure CSS animated background */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.4) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 107, 107, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(44, 182, 125, 0.3) 0%, transparent 50%),
            linear-gradient(135deg, 
              #0f0f23 0%, 
              #1a1a2e 25%,
              #16213e 50%, 
              #0f3460 75%,
              #533483 100%
            )
          `
        }}
      />

      <div 
        className="absolute inset-0 opacity-40 z-1"
        style={{
          background: `
            radial-gradient(ellipse 1200px 600px at 50% 100%, rgba(120, 119, 198, 0.3) 0%, transparent 70%),
            radial-gradient(ellipse 1000px 500px at 0% 50%, rgba(255, 107, 107, 0.2) 0%, transparent 70%)
          `,
          animation: 'gentleWave 12s ease-in-out infinite alternate'
        }}
      />
      
      <style jsx>{`
        @keyframes gentleWave {
          0% {
            transform: translateX(0px) translateY(0px) scale(1);
          }
          33% {
            transform: translateX(-20px) translateY(-30px) scale(1.05);
          }
          66% {
            transform: translateX(20px) translateY(-20px) scale(0.98);
          }
          100% {
            transform: translateX(0px) translateY(0px) scale(1);
          }
        }
      `}</style>
    </div>
  );
};

// Export different wave presets
export const WavePresets = {
  ocean: {
    color: 0x1a1a2e,
    waveHeight: 20,
    waveSpeed: 1,
    shininess: 30,
    zoom: 0.75
  },
  purple: {
    color: 0x4a148c,
    waveHeight: 25,
    waveSpeed: 1.2,
    shininess: 40,
    zoom: 0.8
  },
  blue: {
    color: 0x0d47a1,
    waveHeight: 18,
    waveSpeed: 0.8,
    shininess: 25,
    zoom: 0.7
  },
  dark: {
    color: 0x0a0a0a,
    waveHeight: 30,
    waveSpeed: 1.5,
    shininess: 50,
    zoom: 0.9
  }
};