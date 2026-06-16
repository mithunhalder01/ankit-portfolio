import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS_DATA, ProjectItem } from "../data";
import { ArrowUpRight, Github, ExternalLink, Sparkles } from "lucide-react";

// Independent high-end 3D tilt-interactive card component for optimal scoped re-render performance
function ProjectTiltCard({ project }: { project: ProjectItem; key?: string | number }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    
    // Calculate normalized pointer position relative to card boundaries
    const mouseX = e.clientX - box.left;
    const mouseY = e.clientY - box.top;
    
    // Tilt calculations (-10 to 10 degrees)
    const rotX = -((mouseY - box.height / 2) / (box.height / 2)) * 10;
    const rotY = ((mouseX - box.width / 2) / (box.width / 2)) * 10;
    
    setRotateX(rotX);
    setRotateY(rotY);
    setGlarePos({
      x: (mouseX / box.width) * 100,
      y: (mouseY / box.height) * 100
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      id={`project-card-${project.id}`}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ type: "spring", stiffness: 140, damping: 18 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: isHovered ? "none" : "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)"
      }}
      className="group relative flex flex-col bg-white rounded-[32px] border border-black/[0.04] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_24px_50px_rgba(0,0,0,0.06)] transition-shadow duration-500 cursor-pointer"
    >
      {/* Glare Glass Highlight Reflex Overlay */}
      <div
        className="absolute inset-0 pointer-events-none mix-blend-color-dodge opacity-0 group-hover:opacity-60 transition-opacity duration-300 z-20"
        style={{
          background: `radial-gradient(circle 180px at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 80%)`
        }}
      />

      {/* Decorative top liquid bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#A8FF78] to-[#78FFD6] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

      {/* Project Image Frame */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-neutral-50" style={{ transform: "translateZ(20px)" }}>
        <img
          id={`project-image-${project.id}`}
          src={project.image}
          alt={project.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {/* Subtle hover icon layout */}
        <div className="absolute inset-0 bg-neutral-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isHovered ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
            className="p-4 rounded-full bg-black text-white shadow-2xl"
          >
            <ArrowUpRight className="w-5 h-5 text-[#A8FF78]" />
          </motion.div>
        </div>
      </div>

      {/* Project details area with clean, premium typography */}
      <div className="p-7 md:p-8 flex flex-col flex-grow justify-between bg-white" style={{ transform: "translateZ(30px)" }}>
        <div>
          {/* Tag cluster */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[9px] font-bold tracking-[0.15em] uppercase text-black/50 bg-black/[0.03] px-3 py-1.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Subtitle */}
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#78FFD6] block mb-2 font-mono">
            {project.subtitle}
          </span>

          {/* Title */}
          <h3 className="text-xl md:text-2xl font-bold text-[#111111] group-hover:text-black mb-3 tracking-tight transition-colors">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-[#6D6D75] text-xs md:text-sm leading-relaxed mb-6 font-normal">
            {project.description}
          </p>
        </div>

        {/* Footer with actions */}
        <div className="pt-5 border-t border-black/[0.03] flex items-center justify-between">
          <a
            id={`project-link-btn-${project.id}`}
            href={project.link}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-black/80 hover:text-black transition-colors cursor-pointer group"
          >
            <span>Explore Case Study</span>
            <ArrowUpRight className="w-4 h-4 text-[#A8FF78] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#A8FF78] block shadow-[0_0_8px_#A8FF78]"></span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-black/30">Ankit Approved</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "UI/UX", "SaaS Dashboard", "Illustration"];

  const filteredProjects = filter === "All"
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(project => project.tags.some(t => t.toLowerCase() === filter.toLowerCase() || project.subtitle.toLowerCase().includes(filter.toLowerCase())));

  return (
    <section
      id="projects"
      className="relative w-full bg-[#FCFCFD] py-28 md:py-36 px-6 md:px-16 lg:px-24 overflow-hidden"
    >
      {/* Background glowing meshes */}
      <div className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#78FFD6]/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[400px] h-[400px] rounded-full bg-[#A8FF78]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Heading & Category Filters */}
        <div id="projects-header-wrapper" className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20 md:mb-28">
          <div className="max-w-2xl text-left">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A8FF78]" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#8D8D8D]">Selected Projects</span>
            </div>

            <motion.h2
              id="projects-main-title"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="text-4xl sm:text-5xl md:text-7xl font-bold font-display leading-[0.95] tracking-tight text-[#111111] mb-6"
            >
              Creative designs. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-900 via-neutral-600 to-neutral-400">
                Crafted perfectly.
              </span>
            </motion.h2>
          </div>

          {/* Liquid filter toggle pills */}
          <div id="projects-filter-pills" className="flex flex-wrap gap-1.5 bg-black/[0.03] p-1.5 rounded-full border border-black/[0.02] lg:mb-2">
            {categories.map((cat) => (
              <button
                id={`filter-pill-${cat.toLowerCase().replace(" ", "-")}`}
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`relative px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors duration-300 select-none cursor-pointer ${
                  filter === cat ? "text-black" : "text-black/50 hover:text-black"
                }`}
              >
                <span className="relative z-10">{cat}</span>
                {filter === cat && (
                  <motion.span
                    layoutId="activeCategoryPill"
                    className="absolute inset-0 bg-white rounded-full border border-black/[0.04] shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic 3D Perspective Project Grid */}
        <div id="projects-showcase-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectTiltCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </div>

        {/* Primary beautiful interactive signature / quote */}
        <div className="mt-24 md:mt-32 text-center relative">
          <div className="absolute inset-x-0 top-0 flex justify-center">
            <span className="w-12 h-px bg-black/[0.06]" />
          </div>
          <p className="text-black/40 italic text-sm md:text-base font-normal max-w-xl mx-auto pt-10 tracking-tight leading-relaxed">
            "Design is the silent ambassador of your brand. Each transition should flow like water, and every detail must exhibit maximum purpose."
          </p>
          <div className="flex justify-center items-center gap-1.5 mt-5">
            <Sparkles className="w-4 h-4 text-[#A8FF78] animate-pulse" />
            <span className="text-[10px] uppercase tracking-widest font-bold text-black/50">Designed by Ankit</span>
          </div>
        </div>

      </div>
    </section>
  );
}
