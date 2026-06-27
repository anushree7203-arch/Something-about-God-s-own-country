import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Calendar, Compass, ArrowRight } from "lucide-react";
import { famousPlacesData } from "../data";

export default function FamousPlaces() {
  const [activeFilter, setActiveFilter] = useState<"All" | "Hill Station" | "Backwaters" | "Beach" | "Heritage" | "Wildlife">("All");

  const categories = ["All", "Hill Station", "Backwaters", "Beach", "Heritage", "Wildlife"] as const;

  const filteredPlaces = activeFilter === "All"
    ? famousPlacesData
    : famousPlacesData.filter((place) => place.category === activeFilter);

  return (
    <section id="places" className="py-24 bg-[#F5F5DC] dark:bg-[#101E17] transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#2E8B57] dark:text-emerald-400 font-sans text-xs font-bold uppercase tracking-widest bg-[#2E8B57]/5 dark:bg-emerald-400/5 px-3 py-1.5 rounded-full inline-block mb-3">
            Destinations Guide
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[#1A3A3A] dark:text-white tracking-tight mb-4">
            Famous Destinations
          </h2>
          <div className="w-16 h-1 bg-[#2E8B57] dark:bg-emerald-400 mx-auto rounded-full mb-6" />
          <p className="font-sans text-base text-gray-600 dark:text-gray-300">
            From misty tea valleys and calm houseboats to ancient colonial ports and dramatic golden cliffsides, explore the top-tier travel jewels of the state.
          </p>
        </div>

        {/* Categories Filtering Chips */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" aria-label="Destination categories">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-4 py-2 rounded-full text-xs font-sans font-semibold tracking-wider uppercase transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#2E8B57] ${
                activeFilter === category
                  ? "bg-[#2E8B57] text-white shadow-md shadow-[#2E8B57]/20 border border-[#2E8B57]"
                  : "bg-white dark:bg-[#14221B] text-gray-600 dark:text-gray-300 border border-gray-200/50 dark:border-white/5 hover:border-[#2E8B57]/30"
              }`}
              id={`place-filter-btn-${category.replace(" ", "-")}`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Famous Places Grid with AnimatePresence */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredPlaces.map((place) => (
              <motion.article
                layout
                key={place.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -8 }}
                className="group flex flex-col h-full bg-white dark:bg-[#14221B] rounded-3xl overflow-hidden border border-[#2E8B57]/10 dark:border-white/5 shadow-sm hover:shadow-xl transition-all duration-300"
                id={`famous-place-card-${place.id}`}
              >
                {/* Visual Thumbnail with Tag overlay */}
                <div className="relative h-56 w-full overflow-hidden bg-gray-100 shrink-0">
                  <img
                    src={place.image}
                    alt={place.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="text-[10px] font-sans font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/90 dark:bg-[#0D1511]/90 text-[#2E8B57] dark:text-emerald-400 shadow-sm border border-[#2E8B57]/10">
                      {place.category}
                    </span>
                  </div>

                  {/* Gentle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  
                  {/* District label in image bottom */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white text-xs font-sans font-medium drop-shadow-md">
                    <MapPin className="w-3.5 h-3.5 text-gold-accent" />
                    <span>{place.location}</span>
                  </div>
                </div>

                {/* Content body */}
                <div className="p-6 flex flex-col grow justify-between">
                  <div className="space-y-3">
                    <h3 className="font-display font-bold text-xl text-[#1A3A3A] dark:text-white tracking-tight">
                      {place.name}
                    </h3>
                    <p className="font-sans text-xs md:text-sm text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-4">
                      {place.description}
                    </p>
                  </div>

                  {/* Best Season Indicator */}
                  <div className="mt-6 pt-4 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 font-sans">
                      <Calendar className="w-3.5 h-3.5 text-[#1E90FF] shrink-0" />
                      <span>Best: <span className="font-medium text-gray-700 dark:text-gray-300">{place.bestTimeToVisit}</span></span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
