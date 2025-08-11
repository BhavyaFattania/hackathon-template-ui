import React from "react";

function cn(...inputs) {
  return inputs.filter(Boolean).join(' ');
}

export const BentoGrid = ({
  className,
  children,
}) => {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-7xl grid-cols-1 gap-6 md:auto-rows-[20rem] md:grid-cols-3",
        className,
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}) => {
  return (
    <div
      className={cn(
        "group/bento relative row-span-1 flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/10 p-6 backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:border-white/20 hover:shadow-2xl hover:shadow-purple-500/10 dark:from-white/5 dark:to-white/[0.02] dark:border-white/[0.1] dark:hover:border-white/[0.2]",
        className,
      )}
    >
      {/* Background gradient effect */}
      <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/bento:opacity-100">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5" />
      </div>

      {/* Header/Visual element */}
      <div className="relative z-10 mb-4 overflow-hidden rounded-xl">
        {header}
      </div>

      {/* Content */}
      <div className="relative z-10 space-y-3 transition-all duration-300 group-hover/bento:translate-y-[-4px]">
        {/* Icon and title */}
        <div className="flex items-center space-x-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-sm transition-all duration-300 group-hover/bento:scale-110">
            {icon}
          </div>
          <div className="font-sans text-lg font-bold text-neutral-800 dark:text-neutral-100 transition-colors group-hover/bento:text-purple-600 dark:group-hover/bento:text-purple-400">
            {title}
          </div>
        </div>

        {/* Description */}
        <div className="font-sans text-sm font-normal leading-relaxed text-neutral-600 dark:text-neutral-400 transition-colors group-hover/bento:text-neutral-700 dark:group-hover/bento:text-neutral-300">
          {description}
        </div>
      </div>

      {/* Animated border */}
      <div className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover/bento:opacity-100">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-purple-500/20 blur-sm" />
      </div>
    </div>
  );
};