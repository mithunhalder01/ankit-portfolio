import React from "react";
import { motion } from "motion/react";
import { SERVICES_DATA } from "../data";
import { ArrowRight, Sparkles, Compass, Lightbulb, Code } from "lucide-react";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";

export default function Services() {
  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector("#contact");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getServiceIcon = (id: string) => {
    switch (id) {
      case "uiux":
        return <Compass className="w-8 h-8 text-[#78FFD6]" />;
      case "web":
        return <Code className="w-8 h-8 text-[#A8FF78]" />;
      case "illustration":
        default:
        return <Lightbulb className="w-8 h-8 text-cyan-400" />;
    }
  };

  const getCardBg = (index: number) => {
    // Elegant alternating premium cards to trigger visual rhythms
    const gradients = [
      "from-[#0B0D15] via-[#111424] to-[#0D101E]",
      "from-[#0B0C10] via-[#151922] to-[#0E1118]",
      "from-[#080B11] via-[#121620] to-[#0B0E14]"
    ];
    return gradients[index % gradients.length];
  };

  return (
    <section
      id="services"
      className="relative w-full bg-[#04050A] grid-bg-dark py-28 md:py-36 px-6 md:px-16 lg:px-24 overflow-hidden"
    >
      {/* Decorative premium ambient gradients inside dark section */}
      <div className="absolute top-0 right-[-10%] w-[600px] h-[600px] rounded-full bg-[#78FFD6]/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#A8FF78]/5 blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto z-10 relative">
        
        {/* Header Block matching the upload screenshot style */}
        <div id="services-header" className="max-w-4xl mb-20 md:mb-28 text-left">
          {/* Accent tag */}
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-semibold tracking-widest uppercase text-[#78FFD6] mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A8FF78] mr-2.5 block animate-ping" />
            SERVICES
          </div>

          <motion.h2
            id="services-main-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold font-display leading-[0.95] tracking-tight text-white mb-6"
          >
            Unleasing The<br />
            <span className="bg-gradient-to-r from-[#78FFD6] via-white to-[#A8FF78] bg-clip-text text-transparent italic font-normal font-display">
              Potential Of Your Brand
            </span>
          </motion.h2>

          <motion.p
            id="services-sub-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-white/50 text-base md:text-lg leading-relaxed max-w-2xl font-normal"
          >
            From strategy to visual communication, we create solutions that work, attract attention and leave a mark on the hearts of your audience.
          </motion.p>
        </div>

        {/* ScrollStack interactive module */}
        <div id="services-scrollstack-wrapper" className="w-full">
          <ScrollStack
            useWindowScroll={true}
            itemDistance={40}
            baseScale={0.9}
            itemScale={0.035}
            itemStackDistance={35}
          >
            {SERVICES_DATA.map((service, index) => (
              <ScrollStackItem key={service.id} itemClassName="w-full max-w-5xl">
                <div
                  id={`service-card-${service.id}`}
                  className={`relative w-full min-h-[420px] md:min-h-[380px] rounded-[40px] border border-white/[0.06] p-8 md:p-12 flex flex-col md:flex-row gap-8 justify-between bg-gradient-to-br ${getCardBg(index)} shadow-[0_30px_70px_rgba(0,0,0,0.4)] overflow-hidden group`}
                >
                  {/* Glowing background reflex */}
                  <div className="absolute top-[-20%] right-[-10%] w-72 h-72 bg-gradient-to-bl from-[#78FFD6]/10 to-transparent blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  
                  {/* Left block of single card: content and actions matching user screenshot */}
                  <div className="flex-1 flex flex-col justify-between z-10 relative">
                    <div>
                      {/* Icon overlay */}
                      <div className="mb-6 flex items-center gap-3">
                        <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:bg-[#A8FF78]/10 group-hover:border-[#A8FF78]/30 transition-all duration-300">
                          {getServiceIcon(service.id)}
                        </div>
                        <span className="text-[10px] font-mono tracking-widest text-white/30 uppercase">
                          Service Core 0{index + 1}
                        </span>
                      </div>

                      {/* Header */}
                      <h3 className="text-3xl md:text-4xl font-bold font-display text-white mb-4 tracking-tight group-hover:text-[#78FFD6] transition-colors">
                        {service.title}
                      </h3>

                      {/* Paragraph */}
                      <p className="text-white/60 text-sm md:text-base leading-relaxed mb-8 max-w-xl font-normal">
                        {service.description}
                      </p>

                      {/* Tech Specifications tags */}
                      <div className="flex flex-wrap gap-2 mb-8">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[9px] font-mono font-bold tracking-wider text-[#A8FF78] bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg uppercase"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Left CTA - matching polaroid structure from image */}
                    <div className="flex items-center">
                      <a
                        id={`service-learn-more-${service.id}`}
                        href="#contact"
                        onClick={handleScrollToContact}
                        className="inline-flex items-center gap-4 bg-white hover:bg-[#A8FF78] text-slate-950 font-bold px-6 py-3.5 rounded-full text-xs uppercase tracking-wider transition-all duration-300 shadow-md transform group-hover:scale-105 cursor-pointer"
                      >
                        <span>Start your brand journey</span>
                      </a>
                    </div>
                  </div>

                  {/* Right block of card: premium visual mockup & round circular secondary button */}
                  <div className="w-full md:w-[280px] lg:w-[350px] flex flex-col justify-between items-end z-10 relative">
                    
                    {/* Visual mockup with sleek hover effect */}
                    <div className="relative w-full aspect-[4/3] md:h-[180px] rounded-[24px] overflow-hidden border border-white/10 group-hover:border-[#78FFD6]/30 shadow-2xl transition-all duration-500">
                      <img
                        id={`service-card-image-${service.id}`}
                        src={service.image}
                        alt={service.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transform duration-700 ease-out group-hover:scale-105 filter saturate-[0.8] group-hover:saturate-[1.1] brightness-90 group-hover:brightness-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>

                    {/* Circular Action Indicator at the bottom right matching user reference */}
                    <div className="mt-6 md:mt-0 flex items-center justify-end">
                      <div className="w-12 h-12 rounded-full border border-white/20 group-hover:border-[#78FFD6] group-hover:bg-[#78FFD6]/10 flex items-center justify-center transition-all duration-500 transform group-hover:rotate-45">
                        <ArrowRight className="w-5 h-5 text-white group-hover:text-[#78FFD6] transition-colors" />
                      </div>
                    </div>

                  </div>

                </div>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>

        {/* Dynamic callout banner below Stack matching prompt style */}
        <div className="mt-16 md:mt-24 p-8 md:p-12 rounded-[40px] border border-white/[0.06] bg-gradient-to-r from-slate-950/60 to-[#0B0C10]/60 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-[#A8FF78] animate-pulse" />
              <h5 className="text-[10px] tracking-widest uppercase text-white/50 font-bold font-mono">Bespoke Solutions</h5>
            </div>
            <h4 className="text-white text-2xl md:text-3xl font-bold font-display max-w-xl md:leading-none tracking-tight">
              Looking for a custom defined premium package?
            </h4>
            <p className="text-white/40 text-xs md:text-sm max-w-lg mt-3 leading-relaxed">
              We collaborate with high-performance SaaS engineering teams and premium digital content creators around the globe to establish memorable brand ecosystems.
            </p>
          </div>
          <button
            id="services-custom-package-btn"
            onClick={() => {
              const target = document.querySelector("#contact");
              if (target) {
                target.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="flex-shrink-0 bg-white hover:bg-[#78FFD6] text-slate-950 font-black px-8 py-4.5 rounded-full text-xs uppercase tracking-wider transition-all duration-300 shadow-xl cursor-pointer hover:shadow-[#78FFD6]/10"
          >
            Custom Project Quote
          </button>
        </div>

      </div>
    </section>
  );
}
