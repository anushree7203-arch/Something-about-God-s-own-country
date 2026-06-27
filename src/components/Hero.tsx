import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, MapPin, Sparkles, ArrowRight } from "lucide-react";

interface HeroProps {
  onExplore: () => void;
}

export default function Hero({ onExplore }: HeroProps) {
  const backgrounds = [
    {
      id: "backwaters",
      title: "Serene Backwaters",
      subtitle: "Alappuzha's emerald channels and tranquil houseboat journeys",
      url: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1920&q=80",
      accent: "from-blue-900/60 to-black/70",
    },
    {
      id: "tea",
      title: "Misty Tea Valleys",
      subtitle: "Munnar's rolling jade-colored hills and crisp mountain air",
      url: "https://images.unsplash.com/photo-1593693411515-c202e974fe08?auto=format&fit=crop&w=1920&q=80",
      accent: "from-emerald-950/60 to-black/70",
    },
    {
      id: "cliffs",
      title: "Coastal Majesty",
      subtitle: "Varkala's striking red laterite cliffs bordering the warm Arabian Sea",
      url: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=1920&q=80",
      accent: "from-amber-950/60 to-black/70",
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-play background carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % backgrounds.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [backgrounds.length]);

  return (
    <section
      id="hero"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background Images Crossfade with Ken Burns Zoom */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <motion.img
            initial={{ scale: 1.05 }}
            animate={{ scale: 1.15 }}
            transition={{ duration: 8, ease: "easeOut" }}
            src={backgrounds[currentIndex].url}
            alt={backgrounds[currentIndex].title}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          {/* Gradient Overlay for high readability */}
          <div className={`absolute inset-0 bg-gradient-to-b ${backgrounds[currentIndex].accent} z-10 transition-colors duration-1000`} />
        </motion.div>
      </AnimatePresence>

      {/* Decorative Traditional Border Accents (Thin elegant borders) */}
      <div className="absolute inset-4 sm:inset-6 md:inset-8 border border-white/10 rounded-[20px] pointer-events-none z-20" />

      {/* Hero Core Content */}
      <div className="relative max-w-5xl mx-auto px-4 text-center z-30 select-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6"
        >
          <Sparkles className="w-4 h-4 text-gold-accent animate-pulse" />
          <span className="text-white text-xs font-sans tracking-widest uppercase font-semibold">
            God's Own Country
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display font-bold text-4xl sm:text-6xl md:text-8xl text-white tracking-tight leading-none mb-6"
          id="hero-title"
        >
          Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-gold-accent to-sky-400">Kerala</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-sans italic text-sm sm:text-base md:text-lg text-gray-200 tracking-wide max-w-2xl mx-auto mb-10"
          id="hero-subtitle"
        >
          Nature • Culture • Heritage • Adventure
        </motion.p>

        {/* Dynamic description of the current background */}
        <motion.div
          key={`desc-${currentIndex}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-1.5 text-xs text-gray-300 font-sans tracking-wide mb-8 max-w-md mx-auto"
        >
          <MapPin className="w-3.5 h-3.5 text-gold-accent shrink-0" />
          <span className="font-medium text-white">{backgrounds[currentIndex].title}:</span>
          <span className="truncate">{backgrounds[currentIndex].subtitle}</span>
        </motion.div>

        {/* Buttons & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={onExplore}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#2E8B57] hover:bg-[#257046] text-white font-sans font-semibold text-sm tracking-widest uppercase shadow-[0_0_20px_rgba(46,139,87,0.3)] hover:shadow-[0_0_30px_rgba(46,139,87,0.5)] border border-emerald-500/20 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
            id="hero-explore-btn"
          >
            Explore Kerala
            <ArrowRight className="w-4 h-4 text-white" />
          </button>
        </motion.div>
      </div>

      {/* Manual Slide Navigation / Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-3 z-30" aria-label="Slide navigation">
        {backgrounds.map((bg, index) => (
          <button
            key={bg.id}
            onClick={() => setCurrentIndex(index)}
            className={`group flex items-center justify-center p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-gold-accent`}
            aria-label={`Show slide: ${bg.title}`}
          >
            <span
              className={`h-2.5 rounded-full block transition-all duration-300 ${
                index === currentIndex
                  ? "w-8 bg-gold-accent"
                  : "w-2.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          </button>
        ))}
      </div>

      {/* Bounce scroll down button */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 pointer-events-auto">
        <button
          onClick={onExplore}
          className="p-2 rounded-full bg-white/5 border border-white/10 hover:border-white/30 text-white/70 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-gold-accent"
          aria-label="Scroll down to About section"
          id="scroll-down-arrow-btn"
        >
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
