// src/components/UI/ReusableButtons.jsx
import React from 'react';
import { RippleButton } from '@/components/magicui/ripple-button';
import { AnimatedHoverLinkButton } from '@/components/UI';
import { AnimatedGradientButton } from '@/components/UI';

/**
 * Primary Button with Ripple Effect
 * Best for main CTAs like "Get Started", "Sign Up", etc.
 */
export const PrimaryButton = ({ 
  children, 
  href = "#", 
  rippleColor = "#ADD8E6",
  className = "",
  onClick
}) => {
  return (
    <RippleButton rippleColor={rippleColor}>
      <AnimatedHoverLinkButton
        href={href}
        onClick={onClick}
        className={`px-8 py-3 text-lg font-bold transform hover:scale-105 transition-all duration-300 backdrop-blur-md rounded-full hover:text-white ${className}`}
      >
        {children}
      </AnimatedHoverLinkButton>
    </RippleButton>
  );
};

/**
 * Secondary Button with Gradient Animation
 * Best for secondary CTAs like "Learn More", "Try Demo", etc.
 */
export const SecondaryButton = ({ 
  text, 
  className = "",
  onClick
}) => {
  return (
    <AnimatedGradientButton
      text={text}
      onClick={onClick}
      className={`px-8 py-3 text-lg rounded-full ${className}`}
    />
  );
};

/**
 * Button Group Component
 * For displaying primary and secondary buttons together
 */
export const ButtonGroup = ({ 
  primaryButton, 
  secondaryButton,
  className = ""
}) => {
  return (
    <div className={`flex flex-col sm:flex-row justify-center items-center gap-4 ${className}`}>
      {primaryButton && (
        <PrimaryButton
          href={primaryButton.href}
          rippleColor={primaryButton.rippleColor}
          className={primaryButton.className}
          onClick={primaryButton.onClick}
        >
          {primaryButton.text}
        </PrimaryButton>
      )}
      
      {secondaryButton && (
        <SecondaryButton
          text={secondaryButton.text}
          className={secondaryButton.className}
          onClick={secondaryButton.onClick}
        />
      )}
    </div>
  );
};