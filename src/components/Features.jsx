import React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

// Fixed BentoGrid Components
export const BentoGrid = ({ className, children }) => {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-7xl grid-cols-1 gap-4 md:auto-rows-[18rem] md:grid-cols-3",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({ className, title, description, header, icon }) => {
  return (
    <div
      className={cn(
        "group/bento shadow-input row-span-1 flex flex-col justify-between space-y-4 rounded-xl border border-white/10 bg-black/20 backdrop-blur-sm p-4 transition duration-200 hover:shadow-xl hover:shadow-purple-500/20 hover:border-purple-500/30",
        className
      )}
    >
      {header}
      <div className="transition duration-200 group-hover/bento:translate-x-2">
        <div className="flex items-center gap-2 mb-2">
          {icon}
          <div className="font-sans font-bold text-white">
            {title}
          </div>
        </div>
        <div className="font-sans text-sm font-normal text-gray-300">
          {description}
        </div>
      </div>
    </div>
  );
};

// Enhanced Skeleton Components with Icons
const SkeletonOne = () => {
  const variants = { 
    initial: { x: 0 }, 
    animate: { x: 10, rotate: 5, transition: { duration: 0.2 } } 
  };
  const variantsSecond = { 
    initial: { x: 0 }, 
    animate: { x: -10, rotate: -5, transition: { duration: 0.2 } } 
  };

  return (
    <motion.div
      initial="initial"
      whileHover="animate"
      className="flex flex-1 w-full h-full min-h-[6rem] bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-lg flex-col space-y-2 p-2"
    >
      {/* AI Brain Icon */}
      <div className="flex justify-center mb-2">
        <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      </div>
      
      <motion.div
        variants={variants}
        className="flex flex-row rounded-full border border-purple-300/30 p-2 items-center space-x-2 bg-white/5"
      >
        <div className="h-4 w-4 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 shrink-0" />
        <div className="w-full bg-gray-300/20 h-3 rounded-full" />
      </motion.div>
      
      <motion.div
        variants={variantsSecond}
        className="flex flex-row rounded-full border border-purple-300/30 p-2 items-center space-x-2 w-3/4 ml-auto bg-white/5"
      >
        <div className="w-full bg-gray-300/20 h-3 rounded-full" />
        <div className="h-4 w-4 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 shrink-0" />
      </motion.div>
      
      <motion.div
        variants={variants}
        className="flex flex-row rounded-full border border-purple-300/30 p-2 items-center space-x-2 bg-white/5"
      >
        <div className="h-4 w-4 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 shrink-0" />
        <div className="w-full bg-gray-300/20 h-3 rounded-full" />
      </motion.div>
    </motion.div>
  );
};

const SkeletonTwo = () => {
  const variants = {
    initial: { width: 0 },
    animate: { width: "100%", transition: { duration: 0.2 } },
    hover: { width: ["0%", "100%"], transition: { duration: 2 } },
  };
  const arr = new Array(6).fill(0);
  
  return (
    <motion.div
      initial="initial"
      animate="animate"
      whileHover="hover"
      className="flex flex-1 w-full h-full min-h-[6rem] bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-lg flex-col space-y-2 p-2"
    >
      {/* Document Check Icon */}
      <div className="flex justify-center mb-2">
        <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
          </svg>
        </div>
      </div>
      
      {arr.map((_, i) => (
        <motion.div
          key={`skeleton-two-${i}`}
          variants={variants}
          style={{ maxWidth: Math.random() * (100 - 40) + 40 + "%" }}
          className="flex flex-row rounded-full border border-green-300/30 p-2 bg-white/5 w-full h-3"
        />
      ))}
    </motion.div>
  );
};

const SkeletonThree = () => {
  const variants = { 
    initial: { backgroundPosition: "0 50%" }, 
    animate: { backgroundPosition: ["0, 50%", "100% 50%", "0 50%"] } 
  };
  
  return (
    <motion.div
      initial="initial"
      animate="animate"
      variants={variants}
      transition={{ duration: 5, repeat: Infinity, repeatType: "reverse" }}
      className="flex flex-1 w-full h-full min-h-[6rem] rounded-lg flex-col items-center justify-center relative overflow-hidden"
      style={{
        background: "linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab)",
        backgroundSize: "400% 400%",
      }}
    >
      {/* Lightbulb Icon */}
      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-2">
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 6.343a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464a1 1 0 10-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.477.859h4z" />
        </svg>
      </div>
      <div className="text-white text-xs font-semibold">Smart Suggestions</div>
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
      className="flex flex-1 w-full h-full min-h-[6rem] bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-lg flex-row space-x-2 p-2"
    >
      {[
        { v: first, text: "😊 Positive feedback", tag: "Happy", color: "green", sentiment: "+95%" },
        { text: "😐 Neutral comment", tag: "Neutral", color: "yellow", sentiment: "0%" },
        { v: second, text: "😞 Needs improvement", tag: "Negative", color: "red", sentiment: "-80%" }
      ].map((card, idx) => (
        <motion.div
          key={idx}
          variants={card.v}
          className="h-full w-1/3 rounded-2xl bg-white/10 backdrop-blur-sm p-3 border border-white/20 flex flex-col items-center justify-center text-center"
        >
          <div className="text-2xl mb-1">{card.text.split(' ')[0]}</div>
          <p className="text-xs text-white/80 mb-1">{card.text.split(' ').slice(1).join(' ')}</p>
          <div className="text-xs font-bold text-white">{card.sentiment}</div>
        </motion.div>
      ))}
    </motion.div>
  );
};

