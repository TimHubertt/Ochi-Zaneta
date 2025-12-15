import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Smooth scroll on click
  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  //  Scroll-Spy detection (auto highlight when scrolling)
  useEffect(() => {
    const sections = document.querySelectorAll("section[id], div[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        threshold: 0.45, // 45% of section must be visible to mark active
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const navItems = [
    { name: "About", id: "about" },
    { name: "Game", id: "eyes" },
    { name: "Our Work", id: "featured" },
    { name: "Services", id: "services" },
    { name: "Contact Us", id: "footer" },
  ];

  return (
    <div className="fixed z-[999] w-full px-4 sm:px-6 md:px-8 lg:px-12 py-3 sm:py-4 font-['Neue_Montreal'] flex justify-between items-center bg-black/40 backdrop-blur-lg shadow-lg border-b border-white/10 transition-all duration-300">
      
      {/* Logo */}
      <div className="cursor-pointer" onClick={() => scrollToSection("home")}>
        <h1 className="text-xl sm:text-2xl font-bold hover:text-purple-400 transition-colors duration-300">
          Zaneta
        </h1>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-6 lg:gap-10">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className={`cursor-pointer text-sm lg:text-base capitalize tracking-wide font-light relative transition-colors duration-300 ${
              activeSection === item.id ? "text-purple-400" : "text-white"
            }`}
          >
            {item.name}
            
            {/* Smooth underline animation */}
            {activeSection === item.id && (
              <motion.span
                layoutId="underline"
                className="absolute -bottom-1 left-0 w-full h-[2px] bg-purple-400 rounded-full"
                transition={{ duration: 0.25 }}
              ></motion.span>
            )}
          </button>
        ))}
      </div>

      {/* Mobile Menu Button (Animated) */}
      <motion.button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        whileTap={{ scale: 0.85 }}
        className="cursor-pointer md:hidden text-white hover:text-purple-400 transition-colors relative w-8 h-8 flex items-center justify-center"
      >
        <AnimatePresence mode="wait">
          {isMobileMenuOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute"
            >
              <X size={24} />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute"
            >
              <Menu size={24} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            transition={{ duration: 0.25 }}
            className="absolute top-full left-0 w-full bg-zinc-900/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col py-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-base capitalize font-light py-3 px-6 text-left transition-all duration-300 ${
                    activeSection === item.id
                      ? "text-purple-400 bg-purple-400/10"
                      : "text-white hover:bg-purple-300/10 hover:text-purple-300"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Navbar;
