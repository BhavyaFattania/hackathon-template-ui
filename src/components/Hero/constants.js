export const HERO_CONFIG = {
  title: {
    main: "Hackathon",
    animated: "Template"
  },
  subtitle: "Build amazing projects with our modern, responsive, and feature-rich hackathon template. Get started quickly with pre-built components and animations.",
  buttons: {
    primary: {
      text: "Get Started",
      href: "https://github.com"
    },
    secondary: {
      text: "Try now"
    }
  },
  techStack: {
    title: "Built with modern technologies",
    items: [
      { icon: "/src/assets/react-original.svg", name: "React", alt: "React" },
      { icon: "/vite.svg", name: "Vite", alt: "Vite" },
      { icon: "⚡", name: "Tailwind", isEmoji: true },
      { icon: "🎭", name: "Framer Motion", isEmoji: true }
    ]
  }
};

export const ANIMATION_CONFIG = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  },
  item: {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }
};
