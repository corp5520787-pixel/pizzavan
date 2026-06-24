import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import { Sparkles, Play, Volume2, VolumeX } from "lucide-react";
import { TimelineSectionData } from "../types";

interface TimelineProps {
  onOpenOrder: () => void;
}

const SECTIONS_DATA: TimelineSectionData[] = [
  {
    id: 1,
    number: "01",
    title: "El Origen.",
    subtitle: "Ingredientes Seleccionados",
    descriptionLines: [
      "Ingredientes seleccionados.",
      "Directo de Italia.",
      "Calidad suprema."
    ],
    videoUrl: "https://flow-content.google/video/7f2f8d98-9cd4-4fff-9c08-b09bde02a9ef?Expires=1782348991&KeyName=labs-flow-prod-cdn-key&Signature=8vTqosBAcW5qW90pn6B1bTh3Mqo"
  },
  {
    id: 2,
    number: "02",
    title: "La Preparación.",
    subtitle: "Paciencia y Maestría",
    descriptionLines: [
      "72 horas de fermentación.",
      "Técnica artesanal.",
      "Paciencia pura."
    ],
    videoUrl: "https://flow-content.google/video/0790e74d-18d2-476d-8594-730b1f6d7876?Expires=1782349156&KeyName=labs-flow-prod-cdn-key&Signature=3t7UR9PQ5_eqQoW4d-UqgaqbH4M"
  },
  {
    id: 3,
    number: "03",
    title: "El Horneado.",
    subtitle: "Cocción Relámpago",
    descriptionLines: [
      "450°C. Horno de leña.",
      "Cocción perfecta.",
      "90 segundos."
    ],
    videoUrl: "https://flow-content.google/video/6e80913f-b9f8-491e-9905-c95217afdbab?Expires=1782348966&KeyName=labs-flow-prod-cdn-key&Signature=oVqP73eiWnsI_5h19RN1MQzU_p0"
  },
  {
    id: 4,
    number: "04",
    title: "La Experiencia.",
    subtitle: "Mesa Imperial",
    descriptionLines: [
      "Cada mordida.",
      "Increíble.",
      "Única.",
      "Tuya."
    ],
    videoUrl: "https://flow-content.google/video/82352ed8-8198-4162-be73-37289a476d03?Expires=1782349185&KeyName=labs-flow-prod-cdn-key&Signature=g96WeF-10662vnrOac4qloxOoa4"
  }
];

