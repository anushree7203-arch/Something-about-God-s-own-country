import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, MapPin, X, Layers, Users, Landmark, Info, 
  Compass, Eye, Sliders, CheckCircle, RefreshCw 
} from "lucide-react";
import { districtsData } from "../data";
import { District } from "../types";

// Extended interface to include map-specific attributes
interface MapDistrict extends District {
  region: "North" | "Central" | "South";
  path: string;
  labelX: number;
  labelY: number;
  shortCode: string;
}

const mapDistricts: MapDistrict[] = [
  {
    ...districtsData.find(d => d.id === "kasaragod")!,
    region: "North",
    shortCode: "KSD",
    path: "M 30,20 L 65,30 L 60,85 L 50,95 L 15,80 Z",
    labelX: 42,
    labelY: 60
  },
  {
    ...districtsData.find(d => d.id === "kannur")!,
    region: "North",
    shortCode: "KNR",
    path: "M 15,80 L 50,95 L 60,85 L 95,115 L 80,145 L 35,135 Z",
    labelX: 52,
    labelY: 110
  },
  {
    ...districtsData.find(d => d.id === "wayanad")!,
    region: "North",
    shortCode: "WYD",
    path: "M 95,115 L 135,120 L 125,175 L 95,165 L 80,145 Z",
    labelX: 108,
    labelY: 142
  },
  {
    ...districtsData.find(d => d.id === "kozhikode")!,
    region: "North",
    shortCode: "KKD",
    path: "M 35,135 L 80,145 L 95,165 L 90,190 L 55,200 Z",
    labelX: 68,
    labelY: 168
  },
  {
    ...districtsData.find(d => d.id === "malappuram")!,
    region: "North",
    shortCode: "MPM",
    path: "M 55,200 L 90,190 L 95,165 L 125,175 L 145,205 L 110,245 L 70,245 Z",
    labelX: 95,
    labelY: 210
  },
  {
    ...districtsData.find(d => d.id === "palakkad")!,
    region: "Central",
    shortCode: "PKD",
    path: "M 145,205 L 185,235 L 190,280 L 135,305 L 115,285 L 110,245 Z",
    labelX: 145,
    labelY: 260
  },
  {
    ...districtsData.find(d => d.id === "thrissur")!,
    region: "Central",
    shortCode: "TCR",
    path: "M 70,245 L 110,245 L 115,285 L 135,305 L 130,325 L 100,325 L 85,310 Z",
    labelX: 100,
    labelY: 288
  },
  {
    ...districtsData.find(d => d.id === "ernakulam")!,
    region: "Central",
    shortCode: "EKM",
    path: "M 85,310 L 100,325 L 130,325 L 145,375 L 120,385 L 105,375 Z",
    labelX: 114,
    labelY: 345
  },
  {
    ...districtsData.find(d => d.id === "idukki")!,
    region: "Central",
    shortCode: "IDK",
    path: "M 135,305 L 190,280 L 215,325 L 225,370 L 185,435 L 165,435 L 120,385 L 145,375 L 130,325 Z",
    labelX: 175,
    labelY: 370
  },
  {
    ...districtsData.find(d => d.id === "kottayam")!,
    region: "Central",
    shortCode: "KTM",
    path: "M 105,375 L 120,385 L 165,435 L 130,445 L 115,415 Z",
    labelX: 126,
    labelY: 412
  },
  {
    ...districtsData.find(d => d.id === "alappuzha")!,
    region: "South",
    shortCode: "ALP",
    path: "M 105,375 L 115,415 L 125,495 L 115,505 Z",
    labelX: 114,
    labelY: 448
  },
  {
    ...districtsData.find(d => d.id === "pathanamthitta")!,
    region: "South",
    shortCode: "PTA",
    path: "M 130,445 L 165,435 L 185,435 L 180,515 L 140,515 L 125,495 L 115,415 Z",
    labelX: 152,
    labelY: 478
  },
  {
    ...districtsData.find(d => d.id === "kollam")!,
    region: "South",
    shortCode: "KLM",
    path: "M 115,505 L 125,495 L 140,515 L 180,515 L 190,575 L 155,590 Z",
    labelX: 150,
    labelY: 542
  },
  {
    ...districtsData.find(d => d.id === "thiruvananthapuram")!,
    region: "South",
    shortCode: "TVM",
    path: "M 155,590 L 190,575 L 215,620 L 195,665 L 180,665 Z",
    labelX: 180,
    labelY: 628
  }
];

