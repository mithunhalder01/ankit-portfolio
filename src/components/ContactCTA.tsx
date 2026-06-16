import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Send, CheckCircle2, Sparkles, PhoneCall } from "lucide-react";

export default function ContactCTA() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "UI/UX Design",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      return;
    }
    setLoading(true);
    
    // Simulate premium speedy API handler proxy
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-white py-24 md:py-32 px-6 md:px-16 lg:px-24 overflow-hidden border-t border-slate-100"
    >
      {/* Background glowing gradients */}
      <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-[#78FFD6]/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-[#A8FF78]/10 blur-[140px] pointer-events-none animate-pulse duration-[6000ms]" />

      <div className="max-w-4xl mx-auto z-10 relative">
        <div id="contact-wrapper" className="text-center mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-black/5 border border-black/10 text-[10px] font-bold tracking-widest uppercase text-black/50 mb-6 font-sans">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A8FF78] mr-2 block animate-pulse" />
            Let's Collaborate
          </div>

          <h2
            id="contact-main-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-display leading-[105%] tracking-tight text-slate-950 mb-6"
          >
            Have an idea? <br />
            <span className="bg-gradient-to-r from-[#111111] via-slate-700 to-[#111111] bg-clip-text text-transparent">
              Let's create something amazing together.
            </span>
          </h2>

          <p id="contact-subheading-text" className="text-slate-500 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            Book a strategy session with me today. We'll audit your existing metrics, sketch core layouts, and map out a premium growth-driven visual redesign.
          </p>

          {/* Glowing Ripple effect CTA Calendar Button */}
          <div className="mt-8 flex justify-center">
            <motion.a
              id="cta-schedule-call-btn"
              href="https://calendly.com"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.98 }}
              className="relative group bg-slate-950 text-white font-bold px-10 py-5 rounded-full flex items-center gap-2.5 shadow-2xl hover:shadow-cyan-150 transition-all cursor-pointer overflow-hidden"
            >
              {/* Ripple animation layout back */}
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#A8FF78] to-[#78FFD6] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
              <PhoneCall className="w-5 h-5 text-[#78FFD6] group-hover:text-slate-950 transition-colors" />
              <span className="group-hover:text-slate-950 transition-colors">Schedule Call on Calendly</span>
              <Sparkles className="w-4 h-4 text-[#A8FF78] group-hover:text-slate-950 transition-colors absolute right-4 top-4 opacity-0 group-hover:opacity-100 animate-spin" />
            </motion.a>
          </div>
        </div>

        {/* Dynamic Interactive Input Client Inquiry Form Card */}
        <motion.div
          id="contact-form-card"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-slate-50/70 border border-slate-200/80 rounded-3xl p-8 md:p-12 shadow-2xl relative glow-card backdrop-blur-md"
        >
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                id="inquiry-form"
                key="contact-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 text-left"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label id="lbl-name" className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
                      Your Name *
                    </label>
                    <input
                      id="input-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ankit"
                      className="w-full px-5 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label id="lbl-email" className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
                      Work Email *
                    </label>
                    <input
                      id="input-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="kartikkumar7500770667@gmail.com"
                      className="w-full px-5 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label id="lbl-project" className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
                    What are we designing?
                  </label>
                  <select
                    id="select-project"
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full px-5 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent cursor-pointer transition-all"
                  >
                    <option value="UI/UX Design">UI/UX Design (Mobile/Web)</option>
                    <option value="SaaS Platform">SaaS Platform Design</option>
                    <option value="Web Development">Bespoke Web Development</option>
                    <option value="Creative Illustration">Identity & Creative Illustration</option>
                  </select>
                </div>

                <div>
                  <label id="lbl-message" className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
                    Brief Project Details *
                  </label>
                  <textarea
                    id="textarea-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your current bottleneck, budget goals, or launching deadlines..."
                    className="w-full px-5 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all"
                  />
                </div>

                <div className="pt-2">
                  <motion.button
                    id="submit-inquiry-btn"
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-slate-950 hover:bg-slate-900 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-lg disabled:opacity-50 select-none transition-all"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin"></span>
                        Transmitting Brief...
                      </span>
                    ) : (
                      <>
                        Send Secure Inquiry
                        <Send className="w-4 h-4 ml-0.5" />
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                id="contact-success-msg"
                key="success-form"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center flex flex-col items-center justify-center space-y-6"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500 flex items-center justify-center text-emerald-500 mb-2 animate-bounce">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                
                <h3 className="text-2xl font-bold font-display text-slate-900">
                  Inquiry Transmitted Successfully!
                </h3>
                
                <p className="text-slate-500 text-sm max-w-sm">
                  Thank you for reaching out, <b>{formData.name}</b>. I have received your request for <b>{formData.projectType}</b>. I will analyze your parameters and write back within 12 business hours.
                </p>

                <button
                  id="reset-form-btn"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", projectType: "UI/UX Design", message: "" });
                  }}
                  className="px-6 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer transition-colors"
                >
                  Send another message
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
