import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Landmark, Compass, Sparkles, BookOpen, ChevronRight } from "lucide-react";
import { cultureData } from "../data";

export default function Culture() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="culture" className="py-24 bg-[#F5F5DC] dark:bg-[#101E17] transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-gold-accent font-sans text-xs font-bold uppercase tracking-widest bg-gold-accent/5 px-3 py-1.5 rounded-full inline-block mb-3">
            Heritage & Arts
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[#1A3A3A] dark:text-white tracking-tight mb-4">
            Cultural Art Forms
          </h2>
          <div className="w-16 h-1 bg-gold-accent mx-auto rounded-full mb-6" />
          <p className="font-sans text-base text-gray-600 dark:text-gray-300">
            Kerala's cultural heritage is a living legacy. Discover centuries-old classical dance-dramas, ritualistic spiritual performances, and the legendary parent of modern martial arts.
          </p>
        </div>

        {/* Dynamic Card Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {cultureData.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative flex flex-col sm:flex-row bg-white dark:bg-[#14221B] rounded-[32px] overflow-hidden border border-gold-accent/10 dark:border-white/5 shadow-sm hover:shadow-xl transition-all duration-500"
              id={`culture-item-${item.id}`}
            >
              {/* Image Frame */}
              <div className="relative w-full sm:w-2/5 h-64 sm:h-auto overflow-hidden bg-gray-900">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-black/80 via-black/10 to-transparent" />
                
                {/* Floating Micro Badge */}
                <div className="absolute top-4 left-4 z-10 sm:hidden">
                  <span className="text-[10px] font-sans font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-gold-accent text-white shadow-sm">
                    Tradition
                  </span>
                </div>
              </div>

              {/* Text Frame */}
              <div className="p-6 sm:p-8 w-full sm:w-3/5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-gold-accent shrink-0 animate-pulse" />
                    <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-[#2E8B57] dark:text-emerald-400">
                      Traditional Heritage
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-2xl text-[#1A3A3A] dark:text-white tracking-tight">
                    {item.name}
                  </h3>

                  <p className="font-sans text-xs md:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Culture Meta Details (Origin & Key Features) */}
                <div className="mt-6 pt-5 border-t border-gray-100 dark:border-white/5 space-y-3">
                  <div className="flex gap-2.5 items-start">
                    <Landmark className="w-4 h-4 text-gold-accent shrink-0 mt-0.5" />
                    <div className="text-xs font-sans">
                      <span className="font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide mr-1.5">Origin:</span>
                      <span className="text-gray-700 dark:text-gray-300 font-medium">{item.origin}</span>
                    </div>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <BookOpen className="w-4 h-4 text-[#1E90FF] shrink-0 mt-0.5" />
                    <div className="text-xs font-sans">
                      <span className="font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide mr-1.5">Key Aspect:</span>
                      <span className="text-gray-700 dark:text-gray-300 italic">{item.keyFeature}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