export default function InteractiveMap() {
  const [selectedId, setSelectedId] = useState<string>("thiruvananthapuram");
  const [hoveredDistrict, setHoveredDistrict] = useState<MapDistrict | null>(null);
  const [activeRegion, setActiveRegion] = useState<"All" | "North" | "Central" | "South">("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; visible: boolean; text: string; subtext: string }>({
    x: 0,
    y: 0,
    visible: false,
    text: "",
    subtext: ""
  });

  const mapContainerRef = useRef<HTMLDivElement>(null);

  const activeDistrict = mapDistricts.find((d) => d.id === selectedId) || mapDistricts[13]; // Default TVM

  // Filter districts based on search and region filters
  const filteredDistricts = mapDistricts.filter((district) => {
    const matchesRegion = activeRegion === "All" || district.region === activeRegion;
    const matchesSearch = 
      district.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      district.malayalamName.includes(searchQuery) ||
      district.shortCode.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  // Handle cursor tooltip tracking
  const handleMouseMove = (e: React.MouseEvent, district: MapDistrict) => {
    if (!mapContainerRef.current) return;
    const rect = mapContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left + 15;
    const y = e.clientY - rect.top - 15;
    setTooltip({
      x,
      y,
      visible: true,
      text: district.name,
      subtext: `${district.malayalamName} • Cap: ${district.capital}`
    });
  };

  const handleMouseLeave = () => {
    setTooltip(prev => ({ ...prev, visible: false }));
    setHoveredDistrict(null);
  };

  const handleMouseEnter = (district: MapDistrict) => {
    setHoveredDistrict(district);
  };

  const handleDistrictSelect = (district: MapDistrict) => {
    setSelectedId(district.id);
  };

  // Region badge styles mapping
  const regionColors = {
    North: "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20",
    Central: "text-coconut-green dark:text-emerald-400 bg-coconut-green/10 border-coconut-green/20",
    South: "text-backwater-blue dark:text-sky-400 bg-backwater-blue/10 border-backwater-blue/20"
  };

  return (
    <section id="map" className="py-24 bg-[#EAE8DD] dark:bg-[#0B120F] transition-colors duration-500 overflow-hidden border-t border-[#2E8B57]/10 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-coconut-green dark:text-emerald-400 font-sans text-xs font-bold uppercase tracking-widest bg-coconut-green/5 dark:bg-emerald-400/5 px-3 py-1.5 rounded-full inline-block mb-3">
            Cartographic Exploration
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[#1A3A3A] dark:text-white tracking-tight mb-4">
            Interactive Kerala Map
          </h2>
          <div className="w-16 h-1 bg-coconut-green dark:bg-emerald-400 mx-auto rounded-full mb-6" />
          <p className="font-sans text-base text-gray-600 dark:text-gray-300">
            Hover over the stylized vector map to preview region statistics, filter by geographical zones, and click any district to spotlight its heritage.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Panel: Map & Filters (7 Columns) */}
          <div className="lg:col-span-7 bg-white/55 dark:bg-[#111A15]/50 backdrop-blur-md p-6 sm:p-8 rounded-[32px] border border-white/20 dark:border-white/5 shadow-md flex flex-col gap-6">
            
            {/* Control Bar: Region Filters & Search */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              
              {/* Region Selector */}
              <div className="flex items-center gap-1.5 p-1 bg-[#F5F5DC]/50 dark:bg-[#0E1512] rounded-full border border-gray-200 dark:border-white/5 w-full sm:w-auto overflow-x-auto scrollbar-none">
                {(["All", "North", "Central", "South"] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setActiveRegion(r)}
                    className={`px-4 py-1.5 rounded-full text-xs font-sans font-medium transition-all ${
                      activeRegion === r
                        ? "bg-coconut-green dark:bg-emerald-500 text-white shadow-sm font-semibold"
                        : "text-gray-600 dark:text-gray-400 hover:text-[#1A3A3A] dark:hover:text-white"
                    }`}
                  >
                    {r === "All" ? "All Regions" : `${r} Kerala`}
                  </button>
                ))}
              </div>

              {/* Dynamic Search Box */}
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search map (e.g. Wayanad)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-8 py-2 bg-white dark:bg-[#15231C] text-xs text-gray-800 dark:text-white placeholder-gray-400 rounded-full border border-gray-200 dark:border-white/5 focus:outline-none focus:ring-2 focus:ring-coconut-green focus:border-transparent transition-all"
                  id="map-district-search"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* SVG Visualizer Canvas */}
            <div 
              ref={mapContainerRef}
              className="relative aspect-[300/680] max-h-[640px] mx-auto w-full bg-[#FAF9F5] dark:bg-[#0D1411] rounded-2xl border border-[#2E8B57]/5 dark:border-white/5 overflow-hidden flex items-center justify-center p-4 cursor-crosshair shadow-inner"
            >
              {/* Grid Background Elements */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:16px_16px]" />
              
              {/* Compass Ornament */}
              <div className="absolute top-4 right-4 flex flex-col items-center gap-1 opacity-25 dark:opacity-40">
                <Compass className="w-8 h-8 text-[#1A3A3A] dark:text-white animate-spin-slow" />
                <span className="text-[9px] font-mono tracking-widest text-[#1A3A3A] dark:text-white uppercase font-bold">N</span>
              </div>

              {/* Maritime Ocean Labels */}
              <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col items-center opacity-30 select-none">
                <span className="text-[10px] font-display italic tracking-widest text-backwater-blue dark:text-sky-300 uppercase">Arabian Sea</span>
                <span className="text-[8px] font-mono text-gray-400 mt-1">Laccadive Sea Coastline</span>
              </div>

              {/* Eastern Mountain Ridge Indicator */}
              <div className="absolute right-3 top-[35%] flex flex-col items-center opacity-25 select-none">
                <span className="text-[10px] font-display italic tracking-widest text-amber-600 dark:text-amber-300 uppercase [writing-mode:vertical-lr]">Western Ghats Range</span>
              </div>

              {/* Vector SVG */}
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 250 680"
                className="w-full h-full drop-shadow-[0_12px_24px_rgba(26,42,34,0.08)] dark:drop-shadow-[0_12px_24px_rgba(0,0,0,0.5)]"
              >
                <defs>
                  {/* Glowing Gradients for Region Hover Effects */}
                  <linearGradient id="gradient-North" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#d97706" stopOpacity="0.85" />
                  </linearGradient>
                  <linearGradient id="gradient-Central" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#059669" stopOpacity="0.85" />
                  </linearGradient>
                  <linearGradient id="gradient-South" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#0891b2" stopOpacity="0.85" />
                  </linearGradient>

                  {/* Standard Static Gradients */}
                  <linearGradient id="static-North" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fcd34d" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.35" />
                  </linearGradient>
                  <linearGradient id="static-Central" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.35" />
                  </linearGradient>
                  <linearGradient id="static-South" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#cffafe" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.35" />
                  </linearGradient>
                </defs>

                {/* Draw Coastline Indicator Line */}
                <path 
                  d="M 28,10 Q 5,75 10,135 T 50,225 T 80,315 T 100,380 T 110,480 T 150,590 T 175,675"
                  fill="none" 
                  stroke="rgba(30, 144, 255, 0.15)" 
                  strokeWidth="3" 
                  strokeDasharray="6,4"
                />

                {/* Map Paths */}
                <g id="district-polygons">
                  {mapDistricts.map((district, index) => {
                    const isSelected = district.id === selectedId;
                    const isHovered = hoveredDistrict?.id === district.id;
                    const isFilteredOut = !filteredDistricts.some((fd) => fd.id === district.id);
                    
                    // Base Colors
                    let fill = `url(#static-${district.region})`;
                    let stroke = "rgba(46, 139, 87, 0.2)";
                    let strokeWidth = "1.5";

                    if (isSelected) {
                      fill = `url(#gradient-${district.region})`;
                      stroke = "#D4AF37"; // Gold border for active selection
                      strokeWidth = "2.5";
                    } else if (isHovered) {
                      fill = `url(#gradient-${district.region})`;
                      stroke = "rgba(255, 255, 255, 0.9)";
                      strokeWidth = "2";
                    } else if (isFilteredOut) {
                      fill = "rgba(100, 110, 105, 0.05)";
                      stroke = "rgba(100, 110, 105, 0.1)";
                    }

                    return (
                      <motion.path
                        key={district.id}
                        d={district.path}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={strokeWidth}
                        strokeLinejoin="round"
                        className="transition-all duration-300"
                        style={{
                          cursor: "pointer",
                          transformOrigin: `${district.labelX}px ${district.labelY}px`,
                        }}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ 
                          scale: isFilteredOut ? 0.98 : 1, 
                          opacity: isFilteredOut ? 0.3 : 1 
                        }}
                        transition={{ 
                          type: "spring", 
                          stiffness: 110, 
                          damping: 15,
                          delay: index * 0.03 
                        }}
                        whileHover={{ 
                          scale: isSelected ? 1.01 : 1.05, 
                          filter: "brightness(1.05) drop-shadow(0px 8px 16px rgba(0,0,0,0.15))",
                          zIndex: 10
                        }}
                        whileTap={{ scale: 0.97 }}
                        onMouseMove={(e) => handleMouseMove(e, district)}
                        onMouseLeave={handleMouseLeave}
                        onMouseEnter={() => handleMouseEnter(district)}
                        onClick={() => handleDistrictSelect(district)}
                      />
                    );
                  })}
                </g>

                {/* Labels and Dots Layer */}
                <g id="district-labels" style={{ pointerEvents: "none" }}>
                  {mapDistricts.map((district, index) => {
                    const isSelected = district.id === selectedId;
                    const isHovered = hoveredDistrict?.id === district.id;
                    const isFilteredOut = !filteredDistricts.some((fd) => fd.id === district.id);

                    if (isFilteredOut) return null;

                    return (
                      <g key={`label-${district.id}`}>
                        {/* City HQ marker dot */}
                        <motion.circle
                          cx={district.labelX}
                          cy={district.labelY - 12}
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ 
                            scale: isSelected || isHovered ? 1.4 : 1, 
                            opacity: 1 
                          }}
                          transition={{ 
                            type: "spring",
                            stiffness: 200,
                            damping: 10,
                            delay: 0.3 + index * 0.02 
                          }}
                          r="3"
                          fill={isSelected ? "#D4AF37" : "#2E8B57"}
                        />

                        {/* Animated pulse ring for active/hovered district */}
                        {(isSelected || isHovered) && (
                          <motion.circle
                            cx={district.labelX}
                            cy={district.labelY - 12}
                            r="10"
                            stroke={isSelected ? "#D4AF37" : "#2E8B57"}
                            strokeWidth="1"
                            fill="none"
                            initial={{ scale: 0.5, opacity: 0.8 }}
                            animate={{ scale: 1.8, opacity: 0 }}
                            transition={{ 
                              repeat: Infinity, 
                              duration: 1.5, 
                              ease: "easeOut" 
                            }}
                          />
                        )}

                        {/* District short code label */}
                        <motion.text
                          x={district.labelX}
                          y={district.labelY}
                          textAnchor="middle"
                          initial={{ opacity: 0, y: district.labelY + 5 }}
                          animate={{ opacity: 1, y: district.labelY }}
                          transition={{ delay: 0.4 + index * 0.02 }}
                          className="font-mono font-bold text-[8px] tracking-tighter"
                          style={{
                            fill: isSelected
                              ? "#B8860B"
                              : isHovered
                              ? "#1A3A3A"
                              : "rgba(100,116,139, 0.8)",
                            fontSize: isSelected || isHovered ? "9px" : "8px"
                          }}
                        >
                          {district.shortCode}
                        </motion.text>
                      </g>
                    );
                  })}
                </g>
              </svg>

              {/* Cursor HTML Tooltip */}
              <AnimatePresence>
                {tooltip.visible && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute pointer-events-none bg-slate-900/90 dark:bg-black/90 backdrop-blur-md px-3.5 py-2 rounded-xl text-white shadow-xl border border-white/10 z-50 text-left max-w-xs"
                    style={{ left: tooltip.x, top: tooltip.y }}
                  >
                    <p className="font-sans font-bold text-sm leading-tight text-white flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gold-accent shrink-0" />
                      {tooltip.text}
                    </p>
                    <p className="font-sans text-[10px] text-gray-300 mt-0.5 leading-none">
                      {tooltip.subtext}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Status Legend */}
            <div className="flex flex-wrap gap-4 items-center justify-center pt-2 border-t border-gray-100 dark:border-white/5 text-[11px] font-mono text-gray-500">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-amber-500/20 border border-amber-500/40" />
                <span>North Kerala</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-emerald-500/20 border border-emerald-500/40" />
                <span>Central Kerala</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-cyan-500/20 border border-cyan-500/40" />
                <span>South Kerala</span>
              </div>
            </div>

          </div>

          {/* Right Panel: District Spotlight Card (5 Columns) */}
          <div className="lg:col-span-5 h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDistrict.id}
                variants={{
                  hidden: { opacity: 0, x: 15 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: {
                      staggerChildren: 0.06,
                      delayChildren: 0.05,
                      duration: 0.35
                    }
                  },
                  exit: {
                    opacity: 0,
                    x: -15,
                    transition: { duration: 0.15 }
                  }
                }}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="bg-white dark:bg-[#14221B] rounded-[32px] overflow-hidden border border-[#2E8B57]/15 dark:border-white/5 shadow-xl flex flex-col h-full group"
              >
                {/* Spotlight Image Header */}
                <div className="relative h-56 overflow-hidden bg-gray-100 shrink-0">
                  <img
                    src={activeDistrict.image}
                    alt={activeDistrict.name}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {/* Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  
                  {/* Floating Tags */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border backdrop-blur-md font-bold ${regionColors[activeDistrict.region]}`}>
                      {activeDistrict.region} Region
                    </span>
                    <span className="text-[10px] font-mono text-white bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10">
                      ID: {activeDistrict.shortCode}
                    </span>
                  </div>

                  {/* Header Title inside banner */}
                  <div className="absolute bottom-4 left-6 right-6 text-white z-10">
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
                        {activeDistrict.name}
                      </h3>
                      <span className="font-sans text-sm font-semibold text-white/80">
                        {activeDistrict.malayalamName}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Spotlight Scrollable Content */}
                <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-6">
                  
                  {/* Description */}
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: { opacity: 1, y: 0 }
                    }}
                    className="space-y-2"
                  >
                    <div className="flex items-center gap-1 text-gray-400 dark:text-gray-500">
                      <Info className="w-3.5 h-3.5" />
                      <span className="font-sans font-bold text-[10px] uppercase tracking-widest">District Overview</span>
                    </div>
                    <p className="font-sans text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      {activeDistrict.description}
                    </p>
                  </motion.div>

                  {/* Statistics Info Row */}
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: { opacity: 1, y: 0 }
                    }}
                    className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-[#FAF9F5]/80 dark:bg-[#0D1411]/80 border border-gray-100 dark:border-white/5 shadow-inner"
                  >
                    <div className="flex flex-col text-center sm:text-left">
                      <div className="flex items-center justify-center sm:justify-start gap-1 text-gray-400 dark:text-gray-500 mb-0.5">
                        <Landmark className="w-3.5 h-3.5 text-gold-accent" />
                        <span className="text-[9px] font-mono uppercase font-semibold">Capital</span>
                      </div>
                      <span className="font-sans font-bold text-xs text-[#1A3A3A] dark:text-white truncate">
                        {activeDistrict.capital}
                      </span>
                    </div>
                    
                    <div className="flex flex-col text-center sm:text-left border-x border-gray-200/50 dark:border-white/5 px-2">
                      <div className="flex items-center justify-center sm:justify-start gap-1 text-gray-400 dark:text-gray-500 mb-0.5">
                        <Layers className="w-3.5 h-3.5 text-coconut-green" />
                        <span className="text-[9px] font-mono uppercase font-semibold">Area</span>
                      </div>
                      <span className="font-sans font-bold text-xs text-[#1A3A3A] dark:text-white truncate">
                        {activeDistrict.area}
                      </span>
                    </div>

                    <div className="flex flex-col text-center sm:text-left">
                      <div className="flex items-center justify-center sm:justify-start gap-1 text-gray-400 dark:text-gray-500 mb-0.5">
                        <Users className="w-3.5 h-3.5 text-backwater-blue" />
                        <span className="text-[9px] font-mono uppercase font-semibold">Population</span>
                      </div>
                      <span className="font-sans font-bold text-xs text-[#1A3A3A] dark:text-white truncate">
                        {activeDistrict.population}
                      </span>
                    </div>
                  </motion.div>

                  {/* Tourism Highlights Grid */}
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: { opacity: 1, y: 0 }
                    }}
                    className="space-y-3"
                  >
                    <span className="font-sans font-bold text-[10px] uppercase tracking-widest text-gray-400 dark:text-gray-500 block">
                      Must-Visit Highlights
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {activeDistrict.highlights.map((highlight, index) => (
                        <motion.div 
                          key={index}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.05 }}
                          className="flex items-center gap-2 px-3 py-2 bg-[#2E8B57]/5 dark:bg-emerald-500/5 border border-[#2E8B57]/10 dark:border-emerald-500/10 rounded-xl"
                        >
                          <CheckCircle className="w-3.5 h-3.5 text-gold-accent shrink-0" />
                          <span className="font-sans text-xs font-medium text-gray-700 dark:text-gray-300 truncate">
                            {highlight}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Deep-Dive Action Trigger */}
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: { opacity: 1, y: 0 }
                    }}
                    className="pt-4 border-t border-gray-100 dark:border-white/5"
                  >
                    <button
                      onClick={() => setShowModal(true)}
                      className="w-full py-3.5 bg-coconut-green dark:bg-emerald-500 text-white rounded-2xl text-xs font-sans font-bold uppercase tracking-wider hover:bg-[#21663f] dark:hover:bg-emerald-600 transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                      id={`explore-${activeDistrict.id}-deep-dive`}
                    >
                      <Eye className="w-4 h-4" />
                      Explore Deep-Dive Heritage
                    </button>
                  </motion.div>

                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>

      {/* Local Spotlight Deep-Dive Modal Overlay */}
      <AnimatePresence>
        {showModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="spotlight-modal-title"
          >
            {/* Backdrop click closer */}
            <div className="absolute inset-0" onClick={() => setShowModal(false)} />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-3xl bg-white dark:bg-[#14221B] rounded-[28px] overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col border border-coconut-green/20 dark:border-white/10"
            >
              {/* Image banner */}
              <div className="relative h-64 sm:h-80 shrink-0 bg-gray-100">
                <img
                  src={activeDistrict.image}
                  alt={activeDistrict.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                
                {/* Header text */}
                <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider border bg-black/30 backdrop-blur-sm ${regionColors[activeDistrict.region]}`}>
                      {activeDistrict.region} Kerala
                    </span>
                    <span className="text-xs font-sans text-gray-200">
                      {activeDistrict.malayalamName}
                    </span>
                  </div>
                  <h3 id="spotlight-modal-title" className="font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-none">
                    {activeDistrict.name}
                  </h3>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setShowModal(false)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/40 backdrop-blur-md hover:bg-black/60 text-white border border-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-gold-accent cursor-pointer"
                  aria-label="Close deep dive"
                  id="spotlight-modal-close-btn"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                
                {/* Overview Paragraph */}
                <div className="space-y-2">
                  <h4 className="font-sans font-bold text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                    Heritage & Legacy
                  </h4>
                  <p className="font-sans text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                    {activeDistrict.description}
                  </p>
                </div>

                {/* Extensive Stats Card */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#0D1411] border border-gray-100 dark:border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-gold-accent/10 text-gold-accent">
                      <Landmark className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-semibold">Administrative Capital</p>
                      <p className="font-sans font-bold text-sm text-[#1A3A3A] dark:text-white">{activeDistrict.capital}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 border-y sm:border-y-0 sm:border-x border-gray-200/50 dark:border-white/5 py-2.5 sm:py-0 sm:px-4">
                    <div className="p-2.5 rounded-xl bg-coconut-green/10 text-coconut-green">
                      <Layers className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-semibold">Geographical Area</p>
                      <p className="font-sans font-bold text-sm text-[#1A3A3A] dark:text-white">{activeDistrict.area}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-backwater-blue/10 text-backwater-blue">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-semibold">Estimated Population</p>
                      <p className="font-sans font-bold text-sm text-[#1A3A3A] dark:text-white">{activeDistrict.population}</p>
                    </div>
                  </div>
                </div>

                {/* Cultural, Nature and Historical Highlights */}
                <div className="space-y-4">
                  <h4 className="font-sans font-bold text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                    Signature Landmarks & Tourist Gateways
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeDistrict.highlights.map((highlight, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-3.5 bg-emerald-500/5 dark:bg-emerald-400/5 border border-emerald-500/10 dark:border-white/5 rounded-xl"
                      >
                        <div className="w-5 h-5 rounded-full bg-[#D4AF37]/10 flex items-center justify-center shrink-0">
                          <MapPin className="w-3 h-3 text-gold-accent" />
                        </div>
                        <span className="font-sans text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Quote */}
                <div className="pt-4 border-t border-gray-100 dark:border-white/5 text-center">
                  <p className="font-display italic text-xs text-gray-400 dark:text-gray-500">
                    Discover God's Own Country • Experience the sublime beauty of {activeDistrict.name}
                  </p>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
