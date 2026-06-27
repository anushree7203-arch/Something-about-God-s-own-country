import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { HelpCircle, Landmark, Compass, Waves, GraduationCap, MapPin, Smile } from "lucide-react";
import { factsData } from "../data";

// Custom Animated Counter Subcomponent
interface CounterProps {
  value: number;
  duration?: number;
  trigger: boolean;
}

function Counter({ value, duration = 2000, trigger }: CounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) {
      setCount(0);
      return;
    }

    let start = 0;
    const end = value;
    if (start === end) return;

    // Calculate interval steps based on duration
    const totalSteps = 60;
    const increment = Math.ceil(end / totalSteps);
    const stepTime = Math.floor(duration / totalSteps);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value, duration, trigger]);

  return <span>{count.toLocaleString()}</span>;
}

export default function Facts() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.3 });

  // Icon mapping based on fact id
  const getIcon = (id: string) => {
    switch (id) {
      case "districts":
        return <Landmark className="w-8 h-8 text-[#2E8B57]" />;
      case "coastline":
        return <Compass className="w-8 h-8 text-gold-accent" />;
      case "rivers":
        return <Waves className="w-8 h-8 text-[#1E90FF]" />;
      case "literacy":
        return <GraduationCap className="w-8 h-8 text-emerald-600" />;
      case "tourists":
        return <Smile className="w-8 h-8 text-amber-500" />;
      default:
        return <HelpCircle className="w-8 h-8 text-gray-400" />;
    }
  };

  return (
    <section
      id="facts"
      ref={sectionRef}
      className="py-24 bg-[#F5F5DC] dark:bg-[#101E17] transition-colors duration-500 overflow-hidden relative"
    >
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#2E8B57]/5 dark:bg-emerald-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1E90FF]/5 dark:bg-sky-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-gold-accent font-sans text-xs font-bold uppercase tracking-widest bg-gold-accent/5 px-3 py-1.5 rounded-full inline-block mb-3">
            Key Achievements
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[#1A3A3A] dark:text-white tracking-tight mb-4">
            Kerala at a Glance
          </h2>
          <div className="w-16 h-1 bg-gold-accent mx-auto rounded-full mb-6" />
          <p className="font-sans text-base text-gray-600 dark:text-gray-300">
            Fascinating quantitative measures of the state's cultural, geographical, and educational landmarks, displaying our commitment to community prosperity and environmental balance.
          </p>
        </div>

        {/* Counter cards bento-style grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {factsData.map((fact, index) => (
            <motion.div
              key={fact.id}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-[#14221B] p-6 rounded-3xl border border-[#2E8B57]/10 dark:border-white/5 shadow-sm text-center flex flex-col justify-between h-full hover:shadow-md transition-shadow"
              id={`fact-card-${fact.id}`}
            >
              <div className="space-y-4">
                {/* Icon wrapper */}
                <div className="w-14 h-14 mx-auto rounded-2xl bg-white dark:bg-[#14221B] border border-gray-100 dark:border-white/5 shadow-sm flex items-center justify-center">
                  {getIcon(fact.id)}
                </div>

                {/* Counter value */}
                <div className="space-y-1">
                  <span className="font-display font-bold text-4xl sm:text-5xl text-[#1A3A3A] dark:text-white tracking-tight leading-none block">
                    <Counter value={fact.value} trigger={isInView} />
                    <span className="text-gold-accent">{fact.suffix}</span>
                  </span>
                  <span className="font-sans text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
                    {fact.label}
                  </span>
                </div>
              </div>

              {/* Factual description */}
              <p className="mt-6 pt-4 border-t border-gray-100 dark:border-white/5 font-sans text-[11px] sm:text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                {fact.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
