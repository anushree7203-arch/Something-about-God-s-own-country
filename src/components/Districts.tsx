import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, MapPin, X, Layers, Users, Landmark, AlertCircle } from "lucide-react";
import { districtsData } from "../data";
import { District } from "../types";

export default function Districts() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState<District | null>(null);

  const filteredDistricts = districtsData.filter((district) =>
    district.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    district.malayalamName.includes(searchQuery)
  );

  return (
    <section id="districts" className="py-24 bg-[#F5F5DC] dark:bg-[#101E17] transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#1E90FF] dark:text-sky-400 font-sans text-xs font-bold uppercase tracking-widest bg-[#1E90FF]/5 dark:bg-sky-400/5 px-3 py-1.5 rounded-full inline-block mb-3">
            Administrative Units
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[#1A3A3A] dark:text-white tracking-tight mb-4">
            The 14 Districts
          </h2>
          <div className="w-16 h-1 bg-[#1E90FF] dark:bg-sky-400 mx-auto rounded-full mb-6" />
          <p className="font-sans text-base text-gray-600 dark:text-gray-300">
            From the southern heritage of Thiruvananthapuram to the northern forts of Kasaragod, explore the fourteen distinct gateways that weave the geographic tapestry of Kerala.
          </p>
        </div>

        {/* Search & Statistics Panel */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-12 glass p-4 rounded-2xl">
          {/* Search Box */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search districts by name or മലയാളം..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white dark:bg-[#14221B] text-xs md:text-sm text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 rounded-xl border border-gray-200 dark:border-white/5 focus:outline-none focus:ring-2 focus:ring-[#1E90FF] focus:border-transparent transition-all"
              id="district-search-input"
            />
          </div>

          {/* Quick stats indicator */}
          <div className="text-xs font-mono text-gray-500 dark:text-gray-400 flex items-center gap-2">
            <span>Showing</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 font-bold">
              {filteredDistricts.length}
            </span>
            <span>of 14 districts</span>
          </div>
        </div>

        {/* Empty state */}
        {filteredDistricts.length === 0 && (
          <div className="text-center py-16 bg-[#FAF9F5] dark:bg-[#0D1511] rounded-3xl border border-dashed border-gray-200 dark:border-white/5">
            <AlertCircle className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
            <p className="font-sans text-gray-500 dark:text-gray-400 text-sm">No districts found matching "{searchQuery}"</p>
            <button
              onClick={() => setSearchQuery("")}
              className="mt-4 text-xs font-sans font-bold text-[#1E90FF] hover:underline"
            >
              Clear Search Query
            </button>
          </div>
        )}

        {/* Responsive Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredDistricts.map((district) => (
              <motion.div
                layout
                key={district.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                onClick={() => setSelectedDistrict(district)}
                className="group cursor-pointer bg-white dark:bg-[#14221B] rounded-3xl overflow-hidden border border-[#2E8B57]/10 dark:border-white/5 shadow-sm hover:shadow-lg transition-all"
                id={`district-card-${district.id}`}
              >
                {/* District Image Wrapper */}
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img
                    src={district.image}
                    alt={district.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  {/* Subtle Top Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                  
                  {/* District Malayalam Tag */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white z-10">
                    <div>
                      <p className="text-[10px] font-mono tracking-widest text-gold-accent font-semibold uppercase">
                        {district.capital}
                      </p>
                      <h3 className="font-display font-bold text-lg md:text-xl leading-none">
                        {district.name}
                      </h3>
                    </div>
                    <span className="text-xs font-sans font-medium text-white/90 bg-white/10 backdrop-blur-md px-2 py-1 rounded">
                      {district.malayalamName}
                    </span>
                  </div>
                </div>

                {/* Short card text */}
                <div className="p-5">
                  <p className="font-sans text-xs text-gray-600 dark:text-gray-400 line-clamp-3 leading-relaxed">
                    {district.description}
                  </p>
                  <div className="mt-4 pt-3 border-t border-gray-100 dark:border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-400">
                    <span className="flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5" />
                      {district.area}
                    </span>
                    <span className="text-[#1E90FF] group-hover:underline font-semibold font-sans">
                      View Details →
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Detail Overlay Modal */}
      <AnimatePresence>
        {selectedDistrict && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            {/* Click-outside backer */}
            <div className="absolute inset-0" onClick={() => setSelectedDistrict(null)} />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl glass rounded-[24px] overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col"
            >
              {/* Image banner */}
              <div className="relative h-64 sm:h-72 shrink-0 bg-gray-100">
                <img
                  src={selectedDistrict.image}
                  alt={selectedDistrict.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Header text in image */}
                <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs font-mono font-bold text-gold-accent uppercase tracking-widest bg-black/30 backdrop-blur-md px-2.5 py-0.5 rounded">
                      District
                    </span>
                    <span className="text-xs font-sans text-gray-200">
                      {selectedDistrict.malayalamName}
                    </span>
                  </div>
                  <h3 id="modal-title" className="font-display font-bold text-3xl sm:text-4xl tracking-tight leading-none">
                    {selectedDistrict.name}
                  </h3>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setSelectedDistrict(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/40 backdrop-blur-md hover:bg-black/60 text-white border border-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-gold-accent"
                  aria-label="Close details"
                  id="district-modal-close-btn"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable details */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                {/* Description */}
                <div>
                  <h4 className="font-sans font-bold text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">
                    Overview
                  </h4>
                  <p className="font-sans text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                    {selectedDistrict.description}
                  </p>
                </div>

                {/* Metadata stats grid */}
                <div className="grid grid-cols-3 gap-4 p-4 rounded-xl glass">
                  <div className="flex flex-col gap-1 text-center sm:text-left">
                    <div className="flex items-center justify-center sm:justify-start gap-1.5 text-gray-400 dark:text-gray-500">
                      <Landmark className="w-4 h-4" />
                      <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Capital</span>
                    </div>
                    <span className="font-sans font-semibold text-xs sm:text-sm text-[#1A3A3A] dark:text-white truncate">
                      {selectedDistrict.capital}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 text-center sm:text-left">
                    <div className="flex items-center justify-center sm:justify-start gap-1.5 text-gray-400 dark:text-gray-500">
                      <Layers className="w-4 h-4" />
                      <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Area</span>
                    </div>
                    <span className="font-sans font-semibold text-xs sm:text-sm text-[#1A3A3A] dark:text-white">
                      {selectedDistrict.area}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 text-center sm:text-left">
                    <div className="flex items-center justify-center sm:justify-start gap-1.5 text-gray-400 dark:text-gray-500">
                      <Users className="w-4 h-4" />
                      <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Pop.</span>
                    </div>
                    <span className="font-sans font-semibold text-xs sm:text-sm text-[#1A3A3A] dark:text-white">
                      {selectedDistrict.population}
                    </span>
                  </div>
                </div>

                {/* Major Highlights */}
                <div>
                  <h4 className="font-sans font-bold text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">
                    Major Tourism Highlights
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedDistrict.highlights.map((highlight, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2.5 px-3 py-2 bg-emerald-500/5 border border-emerald-500/10 rounded-lg text-emerald-800 dark:text-emerald-300"
                      >
                        <MapPin className="w-4 h-4 text-gold-accent shrink-0" />
                        <span className="font-sans text-xs sm:text-sm font-medium">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
