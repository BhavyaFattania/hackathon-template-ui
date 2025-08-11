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
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Check if scripts are already loaded
    const isThreeLoaded = () => window.THREE;
    const isVantaLoaded = () => window.VANTA;

    const loadScript = (src) => {
      return new Promise((resolve, reject) => {
        const existingScript = document.querySelector(`script[src="${src}"]`);
        if (existingScript) {
          resolve();
          return;
        }
        
        const script = document.createElement('script');
        script.src = src;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    };

    const initVanta = async () => {
      try {
        // Load Three.js first if not already loaded
        if (!isThreeLoaded()) {
          await loadScript('https://cdnjs.cloudflare.com/ajax/libs/three.js/r121/three.min.js');
        }
        
        // Load Vanta Waves if not already loaded
        if (!isVantaLoaded()) {
          await loadScript('https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.waves.min.js');
        }
        
        // Small delay to ensure scripts are fully loaded
        setTimeout(() => {
          if (window.VANTA && window.VANTA.WAVES && vantaRef.current) {
            // Destroy existing effect if it exists
            if (vantaEffect.current) {
              vantaEffect.current.destroy();
            }

            // Initialize Vanta effect with custom settings
            vantaEffect.current = window.VANTA.WAVES({
              el: vantaRef.current,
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
              zoom: zoom,
              // Additional customizations for better appearance
              material: {
                options: {
                  wireframe: false,
                  side: window.THREE ? window.THREE.DoubleSide : 2
                }
              }
            });

            setIsLoaded(true);
          }
        }, 100);
        
      } catch (error) {
        console.error('Error loading Vanta.js:', error);
        setIsLoaded(true); // Still set to loaded to show fallback
      }
    };

    initVanta();

    // Cleanup function
    return () => {
      if (vantaEffect.current) {
        try {
          vantaEffect.current.destroy();
          vantaEffect.current = null;
        } catch (e) {
          console.warn('Error destroying Vanta effect:', e);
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
      {/* Loading overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 z-20">
          <div className="text-white text-lg">Loading amazing background...</div>
        </div>
      )}

      {/* Content overlay */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
      
      {/* Enhanced fallback gradient background */}
      <div 
        className={cn(
          "absolute inset-0 transition-opacity duration-1000",
          isLoaded ? "opacity-0" : "opacity-100"
        )}
        style={{
          background: `
            radial-gradient(ellipse at top, #1e1b4b 0%, transparent 50%),
            radial-gradient(ellipse at bottom, #312e81 0%, transparent 50%),
            linear-gradient(135deg, 
              #0f0f23 0%, 
              #1a1a2e 25%,
              #16213e 50%, 
              #0f3460 75%,
              #533483 100%
            )
          `,
          zIndex: 1
        }}
      />

      {/* Additional visual enhancements */}
      <div className="absolute inset-0 pointer-events-none z-5">
        {/* Subtle gradient overlay for better text readability */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `
              radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(255, 107, 107, 0.2) 0%, transparent 50%),
              radial-gradient(circle at 40% 40%, rgba(44, 182, 125, 0.2) 0%, transparent 50%)
            `
          }}
        />
      </div>
    </div>
  );
};

// Export different wave presets for easy customization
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