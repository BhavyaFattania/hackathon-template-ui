import React from "react";
import { Vortex } from "./UI/vortex";
import { ButtonGroup } from "./UI/ReusableButtons";
import { EncryptedText } from "./UI/encrypted-text";
export function VortexDemo() {
  return (
    <div className="w-full mx-auto rounded-md h-[70vh] overflow-hidden ">
      <Vortex
        backgroundColor="transparent"
        rangeY={800}
        particleCount={300}
        baseHue={270} 
        rangeHue={10} 
        className="flex items-center flex-col justify-center px-4 md:px-10 py-0 w-full h-full"
      >
        <h1 className="text-white text-2xl md:text-6xl font-bold text-center">
          <span className="text-4xl md:text-[4rem] font-bold mt-1 leading-none bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent">
            <EncryptedText text="Join the revolution"
            
            
            revealDelayMs={70}
            />
          </span>
        </h1>
        <p className="text-white text-sm md:text-2xl max-w-xl mt-6 text-center">
          Join thousands of users who are already experiencing the future of productivity.
        </p>
        
        
        <div className="mt-6">
          <ButtonGroup
            primaryButton={{
              text: "Get Started Free",
              href: "/signup"
            }}
            secondaryButton={{
              text: "Try now"
            }}
          />
        </div>
      </Vortex>
    </div>
  );
}
