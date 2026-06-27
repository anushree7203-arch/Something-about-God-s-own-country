import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Leaf, Award, Heart, Sparkles } from "lucide-react";
import { foodData } from "../data";

export default function Food() {
  const [activeType, setActiveType] = useState<"All" | "Vegetarian" | "Non-Vegetarian" | "Sweet">("All");

  const types = ["All", "Vegetarian", "Non-Vegetarian", "Sweet"] as const;

  const filteredFood = activeType === "All"
    ? foodData
    : foodData.filter((item) => item.type === activeType);

  return (
    <section id="food" className="py-24 bg-[#F5F5DC] dark:bg-[#101E17] transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#2E8B57] dark:text-emerald-400 font-sans text-xs font-bold uppercase tracking-widest bg-[#2E8B57]/5 dark:bg-emerald-400/5 px-3 py-1.5 rounded-full inline-block mb-3">
            Culinary Heritage
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[#1A3A3A] dark:text-white tracking-tight mb-4">
            Traditional Cuisine
          </h2>
          <div className="w-16 h-1 bg-[#2E8B57] dark:bg-emerald-400 mx-auto rounded-full mb-6" />
          <p className="font-sans text-base text-gray-600 dark:text-gray-300">
            A rich, fiery, and aromatic journey driven by fresh grated coconut, curry leaves, and local spices. Explore the defining dishes of Kerala’s coastal kitchens and grand banquets.
          </p>
        </div>

        {/* Dietary Switcher Chips */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-14" aria-label="Cuisine filters">
          {types.map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`px-4.5 py-2.5 rounded-full text-xs font-sans font-semibold tracking-wider uppercase transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#2E8B57] flex items-center gap-1.5 ${
                activeType === type
                  ? "bg-[#2E8B57] text-white shadow-md shadow-[#2E8B57]/20 border border-[#2E8B57]"
                  : "bg-[#FAF9F5] dark:bg-[#0D1511] text-gray-600 dark:text-gray-300 border border-gray-200/50 dark:border-white/5 hover:border-[#2E8B57]/20"
              }`}
              id={`food-filter-btn-${type}`}
            >
              {type === "Vegetarian" && <Leaf className="w-3.5 h-3.5 shrink-0" />}
              {type === "Non-Vegetarian" && <Award className="w-3.5 h-3.5 shrink-0" />}
              {type === "Sweet" && <Heart className="w-3.5 h-3.5 shrink-0" />}
              {type === "All" && <Sparkles className="w-3.5 h-3.5 shrink-0" />}
              {type}
            </button>
          ))}
        </div>

        {/* Cuisine Card Grid with Staggered Entrance */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredFood.map((dish) => (
              <motion.div
                layout
                key={dish.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -6 }}
                className="group flex flex-col h-full bg-white dark:bg-[#14221B] rounded-3xl overflow-hidden border border-[#2E8B57]/10 dark:border-white/5 shadow-sm hover:shadow-xl transition-all duration-300"
                id={`food-card-${dish.id}`}
              >
                {/* Image Frame with Type Overlay */}
                <div className="relative h-60 w-full overflow-hidden bg-gray-100 shrink-0">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  
                  {/* Food Type Indicator (Green outline for veg, Red for non-veg, gold for sweet) */}
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 dark:bg-[#0D1511]/95 text-xs font-sans font-bold uppercase tracking-wider shadow-sm border border-gray-100 dark:border-white/10">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        dish.type === "Vegetarian"
                          ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
                          : dish.type === "Non-Vegetarian"
                          ? "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"
                          : "bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.5)]"
                      }`}
                    />
                    <span className="text-[10px] text-gray-700 dark:text-gray-300">
                      {dish.type}
                    </span>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                </div>

                {/* Content Details */}
                <div className="p-6 sm:p-7 flex flex-col grow justify-between">
                  <div className="space-y-3">
                    <h3 className="font-display font-bold text-xl text-[#1A3A3A] dark:text-white tracking-tight leading-none">
                      {dish.name}
                    </h3>
                    <p className="font-sans text-xs md:text-sm text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-3">
                      {dish.description}
                    </p>
                  </div>

                  {/* Core Ingredients Tags (Self-contained, accessible design) */}
                  <div className="mt-6 pt-5 border-t border-gray-100 dark:border-white/5">
                    <span className="text-[9px] font-mono uppercase font-bold tracking-widest text-gray-400 dark:text-gray-500 block mb-2.5">
                      Core Ingredients
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {dish.ingredients.map((ing, i) => (
                        <span
                          key={i}
                          className="text-[10px] font-sans font-medium px-2 py-0.5 rounded-md bg-white dark:bg-[#14221B] text-gray-700 dark:text-gray-300 border border-gray-100 dark:border-white/5 shadow-sm"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
