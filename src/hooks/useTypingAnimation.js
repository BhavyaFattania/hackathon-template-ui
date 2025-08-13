import { useState, useEffect } from 'react';
import { ANIMATION_DELAYS } from '@/constants';

export const useTypingAnimation = (text, speed = ANIMATION_DELAYS.TYPING) => {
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
    }, speed);

    return () => clearInterval(typingEffect);
  }, [text, speed]);

  return { displayedText, isComplete };
};
