import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowDown, Instagram, Linkedin, Figma, ArrowRight, Sparkles, Layers, Compass } from "lucide-react";
import Lanyard from "./Lanyard";

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Safe Springy Mouse Movements for ultimate interactive performance without high re-renders
  const springConfig = { stiffness: 60, damping: 25, mass: 0.5 };
  const mouseX = useSpring(useMotionValue(0), springConfig);
  const mouseY = useSpring(useMotionValue(0), springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    
    // Normalize coordinates around center of the section (-0.5 to 0.5 range)
    const normX = (clientX - left) / width - 0.5;
    const normY = (clientY - top) / height - 0.5;
    
    mouseX.set(normX);
    mouseY.set(normY);
  };

  const handleMouseLeave = () => {
    // Reset back to center slowly
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full flex items-center justify-center bg-[#FCFCFD] px-6 py-28 md:px-16 lg:px-24 overflow-hidden select-none"
    >
      {/* Dynamic Cursor-Tracking Glowing Aurora Backdrops */}
      <motion.div 
        style={{
          x: useSpring(mouseX, { stiffness: 30, damping: 20 }).get() * 120,
          y: useSpring(mouseY, { stiffness: 30, damping: 20 }).get() * 120,
        }}
        className="absolute top-[-10%] right-[10%] w-[550px] h-[550px] bg-gradient-to-tr from-[#A8FF78]/30 to-[#78FFD6]/20 rounded-full blur-[140px] pointer-events-none mix-blend-multiply" 
      />
      
      <motion.div 
        style={{
          x: useSpring(mouseX, { stiffness: 35, damping: 25 }).get() * -90,
          y: useSpring(mouseY, { stiffness: 35, damping: 25 }).get() * -90,
        }}
        className="absolute bottom-[-10%] left-[5%] w-[450px] h-[450px] bg-gradient-to-tr from-[#78FFD6]/25 to-indigo-500/10 rounded-full blur-[130px] pointer-events-none mix-blend-multiply" 
      />

      {/* Grid Pattern overlay with low-opacity and micro noise */}
      <div className="absolute inset-0 grid-bg-light opacity-[0.8] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-[#FCFCFD] pointer-events-none" />

      {/* Main Container formatted into interactive asymmetrical layouts */}
      <div className="w-full max-w-7xl mx-auto z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column containing portfolio summary text */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Available indicator - Dynamic modern badge */}
            <motion.div
              id="hero-intro-badge"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-4.5 py-2.5 rounded-full bg-white border border-black/[0.06] text-[10px] font-bold tracking-[0.2em] uppercase text-black/60 shadow-[0_4px_16px_rgba(0,0,0,0.02)] mb-8 cursor-default"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#A8FF78] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#A8FF78]"></span>
              </span>
              Available for Freelance
            </motion.div>

            {/* Master Central Display Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="w-full"
            >
              <h1
                id="hero-main-title"
                className="text-4xl sm:text-6xl md:text-[76px] font-bold font-display leading-[0.92] tracking-tighter text-[#111111] mb-8"
              >
                Hi, I'm <span className="relative inline-block text-black group">Ankit<span className="absolute bottom-1 left-0 w-full h-2 bg-[#A8FF78] -z-10 group-hover:h-3.5 transition-all duration-300" /></span>. <br />
                Your partner in <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-900 via-neutral-600 to-neutral-400">crafting exceptional modern digital experiences.</span>
              </h1>

              <p
                id="hero-description"
                className="text-[#6D6D75] text-sm sm:text-base md:text-lg leading-relaxed mb-10 max-w-2xl font-normal tracking-tight"
              >
                Specializing in prestige UI/UX design architectures, high-performance web frontends, and dynamic interactions that seize user eyes instantly and elevate standard ideas into highly memorable brands.
              </p>
            </motion.div>

            {/* CTA Actions */}
            <motion.div
              id="hero-action-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-12"
            >
              <button
                id="hero-btn-primary"
                onClick={() => handleScrollTo("#projects")}
                className="w-full sm:w-auto bg-slate-950 text-white hover:bg-black px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_12px_36px_rgba(0,0,0,0.12)] hover:shadow-[#A8FF78]/20 group cursor-pointer"
              >
                Check Out Work
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
              </button>
              
              <button
                id="hero-btn-secondary"
                onClick={() => handleScrollTo("#contact")}
                className="w-full sm:w-auto bg-transparent border border-black/10 text-neutral-800 hover:text-black hover:border-black/30 px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center cursor-pointer"
              >
                Let's Collaborate →
              </button>
            </motion.div>

            {/* Micro details panel floating below description on desktop */}
            <div className="hidden md:flex justify-stretch w-full gap-5 max-w-2xl">
              {[
                { icon: <Sparkles className="w-4 h-4 text-[#A8FF78]" />, text: "Pixel-Perfect Layouts", value: "Awwwards Std" },
                { icon: <Layers className="w-4 h-4 text-[#78FFD6]" />, text: "Highly Interactive", value: "Frazier Damped" },
                { icon: <Compass className="w-4 h-4 text-indigo-500" />, text: "Empathic Craft", value: "Human-First UI" }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  style={{
                    y: useSpring(mouseY, { stiffness: 45, damping: 20 }).get() * (idx % 2 === 0 ? 15 : -15),
                    x: useSpring(mouseX, { stiffness: 45, damping: 20 }).get() * (idx === 1 ? -10 : 10)
                  }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className="flex-1 bg-white/45 backdrop-blur-xl border border-black/[0.04] p-4 rounded-xl flex items-center justify-between shadow-[0_8px_32px_rgba(0,0,0,0.01)] cursor-default transition-shadow hover:shadow-[0_12px_40px_rgba(168,255,120,0.06)] group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-black/[0.02] group-hover:bg-black/3 transition-colors">
                      {item.icon}
                    </div>
                    <div className="text-left">
                      <p className="text-[9px] uppercase tracking-widest text-black/40 font-bold leading-none mb-1">{item.text}</p>
                      <p className="text-[11px] font-semibold text-[#111111] leading-none">{item.value}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Physical Interactive Lanyard Engine */}
          <div className="lg:col-span-5 flex justify-center items-center relative overflow-visible h-[540px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.3 }}
              className="w-full h-full flex justify-center items-center"
            >
              <Lanyard />
            </motion.div>
          </div>

        </div>
      </div>

      {/* Social Icons Vertical Side Rails */}
      <div className="hidden lg:flex flex-col items-center gap-6 absolute left-8 top-1/2 transform -translate-y-1/2 z-20">
        <span className="w-px h-16 bg-black/[0.08]" />
        
        {[
          { icon: <Linkedin className="w-4 h-4" />, title: "LinkedIn", link: "https://linkedin.com" },
          { icon: <Instagram className="w-4 h-4" />, title: "Instagram", link: "https://instagram.com" },
          { icon: <Figma className="w-4 h-4" />, title: "Figma", link: "https://figma.com" }
        ].map((item, idx) => (
          <motion.a
            key={idx}
            href={item.link}
            whileHover={{ scale: 1.2, rotate: idx % 2 === 0 ? 6 : -6 }}
            className="p-3 rounded-full bg-white border border-black/[0.05] text-black/50 hover:text-black shadow-sm transition-all duration-300 cursor-pointer hover:bg-neutral-50"
            title={item.title}
          >
            {item.icon}
          </motion.a>
        ))}
        
        <span className="w-px h-16 bg-black/[0.08]" />
      </div>

      {/* Floating interactive scroll prompt */}
      <motion.div
        id="hero-scroll-indicator"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.5 }}
        onClick={() => handleScrollTo("#stats")}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer text-black/30 hover:text-black transition-colors z-20 group"
      >
        <span className="text-[9px] font-bold tracking-[0.25em] uppercase">Enter Experience</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown className="w-3.5 h-3.5 text-black/30 group-hover:text-black transition-colors" />
        </motion.div>
      </motion.div>
    </section>
  );
}
