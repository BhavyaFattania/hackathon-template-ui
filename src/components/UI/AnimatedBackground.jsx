import React from "react";
import { cn } from "@/lib/utils";

export const AnimatedBackground = ({
  className,
  children,
  ...props
}) => {
  return (
    <div
      className={cn(
        "relative min-h-screen w-full bg-black overflow-hidden",
        className
      )}
      {...props}
    >
      {/* Animated Grid Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900" />
        
        {/* Moving Grid Lines */}
        <div className="absolute inset-0 opacity-20">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px',
              animation: 'gridMove 20s linear infinite'
            }}
          />
        </div>

        {/* Floating Orbs */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Purple Orb */}
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-float-slow" />
          
          {/* Blue Orb */}
          <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl animate-float-reverse" />
          
          {/* Pink Orb */}
          <div className="absolute top-1/2 left-3/4 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-float-diagonal" />
          
          {/* Small accent orbs */}
          <div className="absolute top-1/6 right-1/3 w-32 h-32 bg-cyan-400/20 rounded-full blur-2xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 left-1/6 w-40 h-40 bg-indigo-400/15 rounded-full blur-2xl animate-pulse-slower" />
        </div>

        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>

      <style jsx>{`
        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }

        @keyframes float-slow {
          0%, 100% { 
            transform: translateY(0px) translateX(0px) scale(1);
            opacity: 0.3;
          }
          50% { 
            transform: translateY(-30px) translateX(20px) scale(1.1);
            opacity: 0.5;
          }
        }

        @keyframes float-reverse {
          0%, 100% { 
            transform: translateY(0px) translateX(0px) scale(1);
            opacity: 0.2;
          }
          50% { 
            transform: translateY(40px) translateX(-30px) scale(0.9);
            opacity: 0.4;
          }
        }

        @keyframes float-diagonal {
          0%, 100% { 
            transform: translateY(0px) translateX(0px) rotate(0deg);
            opacity: 0.15;
          }
          25% { 
            transform: translateY(-20px) translateX(20px) rotate(90deg);
            opacity: 0.25;
          }
          50% { 
            transform: translateY(-40px) translateX(0px) rotate(180deg);
            opacity: 0.3;
          }
          75% { 
            transform: translateY(-20px) translateX(-20px) rotate(270deg);
            opacity: 0.25;
          }
        }

        @keyframes pulse-slow {
          0%, 100% { 
            opacity: 0.1;
            transform: scale(1);
          }
          50% { 
            opacity: 0.3;
            transform: scale(1.2);
          }
        }

        @keyframes pulse-slower {
          0%, 100% { 
            opacity: 0.05;
            transform: scale(0.8);
          }
          50% { 
            opacity: 0.2;
            transform: scale(1.1);
          }
        }

        .animate-float-slow {
          animation: float-slow 12s ease-in-out infinite;
        }

        .animate-float-reverse {
          animation: float-reverse 15s ease-in-out infinite;
        }

        .animate-float-diagonal {
          animation: float-diagonal 18s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }

        .animate-pulse-slower {
          animation: pulse-slower 10s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};