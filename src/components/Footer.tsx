import { motion } from "motion/react";
import { Linkedin, Figma, Instagram, ArrowUp, Send, Heart } from "lucide-react";

export default function Footer() {
  const handleScrollTo = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="relative w-full bg-[#04050A] text-slate-400 py-16 md:py-24 px-6 md:px-16 lg:px-24 overflow-hidden border-t border-white/[0.05]"
    >
      {/* Huge transparent background watermark branding */}
      <div className="absolute bottom-[-10%] left-1/2 transform -translate-x-1/2 w-full max-w-7xl select-none pointer-events-none text-center leading-none">
        <h2 className="font-display font-black text-[12vw] tracking-tighter text-white opacity-[0.03]">
          ANKIT
        </h2>
      </div>

      <div className="max-w-7xl mx-auto z-10 relative">
        <div id="footer-top-grid" className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/[0.05]">
          
          {/* Left Column: Coordinates */}
          <div id="footer-col-left" className="md:col-span-6 flex flex-col space-y-6">
            <a
              id="footer-logo"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo("#hero");
              }}
              className="text-white font-bold text-sm tracking-tighter hover:text-[#A8FF78] transition-colors uppercase"
            >
              ANKIT.DESIGN
            </a>

            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Crafting fluid web interfaces, modular user architectures, and bespoke brand aesthetics that redefine digital commerce.
            </p>

            <div className="space-y-3.5 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase font-mono text-slate-500">Email:</span>
                <a href="mailto:hello@ankit.design" className="text-white hover:text-[#78FFD6] transition-colors">
                  hello@ankit.design
                </a>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase font-mono text-slate-500">Phone:</span>
                <span className="text-white">+91 98765 43210</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs uppercase font-mono text-slate-500">Studio:</span>
                <span className="text-white">New Delhi, India</span>
              </div>
            </div>

            {/* Social linkages rounded buttons */}
            <div className="flex items-center gap-3">
              <a
                id="footer-social-linkedin"
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 hover:border-[#78FFD6]/50 text-white/70 hover:text-[#78FFD6] flex items-center justify-center transition-all duration-300"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                id="footer-social-instagram"
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 hover:border-[#78FFD6]/50 text-white/70 hover:text-[#78FFD6] flex items-center justify-center transition-all duration-300"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                id="footer-social-figma"
                href="https://figma.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 hover:border-[#78FFD6]/50 text-white/70 hover:text-[#78FFD6] flex items-center justify-center transition-all duration-300"
                title="Figma"
              >
                <Figma className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Quick Links list */}
          <div id="footer-col-right" className="md:col-span-6 grid grid-cols-2 gap-8 md:justify-items-end">
            <div>
              <h4 className="text-white font-bold font-display text-sm uppercase tracking-widest mb-6">Explore</h4>
              <ul className="space-y-4 text-sm font-semibold">
                <li>
                  <a
                    href="#about"
                    onClick={(e) => { e.preventDefault(); handleScrollTo("#about"); }}
                    className="hover:text-white hover:underline decoration-[#78FFD6] transition-colors"
                  >
                    About Bio
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => { e.preventDefault(); handleScrollTo("#services"); }}
                    className="hover:text-white hover:underline decoration-[#78FFD6] transition-colors"
                  >
                    Core Services
                  </a>
                </li>
                <li>
                  <a
                    href="#projects"
                    onClick={(e) => { e.preventDefault(); handleScrollTo("#projects"); }}
                    className="hover:text-white hover:underline decoration-[#78FFD6] transition-colors"
                  >
                    Featured Projects
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold font-display text-sm uppercase tracking-widest mb-6">Inquiries</h4>
              <ul className="space-y-4 text-sm font-semibold">
                <li>
                  <a
                    href="#testimonials"
                    onClick={(e) => { e.preventDefault(); handleScrollTo("#testimonials"); }}
                    className="hover:text-white hover:underline decoration-[#78FFD6] transition-colors"
                  >
                    Testimonials
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => { e.preventDefault(); handleScrollTo("#contact"); }}
                    className="hover:text-white hover:underline decoration-[#78FFD6] transition-colors"
                  >
                    Live Contact
                  </a>
                </li>
                <li>
                  <a
                    href="https://calendly.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#78FFD6] hover:text-white hover:underline transition-colors block"
                  >
                    Book Call Now
                  </a>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom copyright alignment */}
        <div id="footer-bottom-bar" className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-slate-500 font-medium">
          <div className="flex items-center gap-1.5 flex-wrap justify-center text-center">
            <span>© {currentYear} ANKIT.design. All Rights Reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1 justify-center">
              Developed by{" "}
              <a
                href="https://mithunhalder01.github.io/portfolio/"
                target="_blank"
                rel="noreferrer"
                className="text-[#78FFD6] hover:underline hover:text-white font-semibold transition-colors"
              >
                Mithun
              </a>
            </span>
          </div>

          {/* Quick Back to Top button */}
          <button
            id="back-to-top-btn"
            type="button"
            onClick={() => handleScrollTo("#hero")}
            className="group px-4 py-2 border border-white/10 hover:border-[#78FFD6] bg-white/5 rounded-full text-white font-bold hover:text-[#78FFD6] flex items-center gap-1.5 transition-all text-xs cursor-pointer select-none"
          >
            Back to Top
            <ArrowUp className="w-3.5 h-3.5 transform group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
