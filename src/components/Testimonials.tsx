import { motion } from "motion/react";
import { TESTIMONIALS_DATA } from "../data";
import { Quote, Star } from "lucide-react";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative w-full bg-[#04050A] grid-bg-dark py-24 md:py-32 px-6 md:px-16 lg:px-24 overflow-hidden"
    >
      {/* Decorative backing glows in dark testimonials layout */}
      <div className="absolute top-[20%] left-[20%] w-[400px] h-[400px] rounded-full bg-[#A8FF78]/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[0%] w-[350px] h-[350px] rounded-full bg-[#78FFD6]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Header Block */}
        <div id="testimonials-header" className="max-w-3xl mb-16 md:mb-24 text-left">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold tracking-widest uppercase text-white/50 mb-6 font-sans">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A8FF78] mr-2 block animate-pulse" />
            Kind Appreciations
          </div>

          <motion.h2
            id="testimonials-main-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-display leading-[110%] tracking-tight text-white mb-6"
          >
            Don't take my <br />
            <span className="bg-gradient-to-r from-[#78FFD6] via-white to-[#A8FF78] bg-clip-text text-transparent italic font-normal">
              word alone
            </span>{" "}
            for it.
          </motion.h2>

          <motion.p
            id="testimonials-sub-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-2xl"
          >
            I measure the success of my designs by the growth, retention, and delight they create for the organizations who trust me.
          </motion.p>
        </div>

        {/* 3 Column / 1 Column Grid */}
        <div id="testimonials-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((testimonial, idx) => (
            <motion.div
              id={`testimonial-card-${testimonial.id}`}
              key={testimonial.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -10 }}
              className="bg-[#0B0D15]/90 border border-white/[0.05] hover:border-[#A8FF78]/30 rounded-[30px] p-8 flex flex-col justify-between transition-all duration-300 shadow-2xl relative"
            >
              {/* Star highlights & quote mark */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#A8FF78] text-[#A8FF78]" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-white/5" />
                </div>

                {/* Review Text */}
                <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-8 italic">
                  "{testimonial.text}"
                </p>
              </div>

              {/* User Bio */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/[0.04]">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/10">
                  <img
                    id={`testimonial-avatar-${testimonial.id}`}
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-white font-bold font-display text-sm tracking-wide">
                    {testimonial.name}
                  </h4>
                  <span className="text-slate-500 text-xs font-semibold block">
                    {testimonial.position}, <span className="text-[#78FFD6]">{testimonial.company}</span>
                  </span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
