import { motion, useAnimation } from "framer-motion";
import { useState } from "react";
import { BoxReveal } from "@/components/magicui/box-reveal";

export function BoxRevealTextBlock({
  heading,
  paragraph,
  boxColor = "#5046e6",
  duration = 0.5
}) {
  const controls = useAnimation();
  const [inView, setInView] = useState(false);

  return (
    <motion.div
      className="text-center overflow-hidden"
      initial="hidden"
      animate={controls}
      onViewportEnter={() => {
        setInView(true);
        controls.start("visible");
      }}
      onViewportLeave={() => {
        setInView(false);
        controls.start("hidden");
      }}
      viewport={{ amount: 0.3 }} // triggers at 30% visibility
      transition={{ staggerChildren: 0.3 }}
    >
      {/* Heading Reveal */}
      <motion.div variants={itemVariants}>
        <BoxReveal boxColor={boxColor} duration={duration}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-10">
            {heading}
          </h2>
        </BoxReveal>
      </motion.div>

      {/* Paragraph Reveal */}
      <motion.div variants={itemVariants}>
        <BoxReveal boxColor={boxColor} duration={duration}>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 leading-relaxed">
            {paragraph}
          </p>
        </BoxReveal>
      </motion.div>
    </motion.div>
  );
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};
