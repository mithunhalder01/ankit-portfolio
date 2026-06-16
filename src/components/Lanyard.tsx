import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import './Lanyard.css';

export default function Lanyard() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Anchor coordinates (top-center of the local container)
  const [anchor, setAnchor] = useState({ x: 160, y: 0 });
  const [cardPos, setCardPos] = useState({ x: 160, y: 180 });

  // Motion values for the badge position
  const badgeX = useMotionValue(160);
  const badgeY = useMotionValue(180);

  // Smooth springs for a tactile, physical feel
  const springX = useSpring(badgeX, { damping: 15, stiffness: 120 });
  const springY = useSpring(badgeY, { damping: 15, stiffness: 120 });

  // Interactive dynamic sway angle based on springX relative to the anchor point
  const rotateSway = useTransform(springX, (val) => {
    const dx = (val + 120) - anchor.x;
    return Math.max(-20, Math.min(20, -dx * 0.14));
  });

  // Update center anchor point on resize
  useEffect(() => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const midX = rect.width / 2;
      setAnchor({ x: midX, y: 10 });
      // Initially place cards directly below anchor (centered horizontally: midX - 120)
      badgeX.set(midX - 120);
      badgeY.set(200);
      setCardPos({ x: midX - 120, y: 200 });
    }
  }, []);

  // Sync state positions on springs update
  useEffect(() => {
    const unsubX = springX.on('change', (val) => {
      setCardPos((prev) => ({ ...prev, x: val }));
    });
    const unsubY = springY.on('change', (val) => {
      setCardPos((prev) => ({ ...prev, y: val }));
    });
    return () => {
      unsubX();
      unsubY();
    };
  }, [springX, springY]);

  // Construct the dynamic bezier curve of the lanyard string/band
  const computeBandPath = () => {
    const startX = anchor.x;
    const startY = anchor.y;
    // Connect to the top-center clasp of the card (card is 240px wide, so center is x + 120)
    const endX = cardPos.x + 120;
    const endY = cardPos.y - 13;

    // Control points for a gravity sag and physical bend effect
    const cp1X = startX + (endX - startX) * 0.1;
    const cp1Y = startY + (endY - startY) * 0.5 + 40; // Sag down a bit
    const cp2X = startX + (endX - startX) * 0.8;
    const cp2Y = startY + (endY - startY) * 0.7;

    return `M ${startX} ${startY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${endX} ${endY}`;
  };

  return (
    <div 
      ref={containerRef} 
      className="lanyard-container relative w-full h-[540px] flex items-center justify-center overflow-visible select-none cursor-grab active:cursor-grabbing"
    >
      {/* Dynamic Lanyard Rope/Band SVG */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible">
        <defs>
          <linearGradient id="band-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#181724" />
            <stop offset="50%" stopColor="#121118" />
            <stop offset="100%" stopColor="#252433" />
          </linearGradient>
          <filter id="soft-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        {/* Physical Shadow of the Rope String */}
        <path
          d={computeBandPath()}
          fill="none"
          stroke="rgba(0, 0, 0, 0.08)"
          strokeWidth="11"
          strokeLinecap="round"
          className="translate-y-2 translate-x-1"
        />

        {/* Main physical thick ribbon strap */}
        <path
          d={computeBandPath()}
          fill="none"
          stroke="url(#band-grad)"
          strokeWidth="11"
          strokeLinecap="round"
        />

        {/* Graphic stitch patterns / atomic repeating dots inside strap ribbon */}
        <path
          d={computeBandPath()}
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.5"
          strokeDasharray="4 6"
          strokeLinecap="round"
        />

        {/* Mini metal grommet anchor top pin */}
        <circle 
          cx={anchor.x} 
          cy={anchor.y} 
          r="6.5" 
          fill="#111111" 
          stroke="#ffffff" 
          strokeWidth="2" 
          className="shadow-md"
        />
        <circle cx={anchor.x} cy={anchor.y} r="2.5" fill="#78FFD6" />
      </svg>

      {/* Draggable spring-loaded ID Badge */}
      <motion.div
        drag
        dragConstraints={containerRef}
        dragElastic={0.15}
        dragMomentum={true}
        style={{
          x: springX,
          y: springY,
          rotate: rotateSway,
          transformTemplate: ({ x, y, rotate }) => `translate3d(${x}px, ${y}px, 0) rotate(${rotate})`,
          transformOrigin: "top center"
        }}
        whileDrag={{ scale: 1.05 }}
        className="absolute left-0 top-0 w-[240px] aspect-[1/1.5] z-20"
      >
        {/* White Textured Premium keycard styled exactly like requested screenshot */}
        <div className="w-full h-full bg-neutral-50/95 rounded-[24px] border border-neutral-200/50 p-5 shadow-[0_22px_55px_rgba(0,0,0,0.14)] backdrop-blur-sm flex flex-col justify-between overflow-hidden relative group transition-shadow duration-300 hover:shadow-[0_28px_65px_rgba(0,0,0,0.18)]">
          
          {/* Subtle paper/leather texture overlay */}
          <div className="absolute inset-0 bg-noise-light opacity-[0.035] pointer-events-none mix-blend-overlay rounded-[24px]" />
          
          {/* Subtle light vignette for pristine realism */}
          <div className="absolute inset-0 bg-gradient-to-tr from-stone-100/35 via-transparent to-white pointer-events-none rounded-[24px]" />

          {/* Hanger clip loop that links card and strap */}
          <div className="absolute -top-[23px] left-1/2 transform -translate-x-1/2 flex flex-col items-center pointer-events-none z-30">
            {/* Clasp Ring */}
            <div className="w-5 h-5 rounded-full border-[3px] border-zinc-700 bg-zinc-900 shadow-md flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-300" />
            </div>
            {/* Clasp clip body */}
            <div className="w-2.5 h-5 bg-gradient-to-b from-zinc-600 via-zinc-800 to-zinc-700 rounded-sm shadow-sm -mt-1" />
          </div>

          {/* Card Slot Punch Hole */}
          <div className="flex justify-center -mt-2 mb-1.5 z-10">
            <div className="w-9 h-2 bg-[#1b1a23] rounded-full border border-neutral-100 shadow-inner flex items-center justify-center">
              <div className="w-7 h-[3px] rounded-full bg-[#131219]" />
            </div>
          </div>

          {/* Header section */}
          <div className="flex justify-between items-center w-full border-b border-zinc-200/60 pb-2 mb-1 z-10 text-left">
            <div className="flex flex-col">
              <span className="text-[8px] font-mono uppercase tracking-wider text-neutral-500 font-bold">ANKIT.STUDIO</span>
              <span className="text-[6.5px] font-mono text-neutral-400">PASS_ID: #2026-GD</span>
            </div>
            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-zinc-950 text-white font-mono text-[6.5px] font-bold uppercase tracking-wider">
              VIP ACCESS
            </div>
          </div>

          {/* Content section */}
          <div className="flex-1 flex flex-col items-center justify-center py-4 z-10 w-full">
            {/* Minimalist Monogram Block */}
            <div className="w-14 h-14 rounded-xl bg-zinc-900 flex items-center justify-center text-white font-mono text-lg font-bold shadow-md shadow-black/10 relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
              <div className="absolute inset-0 bg-gradient-to-tr from-zinc-800 to-zinc-950" />
              <span className="relative z-10 font-bold italic tracking-tighter">A</span>
              {/* Gloss shine edge overlay */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-white/20" />
            </div>

            {/* Main Name Heading */}
            <h3 className="text-zinc-950 font-sans font-black text-[22px] tracking-tight uppercase leading-none mt-2.5">
              Ankit
            </h3>

            {/* Minimalist Subheading */}
            <p className="text-neutral-500 text-[8.5px] font-mono tracking-[0.2em] uppercase font-bold mt-1 text-center">
              Graphic Designer
            </p>

            {/* Glowing Open to Work badge */}
            <div className="mt-3.5 flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full shadow-sm">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
              <span className="text-[7.5px] font-mono font-black tracking-widest text-emerald-600 uppercase">
                OPEN TO WORK
              </span>
            </div>
          </div>

          {/* Bottom section with barcode */}
          <div className="pt-2 border-t border-zinc-200/60 z-10 flex flex-col items-center gap-1.5 w-full">
            <div className="w-full flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity duration-300">
              <div className="flex gap-[1.5px] h-4 w-full justify-center">
                <span className="w-[1.5px] bg-zinc-900 h-full inline-block" />
                <span className="w-[3px] bg-zinc-900 h-full inline-block" />
                <span className="w-[1px] bg-zinc-900/30 h-full inline-block" />
                <span className="w-[4px] bg-zinc-900 h-full inline-block" />
                <span className="w-[1px] bg-zinc-900 h-full inline-block" />
                <span className="w-[2px] bg-zinc-900 h-full inline-block" />
                <span className="w-[1px] bg-zinc-900/40 h-full inline-block" />
                <span className="w-[3px] bg-zinc-900 h-full inline-block" />
                <span className="w-[1.5px] bg-zinc-900 h-full inline-block" />
                <span className="w-[4px] bg-zinc-900 h-full inline-block" />
                <span className="w-[2.5px] bg-zinc-900 h-full inline-block" />
                <span className="w-[1.5px] bg-zinc-900/40 h-full inline-block" />
                <span className="w-[3.5px] bg-zinc-900 h-full inline-block" />
                <span className="w-[1px] bg-zinc-900 h-full inline-block" />
                <span className="w-[4px] bg-zinc-900 h-full inline-block" />
              </div>
            </div>
            
            <span className="text-[6.5px] text-center font-mono tracking-[0.2em] text-neutral-400 uppercase leading-none block font-semibold">
              DRAG TO SWING INTERACTIVE PASS
            </span>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
