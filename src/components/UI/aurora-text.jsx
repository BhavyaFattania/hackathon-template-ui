import React, { memo } from "react"

export const AuroraText = memo(({
  children,
  className = "",
  colors = [
  "#c084fc", // Light purple
  "#a855f7", // Medium-light purple  
  "#8b5cf6", // Medium purple
  "#7c3aed", // Medium-dark purple
  "#6d28d9", // Dark purple
  "#ffffff"  // White accent
],
  speed = 100
}) => {
  const gradientStyle = {
    backgroundImage: `linear-gradient(135deg, ${colors.join(", ")}, ${
      colors[0]
    })`,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    animationDuration: `${speed*1000}s`,
  }

  return (
    <span className={`relative inline-block ${className}`}>
      <span className="sr-only">{children}</span>
      <span
        className="animate-aurora relative bg-size-[200%_auto] bg-clip-text text-transparent"
        style={gradientStyle}
        aria-hidden="true">
        {children}
      </span>
    </span>
  );
})

AuroraText.displayName = "AuroraText"
