import { motion } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import ContactCTA from "./components/ContactCTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-white text-slate-900 w-full overflow-hidden select-none">
      
      {/* Floating Pill Nav Bar */}
      <Navbar />

      {/* Main Structural Blocks stacked in optimal storytelling order */}
      <main className="w-full">
        {/* Hero Section */}
        <Hero />

        {/* Dynamic Statistics Track */}
        <Stats />

        {/* Detailed Philosophy Biography (About) */}
        <About />

        {/* Services Showcase Panel (Dark Theme Combo) */}
        <Services />

        {/* Selected Projects Showcase */}
        <Projects />

        {/* Client Endorsements Carousel Block (Dark Theme Combo) */}
        <Testimonials />

        {/* Live Client Inquiries / Call Scheduling */}
        <ContactCTA />
      </main>

      {/* Dark Footer with huge transparent name-watermark */}
      <Footer />

    </div>
  );
}
