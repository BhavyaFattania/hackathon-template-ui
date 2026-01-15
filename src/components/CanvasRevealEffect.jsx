"use client";
import { cn } from "@/lib/utils";
import { Canvas } from "@react-three/fiber";
import React from "react";
import { DotMatrix } from "./DotMatrix";
import { CANVAS_THEMES } from "./canvasThemes";

export const CanvasRevealEffect = ({
  themeIndex = 0,
  containerClassName,
}) => {
  const colors = CANVAS_THEMES[themeIndex % CANVAS_THEMES.length];

  return (
    <div className={cn("absolute inset-0", containerClassName)}>
      <DotMatrix
        colors={colors}
        dotSize={3}
        animationSpeed={0.45}
        center={["x", "y"]}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
    </div>
  );
};
