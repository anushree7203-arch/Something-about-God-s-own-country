import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { History, Globe2, CloudSun, Leaf, Compass, Calendar, ArrowUpRight } from "lucide-react";

export default function About() {
  const [activeTab, setActiveTab] = useState<"history" | "geography" | "climate" | "culture">("history");

  const tabs = [
    {
      id: "history" as const,
      label: "History",
      icon: History,
      title: "An Ancient spice gateway and trading hub",
      tagline: "Where East met West in search of Black Gold",
      content:
        "Known historically as the Spice Capital, Kerala’s maritime contacts date back over 3,000 years to ancient Sumer, Phoenicia, Rome, and China. In 1498, Portuguese explorer Vasco da Gama stepped ashore at Kappad, Kozhikode, altering global trade forever. Over centuries, Kerala developed a unique, deeply harmonious society of diverse faiths (Hindu, Christian, Muslim, and Jewish) rooted in intellectual exchange, universal literacy campaigns, and peaceful social reforms.",
      highlights: ["3000+ years of trade", "Legendary spice routes", "Sree Padmanabhaswamy wealth", "Pioneering social achievements"]
    },
    {
      id: "geography" as const,
      label: "Geography",
      icon: Globe2,
      title: "Cradled between mountains and the sea",
      tagline: "A delicate landscape of hills, valleys, and backwaters",
      content:
        "Stretching along a narrow strip of India’s southwest coast, Kerala is blessed with a highly diverse physical terrain. It is bounded by the majestic, cloud-clambering Western Ghats on the east—housing thick rain forests, cardamon estates, and the highest peak in South India—and the sparkling Arabian Sea on the west. Between them lies a unique labyrinthine web of 44 rivers, lagoons, and tranquil estuaries collectively known as the Kerala Backwaters.",
      highlights: ["590 km coastal strip", "Western Ghats biodiversity", "44 shimmering rivers", "Vast backwater lagoons"]
    },
    {
      id: "climate" as const,
      label: "Climate",
      icon: CloudSun,
      title: "Lush tropical climate fed by dual monsoons",
      tagline: "An evergreen paradise of continuous renewal",
      content:
        "Kerala experiences an evergreen humid tropical climate, cooled constantly by sea breezes and heavy rainforest vegetation. It is famous for receiving the bounty of two monsoons: the heavy, dramatic Southwest Monsoon ('Edavappathy') starting in June, and the gentle Northeast Monsoon ('Thulavarsham') in October. These seasonal rains replenish the rivers and nourish the spice hills, maintaining the vibrant emerald scenery year-round.",
      highlights: ["Lush tropical weather", "Southwest monsoon spectacle", "Northeast monsoon showers", "Evergreen visual beauty"]
    },
    {
      id: "culture" as const,
      label: "Culture",
      icon: Leaf,
      title: "A mesmerizing mosaic of arts and sciences",
      tagline: "Where ritual, devotion, and healing intertwine",
      content:
        "The cultural landscape of Kerala is a living canvas. It is the birthplace of Ayurveda, the ancient, holistic medical science of longevity. Its artistic chest includes classical arts like Kathakali, Mohiniyattam, and Kudiyattam, alongside North Kerala’s hypnotic Theyyam. The state’s culture is further marked by high emphasis on communal integration, classical literature, and indigenous sports like Kalaripayattu, the world's oldest surviving martial art.",
      highlights: ["Birthplace of Ayurveda", "Kathakali and Theyyam", "Vibrant community festivals", "Kalaripayattu martial art"]
    }
  ];

  const currentTab = tabs.find((t) => t.id === activeTab)!;

  return (
    <section id="about" className="py-24 bg-[#F5F5DC] dark:bg-[#101E17] transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#2E8B57] dark:text-emerald-400 font-sans text-xs font-bold uppercase tracking-widest bg-[#2E8B57]/5 dark:bg-emerald-400/5 px-3 py-1.5 rounded-full inline-block mb-3">
            Introduction
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[#1A3A3A] dark:text-white tracking-tight mb-4">
            About the Emerald Coast
          </h2>
          <div className="w-16 h-1 bg-[#2E8B57] dark:bg-emerald-400 mx-auto rounded-full mb-6" />
          <p className="font-sans text-base text-gray-600 dark:text-gray-300">
            Kerala, fondly referred to as "God's Own Country," is a tropical paradise located on the southwestern tip of India. It represents a spectacular synthesis of nature’s bounty, timeless heritage, and modern wellness.
          </p>
        </div>

        {/* Bento-grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Tab Buttons & Visual Cover */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass p-4 rounded-3xl shadow-sm">
              <span className="text-xs font-sans uppercase font-bold text-gray-400 dark:text-gray-500 tracking-wider block mb-3 px-2">
                Explore Dimensions
              </span>
              <div className="flex flex-col gap-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-4 w-full text-left px-4 py-3.5 rounded-2xl font-sans font-medium text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#2E8B57] ${
                        activeTab === tab.id
                          ? "bg-[#2E8B57] dark:bg-emerald-500 text-white shadow-md shadow-[#2E8B57]/20"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5"
                      }`}
                      id={`about-tab-${tab.id}`}
                    >
                      <Icon className={`w-5 h-5 ${activeTab === tab.id ? "text-white" : "text-[#2E8B57] dark:text-emerald-400"}`} />
                      <span className="grow">{tab.label}</span>
                      <ArrowUpRight className={`w-4 h-4 transition-transform duration-300 ${activeTab === tab.id ? "opacity-100 rotate-45" : "opacity-40"}`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Micro Callout Card */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#1E90FF]/10 to-[#2E8B57]/10 dark:from-[#1E90FF]/5 dark:to-[#2E8B57]/5 p-6 rounded-3xl border border-[#2E8B57]/10 dark:border-white/5 flex gap-4 items-start">
              <Compass className="w-8 h-8 text-[#1E90FF] shrink-0 mt-1 animate-pulse" />
              <div>
                <h4 className="font-sans font-bold text-sm text-[#1A3A3A] dark:text-white mb-1">
                  Did you know?
                </h4>
                <p className="font-sans text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  National Geographic Traveler named Kerala one of the "50 Greatest Destinations of a Lifetime" and one of the "10 Paradises of the World."
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Content Box */}
          <div className="lg:col-span-7 h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="glass p-8 md:p-10 rounded-[32px] shadow-sm flex flex-col justify-between h-full relative"
              >
                {/* Background watermark icon */}
                <div className="absolute right-6 top-6 opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
                  <currentTab.icon className="w-40 h-40" />
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-sans font-semibold text-gold-accent tracking-widest uppercase">
                      {currentTab.tagline}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-2xl md:text-3xl text-[#1A3A3A] dark:text-white tracking-tight mb-5 leading-tight">
                    {currentTab.title}
                  </h3>

                  <p className="font-sans text-sm md:text-base text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                    {currentTab.content}
                  </p>
                </div>

                {/* Highlights Grid */}
                <div className="border-t border-gray-100 dark:border-white/5 pt-6 mt-auto">
                  <h4 className="font-sans font-bold text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-4">
                    Key Highlights
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {currentTab.highlights.map((highlight, index) => (
                      <div key={index} className="flex items-center gap-2.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#2E8B57] dark:bg-emerald-400" />
                        <span className="font-sans text-xs sm:text-sm text-gray-700 dark:text-gray-300 font-medium">
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
