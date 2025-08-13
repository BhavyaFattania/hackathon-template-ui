import React from 'react';
import { useTypingAnimation } from '@/hooks/useTypingAnimation';

const TypingAnimation = ({ text, className = "", speed }) => {
  const { displayedText, isComplete } = useTypingAnimation(text, speed);

  return (
    <span className={className}>
      {displayedText}
      {!isComplete && <span className="animate-pulse ml-1">|</span>}
    </span>
  );
};

export default TypingAnimation;
