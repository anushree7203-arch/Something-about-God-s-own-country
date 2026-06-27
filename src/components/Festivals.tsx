import { motion } from "motion/react";
import { Calendar, Gift, Star, Music } from "lucide-react";
import { festivalsData } from "../data";

export default function Festivals() {
  return (
    <section id="festivals" className="py-24 bg-[#F5F5DC] dark:bg-[#101E17] transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[#1E90FF] dark:text-sky-400 font-sans text-xs font-bold uppercase tracking-widest bg-[#1E90FF]/5 dark:bg-sky-400/5 px-3 py-1.5 rounded-full inline-block mb-3">
            Grand Celebrations
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[#1A3A3A] dark:text-white tracking-tight mb-4">
            Festivals of Kerala
          </h2>
          <div className="w-16 h-1 bg-[#1E90FF] dark:bg-sky-400 mx-auto rounded-full mb-6" />
          <p className="font-sans text-base text-gray-600 dark:text-gray-300">
            Witness the state in its full vibrant glory. From massive alignments of gold-plated elephants and roaring boat races to floral carpets welcoming ancient legendary kings.
          </p>
        </div>

        {/* Grid of Festivals */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {festivalsData.map((festival, index) => (
            <motion.div
              key={festival.id}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white dark:bg-[#14221B] rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl border border-[#2E8B57]/10 dark:border-white/5 flex flex-col xl:flex-row h-full transition-all duration-300"
              id={`festival-card-${festival.id}`}
            >
              {/* Left-side image on large, top-side on mobile */}
              <div className="relative w-full xl:w-2/5 h-64 xl:h-auto overflow-hidden bg-gray-100 shrink-0">
                <img
                  src={festival.image}
                  alt={festival.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t xl:bg-gradient-to-r from-black/60 via-transparent to-transparent" />
                
                {/* Floating Calendar Badge on top left */}
                <div className="absolute top-4 left-4 z-10">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 dark:bg-[#0D1511]/90 backdrop-blur-md text-gray-800 dark:text-white border border-[#2E8B57]/10 text-[10px] font-sans font-bold uppercase tracking-wider shadow-sm">
                    <Calendar className="w-3.5 h-3.5 text-[#1E90FF] shrink-0" />
                    <span>{festival.timing.split(" ")[0]}</span>
                  </div>
                </div>
              </div>

              {/* Right-side content */}
              <div className="p-6 sm:p-8 w-full xl:w-3/5 flex flex-col justify-between">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase font-bold tracking-widest text-[#1E90FF] dark:text-sky-400">
                    <Star className="w-3.5 h-3.5 text-gold-accent fill-gold-accent shrink-0" />
                    State Celebration
                  </span>

                  <h3 className="font-display font-bold text-2xl text-[#1A3A3A] dark:text-white tracking-tight leading-none">
                    {festival.name}
                  </h3>

                  <p className="font-sans text-xs md:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {festival.description}
                  </p>
                </div>

                {/* Event meta and highlights */}
                <div className="mt-8 pt-5 border-t border-gray-100 dark:border-white/5 space-y-3.5">
                  <div className="flex gap-2 items-start">
                    <Calendar className="w-4 h-4 text-[#1E90FF] shrink-0 mt-0.5" />
                    <div className="text-xs font-sans">
                      <span className="font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wide mr-1.5">Season:</span>
                      <span className="text-gray-700 dark:text-gray-300 font-medium">{festival.timing}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 items-start p-3 rounded-xl bg-gold-accent/5 border border-gold-accent/15">
                    <Gift className="w-4 h-4 text-gold-accent shrink-0 mt-0.5 animate-bounce" />
                    <div className="text-xs font-sans">
                      <span className="font-bold text-gold-accent dark:text-amber-400 uppercase tracking-wide mr-1.5 block sm:inline">Signature Ritual:</span>
                      <span className="text-gray-700 dark:text-gray-300 font-medium">{festival.keyRitual}</span>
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
