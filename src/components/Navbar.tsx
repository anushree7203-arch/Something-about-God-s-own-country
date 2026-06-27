import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Menu, X, Sun, Moon, Compass } from "lucide-react";

interface NavbarProps {
  isDark: boolean;
  toggleDark: () => void;
  activeSection: string;
}

export default function Navbar({ isDark, toggleDark, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", id: "hero" },
    { name: "About", id: "about" },
    { name: "Districts", id: "districts" },
    { name: "Map", id: "map" },
    { name: "Places", id: "places" },
    { name: "Culture", id: "culture" },
    { name: "Festivals", id: "festivals" },
    { name: "Food", id: "food" },
    { name: "Gallery", id: "gallery" },
    { name: "Facts", id: "facts" },
  ];

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 dark:bg-[#0D1511]/80 backdrop-blur-md shadow-md border-b border-[#2E8B57]/10 dark:border-white/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      {/* Scroll Progress Bar */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-coconut-green via-gold-accent to-backwater-blue origin-left"
        style={{ scaleX }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Title */}
          <button
            onClick={() => handleNavClick("hero")}
            className="flex items-center gap-2 group text-left focus:outline-none focus:ring-2 focus:ring-coconut-green rounded-md p-1"
            aria-label="Kerala Portfolio Home"
            id="nav-logo"
          >
            <Compass className="w-8 h-8 text-coconut-green dark:text-emerald-400 group-hover:rotate-45 transition-transform duration-500" />
            <div>
              <span className="font-display font-bold text-lg md:text-xl tracking-tight text-[#1F2E26] dark:text-white transition-colors duration-300">
                Kerala
              </span>
              <span className="text-gold-accent block text-[10px] font-sans font-medium tracking-widest uppercase transition-colors duration-300">
                God's Own Country
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1" aria-label="Desktop Navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3 py-2 rounded-full text-xs font-sans font-medium uppercase tracking-wider transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-coconut-green ${
                  activeSection === item.id
                    ? "text-[#2E8B57] dark:text-emerald-400 bg-[#2E8B57]/5 dark:bg-emerald-400/5 font-semibold"
                    : "text-gray-600 dark:text-gray-300 hover:text-coconut-green dark:hover:text-emerald-400"
                }`}
                id={`nav-item-${item.id}`}
              >
                {item.name}
                {activeSection === item.id && (
                  <motion.span
                    layoutId="activeBubble"
                    className="absolute inset-0 border border-[#2E8B57]/30 dark:border-emerald-400/30 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Right Action Tools (Dark Mode, Mobile Menu button) */}
          <div className="flex items-center gap-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDark}
              className="p-2.5 rounded-full bg-[#1F2E26]/5 dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:text-gold-accent dark:hover:text-gold-accent hover:bg-[#1F2E26]/10 dark:hover:bg-white/10 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold-accent"
              aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              id="theme-toggle-btn"
            >
              {isDark ? (
                <Sun className="w-[18px] h-[18px] text-yellow-400" />
              ) : (
                <Moon className="w-[18px] h-[18px] text-gray-700" />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2.5 rounded-full bg-[#1F2E26]/5 dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:bg-[#1F2E26]/10 dark:hover:bg-white/10 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-coconut-green"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle main menu"
              id="mobile-menu-toggle-btn"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <motion.div
        id="mobile-menu"
        initial={{ opacity: 0, height: 0 }}
        animate={isOpen ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="lg:hidden overflow-hidden bg-white/95 dark:bg-[#0D1511]/95 backdrop-blur-lg border-b border-[#2E8B57]/10 dark:border-white/5"
      >
        <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-sans font-medium uppercase tracking-wider transition-all ${
                activeSection === item.id
                  ? "bg-[#2E8B57]/10 dark:bg-emerald-400/10 text-coconut-green dark:text-emerald-400 font-semibold border-l-4 border-coconut-green"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-coconut-green dark:hover:text-emerald-400"
              }`}
              id={`mobile-nav-item-${item.id}`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </motion.div>
    </header>
  );
}
