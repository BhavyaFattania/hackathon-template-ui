import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ScrollProgress } from "@/components/UI/scroll-progress";
import { FloatingDock } from "@/components/UI/floating-dock";
import {
  IconHome,
  IconStar,
  IconInfoCircle,
  IconMail,
} from "@tabler/icons-react";

export default function MainLayout({ children, showNavbar = true, showFooter = true }) {
  const [showFloatingDock, setShowFloatingDock] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.8;
      const scrollPosition = window.scrollY;
      
      setShowFloatingDock(scrollPosition > threshold);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Themed floating dock items - all same color (gray/white)
  const floatingDockItems = [
    {
      title: "Home",
      icon: (
        <IconHome className="h-full w-full text-black/80 group-hover:text-black transition-colors duration-300" />
      ),
      href: "/",
    },
    {
      title: "Features",
      icon: (
        <IconStar className="h-full w-full text-black/80 group-hover:text-white transition-colors duration-300" />
      ),
      href: "/#features",
    },
    {
      title: "About",
      icon: (
        <IconInfoCircle className="h-full w-full text-black/80 group-hover:text-white transition-colors duration-300" />
      ),
      href: "/#about",
    },
    {
      title: "Contact",
      icon: (
        <IconMail className="h-full w-full text-black/80 group-hover:text-white transition-colors duration-300" />
      ),
      href: "/contact", // Changed from /#contact to /contact
    },
  ];

  return (
    <div className="flex flex-col min-h-screen w-full bg-transparent relative">
      {/* Scroll Progress - Always visible */}
      <ScrollProgress className="fixed top-0 left-0 right-0 bg-gradient-to-r from-purple-500 to-blue-500 z-[9999] h-1" />
      
      {/* Primary Navbar - Hidden when scrolled past hero */}
      {showNavbar && (
        <AnimatePresence>
          {!showFloatingDock && (
            <motion.div
              initial={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-full bg-transparent z-50"
            >
              <Navbar />
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* Themed Floating Dock - Always visible, bottom-right */}
      <AnimatePresence>
        {showNavbar && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 100 }}
            className="fixed bottom-8 right-8 z-50"
          >
            <FloatingDock
              items={floatingDockItems}
              desktopClassName="bg-black/60 backdrop-blur-xl border border-purple-500/30 shadow-[0_0_30px_rgba(168,85,247,0.2)] hover:shadow-[0_0_40px_rgba(168,85,247,0.3)]"
              mobileClassName="bg-black/60 backdrop-blur-xl border border-purple-500/30"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 w-full bg-transparent relative z-10">
        {children}
      </main>

      {/* Footer - Conditionally rendered */}
      {showFooter && (
        <div className="relative w-full bg-transparent z-50">
          <Footer />
        </div>
      )}
    </div>
  );
}