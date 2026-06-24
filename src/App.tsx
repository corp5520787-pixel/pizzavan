import { useState } from "react";
import Hero from "./components/Hero";
import Timeline from "./components/Timeline";
import OrderModal from "./components/OrderModal";

export default function App() {
  const [isOrderOpen, setIsOrderOpen] = useState(false);

  const startJourney = () => {
    const timelineEl = document.getElementById("timeline-scroller");
    if (timelineEl) {
      timelineEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-gold/30 selection:text-white overflow-x-hidden" id="app-root">
      {/* Cinematic Hero Header Block */}
      <Hero onStartJourney={startJourney} />

      {/* Vertical Animated Timeline Scroller */}
      <Timeline onOpenOrder={() => setIsOrderOpen(true)} />

      {/* Interactive Liquid Glass Order & Tracker Customizer */}
      <OrderModal isOpen={isOrderOpen} onClose={() => setIsOrderOpen(false)} />
    </div>
  );
}

