import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { STATS_DATA, StatItem } from "../data";

// Custom counter component that counts up on enter
function Counter({ value, suffix, duration = 2 }: { value: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    const intervalTime = Math.max(Math.floor(totalMiliseconds / end), 10);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / intervalTime));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={containerRef} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section
      id="stats"
      className="relative w-full bg-slate-50 border-y border-slate-100 py-16 md:py-24 px-6 md:px-16"
    >
      <div className="max-w-7xl mx-auto">
        <div id="stats-grid" className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 items-center text-center">
          
          {STATS_DATA.map((stat, idx) => (
            <motion.div
              id={`stat-card-${stat.id}`}
              key={stat.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center justify-center group"
            >
              {/* Outer decorative back glow */}
              <div className="absolute w-24 h-24 rounded-full bg-[#78FFD6]/5 blur-xl group-hover:bg-[#A8FF78]/10 transition-colors duration-500 -z-10" />
              
              <div className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-950 mb-3 select-none flex items-center justify-center">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              
              <div className="h-0.5 w-12 bg-gradient-to-r from-[#A8FF78] to-[#78FFD6] mb-4 group-hover:w-24 transition-all duration-300" />
              
              <span className="text-[10px] md:text-xs uppercase tracking-widest text-[#8D8D8D] font-bold group-hover:text-slate-900 transition-colors">
                {stat.label}
              </span>
            </motion.div>
          ))}
          
        </div>
      </div>
    </section>
  );
}
