import React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { CardBody, CardContainer, CardItem } from "@/components/UI/3d-card";

// Enhanced BentoGrid with proper layout and spacing
export const BentoGrid = ({ className, children }) => {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-7xl grid-cols-1 gap-6 md:auto-rows-[26rem] md:grid-cols-3 lg:gap-8",
        className
      )}
    >
      {children}
    </div>
  );
};

// Enhanced BentoGridItem with improved 3D effects and better structure
export const BentoGridItem = ({ className, title, description, header, icon }) => {
  return (
    <div className={cn("relative group", className)}>
      <CardContainer className="inter-var w-full h-full" containerClassName="py-0">
        <CardBody
          className={cn(
            "group/bento row-span-1 flex flex-col justify-between space-y-6 rounded-2xl",
            "border border-white/10 backdrop-blur-sm",
            "bg-gradient-to-br from-black/60 via-black/40 to-black/60 p-6",
            "transition-all duration-500 ease-out",
            "hover:bg-gradient-to-br hover:from-black/80 hover:via-black/60 hover:to-black/80",
            "hover:shadow-[0_0_40px_rgba(139,92,246,0.15)] hover:border-purple-500/30",
            "w-full h-full min-h-[26rem] relative overflow-hidden",
            "before:absolute before:inset-0 before:bg-gradient-to-br before:from-purple-500/5 before:to-blue-500/5",
            "before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-500 before:rounded-2xl"
          )}
        >
          {/* Header with enhanced 3D effect */}
          <CardItem
            translateZ="150"
            rotateX={3}
            rotateY={3}
            className="w-full relative z-20 flex-1 flex items-center justify-center"
          >
            <div className="transform group-hover/bento:scale-[1.02] transition-transform duration-500 h-full w-full">
              {header}
            </div>
          </CardItem>

          {/* Content with layered 3D effects */}
          <div className="transition-all duration-300 group-hover/bento:translate-x-1 relative z-20 flex-none space-y-4">
            <CardItem
              translateZ="100"
              rotateX={2}
              rotateY={2}
              className="flex items-start gap-4"
            >
              <div className="transform group-hover/bento:scale-110 group-hover/bento:rotate-6 transition-all duration-300 p-3 rounded-xl bg-white/10 backdrop-blur-sm flex-shrink-0 border border-white/10">
                {icon}
              </div>
              <div className="font-sans font-bold text-white text-xl group-hover/bento:text-purple-100 transition-colors duration-300 leading-tight">
                {title}
              </div>
            </CardItem>

            <CardItem
              translateZ="50"
              rotateX={1}
              rotateY={1}
              className="font-sans text-base font-normal text-gray-300 group-hover/bento:text-gray-100 transition-colors duration-300 leading-relaxed pl-1"
            >
              {description}
            </CardItem>
          </div>

          {/* Enhanced hover effects */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5 opacity-0 group-hover/bento:opacity-100 transition-all duration-500" />
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/10 via-transparent to-blue-500/10 opacity-0 group-hover/bento:opacity-50 transition-all duration-700 blur-xl" />
        </CardBody>
      </CardContainer>
    </div>
  );
};

// Enhanced Skeleton Components with better animations and visibility
const SkeletonOne = () => {
  const variants = {
    initial: { x: 0, rotate: 0 },
    animate: { x: 8, rotate: 3, transition: { duration: 0.3, ease: "easeOut" } }
  };
  const variantsSecond = {
    initial: { x: 0, rotate: 0 },
    animate: { x: -8, rotate: -3, transition: { duration: 0.3, ease: "easeOut" } }
  };

  return (
    <motion.div
      initial="initial"
      whileHover="animate"
      className="flex flex-1 w-full h-full min-h-[10rem] bg-gradient-to-br from-purple-500/20 via-purple-400/10 to-blue-500/20 rounded-xl flex-col space-y-4 p-6 border border-purple-300/30 relative overflow-hidden"
    >
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-xl" />
      
      {/* AI Brain Icon */}
      <div className="flex justify-center mb-4 relative z-10">
        <motion.div 
          whileHover={{ scale: 1.1, rotate: 10 }}
          className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center shadow-lg"
        >
          <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
          </svg>
        </motion.div>
      </div>

      {/* Chat bubbles */}
      <motion.div
        variants={variants}
        className="flex flex-row rounded-full border border-purple-300/50 p-3 items-center space-x-3 bg-white/10 backdrop-blur-sm shadow-sm"
      >
        <div className="h-3 w-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 shadow-sm animate-pulse" />
        <div className="w-full bg-gray-300/40 h-3 rounded-full" />
      </motion.div>

      <motion.div
        variants={variantsSecond}
        className="flex flex-row rounded-full border border-purple-300/50 p-3 items-center space-x-3 w-4/5 ml-auto bg-white/10 backdrop-blur-sm shadow-sm"
      >
        <div className="w-full bg-gray-300/40 h-3 rounded-full" />
        <div className="h-3 w-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 shadow-sm animate-pulse" />
      </motion.div>

      <motion.div
        variants={variants}
        className="flex flex-row rounded-full border border-purple-300/50 p-3 items-center space-x-3 bg-white/10 backdrop-blur-sm shadow-sm"
      >
        <div className="h-3 w-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 shadow-sm animate-pulse" />
        <div className="w-full bg-gray-300/40 h-3 rounded-full" />
      </motion.div>
    </motion.div>
  );
};

const SkeletonTwo = () => {
  const variants = {
    initial: { width: 0 },
    animate: { width: "100%", transition: { duration: 0.3, ease: "easeOut" } },
    hover: { width: ["0%", "100%"], transition: { duration: 2, ease: "easeInOut" } },
  };
  const arr = new Array(6).fill(0);

  return (
    <motion.div
      initial="initial"
      animate="animate"
      whileHover="hover"
      className="flex flex-1 w-full h-full min-h-[8rem] bg-gradient-to-br from-green-500/20 via-green-400/10 to-blue-500/20 rounded-xl flex-col space-y-3 p-5 border border-green-300/30 relative overflow-hidden"
    >
      {/* Background effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-xl" />
      
      {/* Document Check Icon */}
      <div className="flex justify-center mb-4 relative z-10">
        <motion.div 
          whileHover={{ scale: 1.1, rotate: -10 }}
          className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center shadow-lg"
        >
          <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
          </svg>
        </motion.div>
      </div>

      {/* Progress bars */}
      <div className="space-y-3 relative z-10">
        {arr.map((_, i) => (
          <motion.div
            key={`skeleton-two-${i}`}
            variants={variants}
            style={{ maxWidth: Math.random() * (100 - 40) + 40 + "%" }}
            className="flex flex-row rounded-full border border-green-300/50 p-2 bg-white/10 backdrop-blur-sm w-full h-3 shadow-sm"
          />
        ))}
      </div>
    </motion.div>
  );
};

const SkeletonThree = () => {
  const variants = {
    initial: { backgroundPosition: "0 50%" },
    animate: { 
      backgroundPosition: ["0, 50%", "100% 50%", "0 50%"],
      transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
    }
  };

  return (
    <motion.div
      initial="initial"
      animate="animate"
      variants={variants}
      className="flex flex-1 w-full h-full min-h-[8rem] rounded-xl flex-col items-center justify-center relative overflow-hidden border border-white/30 shadow-lg"
      style={{
        background: "linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab)",
        backgroundSize: "400% 400%",
      }}
    >
      {/* Lightbulb Icon */}
      <motion.div 
        whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
        className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-3 shadow-xl border border-white/30"
      >
        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M9 21c0 .5.4 1 1 1h4c.6 0 1-.5 1-1v-1H9v1zm3-19C8.1 2 5 5.1 5 9c0 2.4 1.2 4.5 3 5.7V17c0 .5.4 1 1 1h6c.6 0 1-.5 1-1v-2.3c1.8-1.3 3-3.4 3-5.7 0-3.9-3.1-7-7-7z"/>
        </svg>
      </motion.div>
      <div className="text-white text-sm font-bold tracking-wide">Smart Suggestions</div>
    </motion.div>
  );
};

const SkeletonFour = () => {
  const first = { initial: { x: 20, rotate: -5 }, hover: { x: 0, rotate: 0 } };
  const second = { initial: { x: -20, rotate: 5 }, hover: { x: 0, rotate: 0 } };

  return (
    <motion.div
      initial="initial"
      animate="animate"
      whileHover="hover"
      className="flex flex-1 w-full h-full min-h-[8rem] bg-gradient-to-br from-orange-500/20 via-orange-400/10 to-red-500/20 rounded-xl flex-row space-x-2 p-4 border border-orange-300/30 relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-xl" />
      
      {[
        { v: first, text: "😊 Positive", sentiment: "+95%", color: "from-green-400 to-emerald-400" },
        { text: "😐 Neutral", sentiment: "0%", color: "from-yellow-400 to-amber-400" },
        { v: second, text: "😞 Negative", sentiment: "-80%", color: "from-red-400 to-rose-400" }
      ].map((card, idx) => (
        <motion.div
          key={idx}
          variants={card.v}
          className="h-full w-1/3 rounded-2xl bg-white/10 backdrop-blur-sm p-3 border border-white/20 flex flex-col items-center justify-center text-center shadow-lg relative z-10 hover:bg-white/15 transition-colors duration-300"
        >
          <div className="text-2xl mb-2">{card.text.split(' ')[0]}</div>
          <p className="text-xs text-white/90 mb-2 font-medium">{card.text.split(' ')[1]}</p>
          <div className={`text-sm font-bold bg-gradient-to-r ${card.color} bg-clip-text text-transparent`}>
            {card.sentiment}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

const SkeletonFive = () => {
  const variants = {
    initial: { x: 0, scale: 1 },
    animate: { x: 8, scale: 1.02, transition: { duration: 0.3, ease: "easeOut" } }
  };
  const variantsSecond = {
    initial: { x: 0, scale: 1 },
    animate: { x: -8, scale: 1.02, transition: { duration: 0.3, ease: "easeOut" } }
  };

  return (
    <motion.div
      initial="initial"
      whileHover="animate"
      className="flex flex-1 w-full h-full min-h-[8rem] bg-gradient-to-br from-indigo-500/20 via-indigo-400/10 to-purple-500/20 rounded-xl flex-col space-y-4 p-5 border border-indigo-300/30 relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-xl" />
      
      {/* Document Summary Icon */}
      <div className="flex justify-center mb-3 relative z-10">
        <motion.div 
          whileHover={{ scale: 1.1 }}
          className="w-10 h-10 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full flex items-center justify-center shadow-lg"
        >
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
          </svg>
        </motion.div>
      </div>

      <motion.div
        variants={variants}
        className="flex flex-row rounded-2xl border border-indigo-300/50 p-4 items-start space-x-3 bg-white/10 backdrop-blur-sm shadow-sm relative z-10"
      >
        <div className="w-8 h-8 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full flex-shrink-0 shadow-sm" />
        <p className="text-xs text-white/90 leading-relaxed flex-1">Long document with multiple paragraphs and detailed content that needs summarization...</p>
      </motion.div>

      <motion.div
        variants={variantsSecond}
        className="flex flex-row rounded-full border border-indigo-300/50 p-3 items-center justify-center bg-white/15 backdrop-blur-sm ml-6 shadow-lg relative z-10"
      >
        <p className="text-sm text-white font-semibold">📄 → 📝 Summary</p>
      </motion.div>
    </motion.div>
  );
};

// Features Items Array
const items = [
  {
    title: "AI Content Generation",
    description: "Experience the power of AI in generating high-quality content with advanced natural language processing.",
    header: <SkeletonOne />,
    className: "md:col-span-1",
    icon: <svg className="h-6 w-6 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
    </svg>
  },
  {
    title: "Smart Proofreading",
    description: "Let AI handle the proofreading with advanced grammar and style checking that catches every mistake and suggests improvements.",
    header: <SkeletonTwo />,
    className: "md:col-span-1",
    icon: <svg className="h-6 w-6 text-green-400" fill="currentColor" viewBox="0 0 24 24">
      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
    </svg>
  },
  {
    title: "Contextual Suggestions",
    description: "Get AI-powered suggestions based on your writing context and style preferences for enhanced content quality.",
    header: <SkeletonThree />,
    className: "md:col-span-1",
    icon: <svg className="h-6 w-6 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
      <path d="M9 21c0 .5.4 1 1 1h4c.6 0 1-.5 1-1v-1H9v1zm3-19C8.1 2 5 5.1 5 9c0 2.4 1.2 4.5 3 5.7V17c0 .5.4 1 1 1h6c.6 0 1-.5 1-1v-2.3c1.8-1.3 3-3.4 3-5.7 0-3.9-3.1-7-7-7z"/>
    </svg>
  },
  {
    title: "Advanced Sentiment Analysis",
    description: "Analyze the emotional tone and sentiment of your content with precision to ensure the right message delivery.",
    header: <SkeletonFour />,
    className: "md:col-span-2",
    icon: <svg className="h-6 w-6 text-orange-400" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
    </svg>
  },
  {
    title: "Intelligent Summarization",
    description: "Summarize lengthy documents instantly with AI-powered text analysis and key point extraction for better comprehension.",
    header: <SkeletonFive />,
    className: "md:col-span-1",
    icon: <svg className="h-6 w-6 text-indigo-400" fill="currentColor" viewBox="0 0 24 24">
      <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
    </svg>
  },
];

// Main Features Component
export default function Features() {
  return (
    <section id="features" className="relative w-full py-20 overflow-hidden bg-black">
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30 backdrop-blur-sm mb-8"
          >
            <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <span className="text-purple-300 text-sm font-semibold tracking-wide">Powerful Features</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-purple-100 to-blue-100 bg-clip-text text-transparent"
          >
            Everything You Need
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 leading-relaxed"
          >
            Built with the latest technologies and AI-powered features to help you create
            <span className="text-purple-300 font-semibold mx-2">amazing projects</span> 
            faster than ever before.
          </motion.p>
        </motion.div>

        {/* Enhanced Bento Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <BentoGrid className="max-w-6xl mx-auto">
            {items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
              >
                <BentoGridItem
                  title={item.title}
                  description={item.description}
                  header={item.header}
                  className={cn("", item.className)}
                  icon={item.icon}
                />
              </motion.div>
            ))}
          </BentoGrid>
        </motion.div>
      </div>
    </section>
  );
}