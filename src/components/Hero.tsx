import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

interface HeroProps {
  onStartJourney: () => void;
}

export default function Hero({ onStartJourney }: HeroProps) {
  return (
    <div
      className="relative w-full h-screen flex flex-col justify-between items-center text-center px-6 py-12 overflow-hidden bg-black select-none"
      id="hero-wrapper"
    >
      {/* Cinematic Background Video with vivid color enhancement filters */}
      <video
        className="absolute inset-0 w-full h-full object-cover pointer-events-none transition-transform duration-1000"
        style={{ filter: "saturate(1.45) contrast(1.18) brightness(1.08)" }}
        autoPlay
        muted
        loop
        playsInline
        referrerPolicy="no-referrer"
        id="hero-background-video"
      >
        <source
          src="https://flow-content.google/video/3256da93-6609-4118-9423-3083f2693ef1?Expires=1782349150&KeyName=labs-flow-prod-cdn-key&Signature=0oPWvL31gVN3M7CppaSEr54rcwY"
          type="video/mp4"
        />
      </video>

      {/* Glass Overlay with smooth contrast - transparent in the center to show video in full color */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/10 to-black/80 z-10 pointer-events-none" />

      {/* Header Bar */}
      <header className="relative w-full max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 z-20" id="hero-header">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gold/10 border border-gold/40 flex items-center justify-center shadow-[0_0_10px_rgba(212,165,116,0.15)]">
            <span className="text-gold font-black font-display text-base">PV</span>
          </div>
          <span className="font-display font-black text-lg tracking-widest text-white uppercase">
            PIZZAVAN
          </span>
        </div>

        {/* Dynamic Navigation Menu that blends with the background video */}
        <nav className="flex items-center gap-1 p-1 rounded-full border border-white/5 bg-black/10 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.3)]" id="hero-nav-menu">
          {[
            { label: "Origen", target: "section-timeline-1" },
            { label: "Preparación", target: "section-timeline-2" },
            { label: "Horneado", target: "section-timeline-3" },
            { label: "Experiencia", target: "section-timeline-4" }
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => {
                const el = document.getElementById(item.target);
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="px-4 py-1.5 rounded-full text-[11px] font-bold tracking-widest uppercase text-white/70 hover:text-white hover:bg-white/5 transition-all duration-300 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Centered Hero Content */}
      <div className="relative my-auto z-20 flex flex-col items-center justify-center max-w-4xl" id="hero-main-content">
        {/* PIZZAVAN Title with Cabinet Grotesque 900 */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-black font-display tracking-tight text-white select-none leading-none mb-10 relative drop-shadow-[0_8px_32px_rgba(0,0,0,0.9)]"
          id="hero-brand-title"
        >
          PIZZAVAN
          {/* Subtle gold halo behind title */}
          <div className="absolute -inset-x-20 top-1/2 -translate-y-1/2 h-20 bg-gold/10 blur-[80px] rounded-full pointer-events-none" />
        </motion.h1>

        {/* Button placed directly under the title with Liquid Glass Blur style */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          onClick={onStartJourney}
          className="px-10 py-5 rounded-xl border border-gold/30 bg-black/20 backdrop-blur-md text-gold hover:text-white hover:border-gold hover:bg-gold/10 font-black uppercase text-sm tracking-widest transition-all duration-300 shadow-[0_0_30px_rgba(212,165,116,0.1)] hover:shadow-[0_0_40px_rgba(212,165,116,0.35)] flex items-center gap-2.5 cursor-pointer"
          id="hero-cta-button"
        >
          QUIERO MI PIZZA
          <ChevronDown className="w-4 h-4 text-current animate-bounce" />
        </motion.button>
      </div>

      {/* Footer spacer for perfect layout balance */}
      <div className="relative w-full z-20 h-10 pointer-events-none" />
    </div>
  );
}
