import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, Eye } from "lucide-react";
import { galleryData } from "../data";
import { GalleryImage } from "../types";

// Self-contained high-performance gallery image card
function GalleryImageCard({
  image,
  onClick,
}: {
  image: GalleryImage;
  onClick: () => void;
  key?: any;
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Map the aspect ratios to explicit Tailwind classes to ensure they compile correctly
  const aspectClass = image.aspectRatio === "3/2"
    ? "aspect-[3/2]"
    : image.aspectRatio === "4/5"
    ? "aspect-[4/5]"
    : image.aspectRatio === "3/4"
    ? "aspect-[3/4]"
    : "aspect-[3/2]";

  // Subtle visual category themes for matching placeholders
  const getCategoryTheme = (category: string) => {
    switch (category) {
      case "Nature":
        return "bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-100/30 dark:border-emerald-900/10";
      case "Culture":
        return "bg-amber-50/50 dark:bg-amber-950/10 border-amber-100/30 dark:border-amber-900/10";
      case "Food":
        return "bg-orange-50/50 dark:bg-orange-950/10 border-orange-100/30 dark:border-orange-900/10";
      case "Life":
        return "bg-blue-50/50 dark:bg-blue-950/10 border-blue-100/30 dark:border-blue-900/10";
      default:
        return "bg-gray-50/50 dark:bg-gray-900/10 border-gray-100/30 dark:border-gray-800/10";
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
      onClick={() => {
        if (!hasError) onClick();
      }}
      className={`break-inside-avoid relative group overflow-hidden rounded-2xl cursor-pointer shadow-sm hover:shadow-md border border-gray-200/40 dark:border-white/5 transition-all duration-300 ${getCategoryTheme(
        image.category
      )}`}
      id={`gallery-thumb-${image.id}`}
    >
      {/* Aspect Ratio bounding box prevents Cumulative Layout Shift (CLS) */}
      <div className={`w-full ${aspectClass} relative overflow-hidden bg-gray-100 dark:bg-[#14221B]`}>
        
        {/* Skeleton shimmer view */}
        {!isLoaded && !hasError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
            {/* Shimmer gradient overlay */}
            <div className="absolute inset-0 animate-shimmer" />
            
            {/* Abstract visual pulsing anchor */}
            <div className="w-10 h-10 rounded-full bg-[#2E8B57]/5 dark:bg-emerald-400/5 flex items-center justify-center animate-pulse">
              <span className="text-xs font-mono font-bold text-[#2E8B57] dark:text-emerald-400 opacity-60">
                {image.category[0]}
              </span>
            </div>
            <span className="text-[10px] font-sans font-medium tracking-wide text-gray-400 dark:text-gray-500 mt-2 select-none">
              Loading image...
            </span>
          </div>
        )}

        {/* Fallback state when image fetch fails */}
        {hasError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-gray-50 dark:bg-[#121E18]">
            <div className="w-9 h-9 rounded-full bg-red-50 dark:bg-red-950/20 flex items-center justify-center text-red-500 dark:text-red-400 mb-2">
              <X className="w-4 h-4" />
            </div>
            <p className="font-sans text-[11px] font-semibold text-gray-700 dark:text-gray-300">
              Unavailable
            </p>
            <p className="font-sans text-[9px] text-gray-500 dark:text-gray-400 mt-0.5 max-w-[140px] truncate">
              {image.caption}
            </p>
          </div>
        )}

        {/* High performance smooth lazy load image */}
        {!hasError && (
          <img
            src={image.url}
            alt={image.caption}
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ${
              isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
            referrerPolicy="no-referrer"
            loading="lazy"
          />
        )}

        {/* Caption and eye overlay on hovering */}
        {isLoaded && !hasError && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 z-10 text-white">
            <div className="flex justify-end">
              <span className="p-1.5 rounded-full bg-white/20 backdrop-blur-md">
                <Eye className="w-4 h-4 text-white" />
              </span>
            </div>
            <div>
              <span className="text-[9px] font-mono tracking-widest text-[#2E8B57] dark:text-emerald-400 bg-white/95 dark:bg-black/50 px-1.5 py-0.5 rounded font-bold uppercase">
                {image.category}
              </span>
              <p className="font-sans text-xs font-semibold truncate text-white mt-1.5">
                {image.caption}
              </p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<"All" | "Nature" | "Culture" | "Food" | "Life">("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxLoaded, setLightboxLoaded] = useState(false);

  const tabs = ["All", "Nature", "Culture", "Food", "Life"] as const;

  const filteredImages = activeTab === "All"
    ? galleryData
    : galleryData.filter((img) => img.category === activeTab);

  // Keyboard controls for lightbox navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") navigateLightbox(1);
      if (e.key === "ArrowLeft") navigateLightbox(-1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredImages.length]);

  // Reset lightbox loaded state when image index shifts
  useEffect(() => {
    setLightboxLoaded(false);
  }, [lightboxIndex]);

  const navigateLightbox = (direction: number) => {
    if (lightboxIndex === null) return;
    const nextIndex = (lightboxIndex + direction + filteredImages.length) % filteredImages.length;
    setLightboxIndex(nextIndex);
  };

  return (
    <section id="gallery" className="py-24 bg-[#F5F5DC] dark:bg-[#101E17] transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#2E8B57] dark:text-emerald-400 font-sans text-xs font-bold uppercase tracking-widest bg-[#2E8B57]/5 dark:bg-emerald-400/5 px-3 py-1.5 rounded-full inline-block mb-3">
            Visual Story
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[#1A3A3A] dark:text-white tracking-tight mb-4">
            Scenic Gallery
          </h2>
          <div className="w-16 h-1 bg-[#2E8B57] dark:bg-emerald-400 mx-auto rounded-full mb-6" />
          <p className="font-sans text-base text-gray-600 dark:text-gray-300">
            A curated visual compilation celebrating Kerala’s distinct visual personality. Filter through different moments of pure nature, deep culture, rich meals, and active local life.
          </p>
        </div>

        {/* Gallery Chips Category Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" aria-label="Gallery categories">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-xs font-sans font-semibold tracking-wider uppercase transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#2E8B57] ${
                activeTab === tab
                  ? "bg-[#2E8B57] text-white shadow-md shadow-[#2E8B57]/20 border border-[#2E8B57]"
                  : "bg-white dark:bg-[#14221B] text-gray-600 dark:text-gray-300 border border-gray-200/50 dark:border-white/5 hover:border-[#2E8B57]/30"
              }`}
              id={`gallery-filter-btn-${tab}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Masonry-Style Columns (Fluid CSS Columns instead of flexes for perfect masonry height fitting) */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {filteredImages.map((image, index) => (
            <GalleryImageCard
              key={image.id}
              image={image}
              onClick={() => setLightboxIndex(index)}
            />
          ))}
        </div>
      </div>

      {/* Fully Animated Lightbox Modal with Key Controls */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Scenic Image Lightbox"
          >
            {/* Click outside to close */}
            <div className="absolute inset-0" onClick={() => setLightboxIndex(null)} />

            {/* Top Bar (Counter & Close) */}
            <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between text-white font-sans text-sm">
              <span className="font-mono text-xs opacity-60">
                {lightboxIndex + 1} / {filteredImages.length}
              </span>
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-[#2E8B57] dark:focus:ring-emerald-400"
                aria-label="Close Lightbox"
                id="lightbox-close-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Left Button */}
            <button
              onClick={() => navigateLightbox(-1)}
              className="absolute left-4 p-3 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white transition-colors z-10 focus:outline-none focus:ring-2 focus:ring-[#2E8B57] dark:focus:ring-emerald-400"
              aria-label="Previous Image"
              id="lightbox-prev-btn"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Centered Image with slide animation */}
            <div className="relative max-w-5xl max-h-[75vh] px-4 flex flex-col items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={lightboxIndex}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.3 }}
                  className="relative select-none flex flex-col items-center justify-center min-h-[300px] min-w-[280px] sm:min-w-[450px]"
                >
                  {/* Subtle Lightbox Spinner to show optimized loading */}
                  {!lightboxLoaded && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="w-8 h-8 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin mb-3" />
                      <span className="text-[10px] font-mono text-gray-400">Loading fine-grain view...</span>
                    </div>
                  )}

                  <img
                    src={filteredImages[lightboxIndex].url}
                    alt={filteredImages[lightboxIndex].caption}
                    onLoad={() => setLightboxLoaded(true)}
                    className={`max-w-full max-h-[65vh] object-contain rounded-lg shadow-2xl border border-white/5 transition-opacity duration-300 ${
                      lightboxLoaded ? "opacity-100" : "opacity-0"
                    }`}
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Bottom Caption Overlay */}
              <div className="text-center mt-5 max-w-xl text-white">
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 block mb-1.5 font-bold">
                  {filteredImages[lightboxIndex].category}
                </span>
                <p className="font-sans text-sm sm:text-base font-semibold text-gray-100">
                  {filteredImages[lightboxIndex].caption}
                </p>
              </div>
            </div>

            {/* Right Button */}
            <button
              onClick={() => navigateLightbox(1)}
              className="absolute right-4 p-3 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white transition-colors z-10 focus:outline-none focus:ring-2 focus:ring-[#2E8B57] dark:focus:ring-emerald-400"
              aria-label="Next Image"
              id="lightbox-next-btn"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
