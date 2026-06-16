import { motion } from "motion/react";
import { ABOUT_TAGS } from "../data";
import { Star, ShieldCheck, Sparkles, HeartHandshake } from "lucide-react";
import TiltedCard from "./TiltedCard";

export default function About() {
  const workspaceImage = "/src/assets/images/designer_workspace_1781608564607.jpg";

  return (
    <section
      id="about"
      className="relative w-full bg-white py-24 md:py-32 px-6 md:px-16 lg:px-24 overflow-hidden"
    >
      {/* Background glowing mesh */}
      <div className="absolute top-[30%] left-[-5%] w-[400px] h-[400px] rounded-full bg-emerald-100/50 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Strategy and description text */}
        <div id="about-left-column" className="lg:col-span-7 flex flex-col justify-center">
          
          {/* Subtle category tag */}
          <div className="flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A8FF78]" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#8D8D8D]">My Philosophy</span>
          </div>

          {/* Heading */}
          <motion.h2
            id="about-philosophic-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold font-display leading-[110%] tracking-tight text-[#111111] mb-6"
          >
            A designer who blends{" "}
            <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent italic font-normal">
              strategy
            </span>{" "}
            with{" "}
            <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent underline decoration-[#A8FF78]/75 decoration-2 underline-offset-4">
              empathy
            </span>.
          </motion.h2>

          {/* Core Content paragraphs */}
          <motion.div
            id="about-bio-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-6 text-[#7A7A7A] text-base md:text-lg leading-[1.8]"
          >
            <p>
              I believe every click, swipe, and scroll represents a moment of user trust. My mission is to ensure those moments are met with pixel-perfect layouts, snappy responsiveness, and intuitive navigation.
            </p>
            <p>
              Over the last six years, I have partnered with innovative startups and Fortune 500 agencies alike to bring custom concepts to life. I tackle each design from a dual perspective: fulfilling your user's basic human habits while achieving your system's core conversion metrics.
            </p>
          </motion.div>

          {/* Skill Tag Cards */}
          <div id="about-tech-stack" className="mt-8">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#8D8D8D] mb-4">
              Core Expertise
            </h4>
            
            <div className="flex flex-wrap gap-2.5">
              {ABOUT_TAGS.map((tag, idx) => (
                <motion.span
                  id={`skill-tag-${idx}`}
                  key={tag}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05, duration: 0.3 }}
                  whileHover={{ 
                    scale: 1.05, 
                    backgroundColor: "rgba(120, 255, 214, 0.15)",
                    borderColor: "rgba(120, 255, 214, 0.6)"
                  }}
                  className="px-4 py-2 text-xs md:text-sm font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-full transition-colors cursor-default hover:text-slate-950 shadow-sm"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Micro Trust points inside About */}
          <div id="about-trust-row" className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-slate-100">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
              <div>
                <b className="text-sm text-slate-950 font-bold block">User Centricity</b>
                <span className="text-xs text-slate-400">Strict human-centered paradigms.</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Sparkles className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
              <div>
                <b className="text-sm text-slate-950 font-bold block">Pixel Perfection</b>
                <span className="text-xs text-slate-400">Tested to pixel boundaries.</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Floating beautiful artwork frame */}
        <div id="about-right-column" className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            id="about-illustration-container"
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
            className="relative w-full max-w-sm flex items-center justify-center group"
          >
            {/* Ambient colorful backdrop shadow glow */}
            <div className="absolute -inset-4 rounded-[32px] bg-gradient-to-tr from-[#78FFD6]/20 to-[#A8FF78]/20 blur-2xl opacity-80 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            <TiltedCard
              imageSrc={workspaceImage}
              altText="Ankit's Premium Workspace Presentation"
              captionText="Ankit's Creative Studio • Delhi, India"
              containerHeight="480px"
              containerWidth="100%"
              imageHeight="440px"
              imageWidth="320px"
              scaleOnHover={1.05}
              rotateAmplitude={12}
              showMobileWarning={false}
              showTooltip={true}
              displayOverlayContent={true}
              overlayContent={
                <div className="absolute inset-0 p-5 flex flex-col justify-between pointer-events-none">
                  <span className="self-start text-[9px] font-bold uppercase tracking-widest bg-black text-white px-2.5 py-1.5 rounded-md border border-white/10 shadow-lg">
                    workspace_v2.0
                  </span>
                  <div className="flex justify-between items-end bg-black/60 shadow-xl border border-white/10 rounded-2xl p-4 text-white backdrop-blur-sm">
                    <div>
                      <h5 className="font-display font-black text-xs uppercase tracking-widest text-[#A8FF78] leading-none mb-1.5">
                        DELHI STUDIO
                      </h5>
                      <span className="text-[10px] font-mono text-white/50">4K DUAL MONITOR FRAMEWORK</span>
                    </div>
                    <div className="p-1.5 rounded-full bg-white/10 border border-white/10">
                      <HeartHandshake className="w-3.5 h-3.5 text-[#78FFD6]" />
                    </div>
                  </div>
                </div>
              }
            />

            {/* Custom geometric ribbon layer floating absolute */}
            <motion.div
              id="about-float-tag"
              animate={{
                y: [0, 8, 0],
                rotate: [-2, 2, -2],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
              className="absolute -top-4 -left-6 bg-slate-950 text-[#A8FF78] font-mono text-[10px] px-4 py-2 rounded-xl shadow-lg border border-white/10 z-10 pointer-events-none font-bold uppercase tracking-widest"
            >
              🚀 Modern Designer Vibes
            </motion.div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