export default function Timeline({ onOpenOrder }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(1);
  const [mutedVideos, setMutedVideos] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true,
  });

  // Track scroll within the timeline container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Update percentages & detect active section cleanly
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const progress = Math.max(0, Math.min(latest, 1));
    setScrollProgress(progress);

    // Calculate active section based on standard 4 quadrants
    if (progress <= 0.25) {
      setActiveSection(1);
    } else if (progress <= 0.5) {
      setActiveSection(2);
    } else if (progress <= 0.75) {
      setActiveSection(3);
    } else {
      setActiveSection(4);
    }
  });

  // Exact formula specified in user request:
  // stroke-dasharray: 1000; stroke-dashoffset: 1000 - (scrollProgress * 1000);
  const strokeDashoffset = 1000 - scrollProgress * 1000;

  const toggleMute = (sectionId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setMutedVideos(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-black min-h-[400vh]"
      style={{ scrollSnapType: "y mandatory" }}
      id="timeline-scroller"
    >
      {/* 2. TIMELINE SVG LINE (Fixed central on desktop, fixed left-aligned on mobile) */}
      {/* Background guide line */}
      <div
        className="fixed top-0 bottom-0 z-20 pointer-events-none transition-all duration-500 left-[20px] md:left-1/2 md:-translate-x-1/2 w-[2px] bg-white/5"
        style={{ opacity: scrollProgress > 0.01 ? 1 : 0 }}
        id="bg-timeline-line"
      />

      {/* Active drawing SVG path */}
      <div
        className="fixed top-0 bottom-0 z-30 pointer-events-none transition-all duration-500 left-[20px] md:left-1/2 md:-translate-x-1/2 w-[4px] h-full"
        style={{ opacity: scrollProgress > 0.01 ? 1 : 0 }}
        id="active-timeline-svg-container"
      >
        <svg className="w-full h-full overflow-visible" fill="none">
          <path
            d="M 2 0 L 2 2000"
            stroke="#D4A574"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="1000"
            style={{ strokeDashoffset }}
            className="transition-all duration-75 ease-out"
          />
        </svg>
      </div>

      {/* 3. FIXED SCROLL DOT (Punto en la línea) */}
      {/* Standard desktop / mobile shifting dot at top: 50% */}
      <div
        className="fixed top-1/2 -translate-y-1/2 z-30 pointer-events-none transition-all duration-500 left-[20px] md:left-1/2 -translate-x-1/2"
        style={{ opacity: scrollProgress > 0.01 ? 1 : 0 }}
        id="fixed-scrolling-dot"
      >
        {/* Glow effect outer ring */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -inset-4 rounded-full bg-gold/20 blur-md pointer-events-none"
        />

        {/* Central golden dot */}
        <motion.div
          animate={{
            scale: activeSection ? 1.15 : 1,
            boxShadow: "0 0 20px #D4A574, 0 0 40px rgba(212, 165, 116, 0.5)",
          }}
          transition={{ duration: 0.3 }}
          className="w-[18px] h-[18px] rounded-full bg-gold border-2 border-black relative flex items-center justify-center"
        >
          {/* Inner core */}
          <div className="w-1.5 h-1.5 rounded-full bg-white" />
        </motion.div>
      </div>

      {/* 4. FOUR FULLSCREEN SECTIONS */}
      {SECTIONS_DATA.map((section, idx) => {
        const isEven = idx % 2 === 1;
        const isCurrent = activeSection === section.id;

        return (
          <section
            key={section.id}
            className="relative min-h-screen w-full flex items-center justify-center overflow-hidden py-20 px-6 sm:px-12 md:px-20 lg:px-32 border-b border-white/5 scroll-snap-align-start"
            style={{ scrollSnapAlign: "start" }}
            id={`section-timeline-${section.id}`}
          >
            {/* Background Big Section Numbers with scroll opacity */}
            <div
              className="absolute pointer-events-none select-none font-display font-black text-[12rem] sm:text-[18rem] md:text-[24rem] text-white/5 transition-opacity duration-1000 bottom-5 right-5 md:bottom-10 md:right-10 leading-none"
              style={{
                opacity: isCurrent ? 0.08 : 0.02,
              }}
              id={`bg-number-${section.id}`}
            >
              {section.number}
            </div>

            {/* Content Grid */}
            <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 lg:gap-24 items-center z-10">
              
              {/* VIDEO PANEL - Alternating position based on Section Index */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`relative w-full aspect-video md:aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 group shadow-[0_15px_50px_rgba(0,0,0,0.8)] ${
                  isEven ? "md:order-2" : "md:order-1"
                }`}
                id={`video-container-${section.id}`}
              >
                {/* Overlay layer */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 z-10" />

                {/* Video elements */}
                <video
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  autoPlay
                  muted
                  loop
                  playsInline
                  id={`video-element-${section.id}`}
                >
                  <source src={section.videoUrl} type="video/mp4" />
                </video>

                {/* Section details on video */}
                <div className="absolute bottom-5 left-5 z-20">
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold tracking-widest bg-gold/90 text-black uppercase">
                    {section.subtitle}
                  </span>
                </div>
              </motion.div>

              {/* GLASS CARD TEXTS PANEL */}
              <motion.div
                initial={{
                  opacity: 0,
                  x: isEven ? -40 : 40,
                }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-150px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`w-full ${isEven ? "md:order-1" : "md:order-2"}`}
                id={`text-container-${section.id}`}
              >
                <div
                  className={`liquid-glass rounded-3xl p-8 md:p-[60px] w-full max-w-[500px] shadow-[0_15px_35px_rgba(0,0,0,0.5)] relative ${
                    isEven ? "md:mr-auto" : "md:ml-auto"
                  }`}
                  id={`glass-card-${section.id}`}
                >
                  {/* Neon Line Accent */}
                  <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

                  {/* Number */}
                  <span className="font-mono text-sm tracking-widest text-gold font-bold block mb-4">
                    // FACOTR {section.number}
                  </span>

                  {/* Title */}
                  <h3 className="text-4xl md:text-5xl font-black font-display tracking-tight text-white mb-6">
                    {section.title}
                  </h3>

                  {/* Apple-style ultra-concise descriptions (3-4 words per line, power words) */}
                  <div className="space-y-2 mb-8" id={`copy-lines-${section.id}`}>
                    {section.descriptionLines.map((line, lIdx) => (
                      <p
                        key={lIdx}
                        className="text-white/80 text-lg md:text-xl font-medium tracking-tight"
                      >
                        {line}
                      </p>
                    ))}
                  </div>

                  {/* Custom interactions or CTAs inside the section */}
                  {section.id === 4 ? (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={onOpenOrder}
                      className="group w-full py-4 rounded-xl bg-gradient-to-r from-gold to-gold/90 hover:from-white hover:to-white text-black font-extrabold uppercase text-xs tracking-widest transition-all duration-300 shadow-[0_4px_25px_rgba(212,165,116,0.25)] hover:shadow-[0_4px_30px_rgba(255,255,255,0.3)] flex items-center justify-center gap-2 cursor-pointer"
                      id="timeline-cta-order"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-black group-hover:animate-spin" /> Ordena ahora
                    </motion.button>
                  ) : (
                    <div className="text-xs text-white/30 tracking-widest uppercase flex items-center gap-1.5 font-semibold">
                      <span className="w-1 h-1 rounded-full bg-gold" /> Desliza para avanzar
                    </div>
                  )}
                </div>
              </motion.div>

            </div>
          </section>
        );
      })}
    </div>
  );
}
