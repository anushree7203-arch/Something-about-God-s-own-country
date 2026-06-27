import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Districts from "./components/Districts";
import InteractiveMap from "./components/InteractiveMap";
import FamousPlaces from "./components/FamousPlaces";
import Culture from "./components/Culture";
import Festivals from "./components/Festivals";
import Food from "./components/Food";
import Gallery from "./components/Gallery";
import Facts from "./components/Facts";
import Footer from "./components/Footer";

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Initialize Dark Mode from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleDark = () => {
    setIsDark((prev) => {
      const newVal = !prev;
      if (newVal) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }
      return newVal;
    });
  };

  // Back To Top Visibility & Active Section Intersection Observer
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);

    // Setup intersection observers to dynamically highlight navigation indicators
    const sections = ["hero", "about", "districts", "map", "places", "culture", "festivals", "food", "gallery", "facts"];
    const observers = sections.map((sectionId) => {
      const el = document.getElementById(sectionId);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(sectionId);
          }
        },
        {
          rootMargin: "-20% 0px -60% 0px", // triggers when section dominates the viewport center
        }
      );
      observer.observe(el);
      return { el, observer };
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const scrollToAbout = () => {
    const element = document.getElementById("about");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5DC] dark:bg-[#101E17] text-[#1A3A3A] dark:text-[#E6ECE8] font-sans antialiased selection:bg-[#2E8B57]/25 selection:text-[#2E8B57] transition-colors duration-500">
      
      {/* Sticky Top Navbar */}
      <Navbar isDark={isDark} toggleDark={toggleDark} activeSection={activeSection} />

      {/* Main Single Page Sections */}
      <main>
        <Hero onExplore={scrollToAbout} />
        <About />
        <Districts />
        <InteractiveMap />
        <FamousPlaces />
        <Culture />
        <Festivals />
        <Food />
        <Gallery />
        <Facts />
      </main>

      {/* Dual Column Inquiry, Quick Nav & Social Footer */}
      <Footer />

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 p-3.5 rounded-full bg-[#2E8B57] dark:bg-emerald-500 text-white shadow-lg hover:shadow-xl hover:bg-[#247046] dark:hover:bg-emerald-600 cursor-pointer z-40 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2E8B57]"
            aria-label="Scroll back to top"
            id="back-to-top-floating-btn"
          >
            <ArrowUp className="w-5 h-5 text-white" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
