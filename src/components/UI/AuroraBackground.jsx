"use client";
import React from "react";
import { cn } from "@/lib/utils";

export const AuroraBackground = ({
  className,
  children,
  showRadialGradient = true,
  ...props
}) => {
  return (
    <div
      className={cn(
        "relative flex h-screen w-full items-center justify-center overflow-hidden",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "aurora-bg pointer-events-none absolute inset-0 opacity-50 aurora-blur",
          showRadialGradient && "aurora-mask"
        )}
      />
      {children}
    </div>
  );
};