const SkeletonFive = () => {
  const variants = { 
    initial: { x: 0 }, 
    animate: { x: 10, rotate: 5, transition: { duration: 0.2 } } 
  };
  const variantsSecond = { 
    initial: { x: 0 }, 
    animate: { x: -10, rotate: -5, transition: { duration: 0.2 } } 
  };

  return (
    <motion.div 
      initial="initial" 
      whileHover="animate" 
      className="flex flex-1 w-full h-full min-h-[6rem] bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-lg flex-col space-y-2 p-2"
    >
      {/* Document Summary Icon */}
      <div className="flex justify-center mb-1">
        <div className="w-6 h-6 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        </div>
      </div>
      
      <motion.div 
        variants={variants} 
        className="flex flex-row rounded-2xl border border-indigo-300/30 p-2 items-start space-x-2 bg-white/5"
      >
        <div className="w-6 h-6 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full shrink-0" />
        <p className="text-xs text-white/80">Long document with multiple paragraphs and detailed content...</p>
      </motion.div>
      
      <motion.div 
        variants={variantsSecond} 
        className="flex flex-row rounded-full border border-indigo-300/30 p-2 items-center justify-center bg-white/10 backdrop-blur-sm ml-4"
      >
        <p className="text-xs text-white font-semibold">📄 → 📝 Summary</p>
      </motion.div>
    </motion.div>
  );
};

// Features Items Array with Better Icons
const items = [
  { 
    title: "AI Content Generation", 
    description: "Experience the power of AI in generating unique, high-quality content tailored to your needs.", 
    header: <SkeletonOne />, 
    className: "md:col-span-1", 
    icon: <svg className="h-5 w-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  },
  { 
    title: "Smart Proofreading", 
    description: "Let AI handle the proofreading with advanced grammar and style checking.", 
    header: <SkeletonTwo />, 
    className: "md:col-span-1", 
    icon: <svg className="h-5 w-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
    </svg>
  },
  { 
    title: "Contextual Suggestions", 
    description: "Get AI-powered suggestions based on your writing context and style.", 
    header: <SkeletonThree />, 
    className: "md:col-span-1", 
    icon: <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
      <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 6.343a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464a1 1 0 10-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.477.859h4z" />
    </svg>
  },
  { 
    title: "Advanced Sentiment Analysis", 
    description: "Understand the sentiment and emotional tone of your text with precise AI analysis.", 
    header: <SkeletonFour />, 
    className: "md:col-span-2", 
    icon: <svg className="h-5 w-5 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-.464 5.535a1 1 0 10-1.415-1.414 3 3 0 01-4.242 0 1 1 0 00-1.415 1.414 5 5 0 007.072 0z" clipRule="evenodd" />
    </svg>
  },
  { 
    title: "Intelligent Summarization", 
    description: "Summarize lengthy documents instantly with AI-powered text analysis.", 
    header: <SkeletonFive />, 
    className: "md:col-span-1", 
    icon: <svg className="h-5 w-5 text-indigo-400" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
    </svg>
  },
];

// Main Features Component
export default function Features() {
  return (
    <section id="features" className="relative w-full py-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-900/5 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 backdrop-blur-sm mb-6">
            <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-purple-300 text-sm font-semibold">Powerful Features</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
            Everything You Need
          </h2>
          
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 leading-relaxed">
            Built with the latest technologies and AI-powered features to help you create 
            <span className="text-purple-300 font-semibold"> amazing projects</span> faster than ever before.
          </p>
        </div>

        {/* Bento Grid */}
        <BentoGrid className="max-w-6xl mx-auto">
          {items.map((item, i) => (
            <BentoGridItem
              key={i}
              title={item.title}
              description={item.description}
              header={item.header}
              className={cn("[&>p:text-lg]", item.className)}
              icon={item.icon}
            />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}