import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Check, ShoppingBag, Flame, Clock, Sparkles, ChefHat, Truck } from "lucide-react";
import { PizzaTopping } from "../types";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PREMIUM_TOPPINGS: PizzaTopping[] = [
  { id: "marzano", name: "Tomate San Marzano D.O.P.", price: 2.5, category: "sauce", icon: "🍅" },
  { id: "bufala", name: "Mozzarella de Búfala Campana", price: 3.5, category: "cheese", icon: "🧀" },
  { id: "burrata", name: "Burrata Cremosa Fresca", price: 4.5, category: "cheese", icon: "🥛" },
  { id: "prosciutto", name: "Prosciutto di Parma Crujiente", price: 4.0, category: "meat", icon: "🍖" },
  { id: "truffle", name: "Aceite de Trufa Blanca", price: 5.0, category: "finishing", icon: "✨" },
  { id: "gold", name: "Laminillas de Oro Comestible 24K", price: 9.5, category: "finishing", icon: "🌟" },
  { id: "basil", name: "Albahaca Orgánica Fresca", price: 1.5, category: "veg", icon: "🌿" },
];

export default function OrderModal({ isOpen, onClose }: OrderModalProps) {
  const [selectedToppings, setSelectedToppings] = useState<string[]>(["marzano", "bufala", "basil"]);
  const [size, setSize] = useState<"standard" | "imperial">("standard");
  const [step, setStep] = useState<"customize" | "cooking" | "complete">("customize");
  const [cookingProgress, setCookingProgress] = useState(0);
  const [cookingStep, setCookingStep] = useState(0);

  const basePrice = size === "standard" ? 18 : 26;
  const toppingsPrice = selectedToppings.reduce((total, id) => {
    const topping = PREMIUM_TOPPINGS.find((t) => t.id === id);
    return total + (topping ? topping.price : 0);
  }, 0);
  const totalPrice = basePrice + toppingsPrice;

  const toggleTopping = (id: string) => {
    setSelectedToppings((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Cooking Simulation Tracker
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (step === "cooking") {
      setCookingProgress(0);
      setCookingStep(0);
      interval = setInterval(() => {
        setCookingProgress((prev) => {
          const next = prev + 1;
          if (next >= 100) {
            clearInterval(interval);
            setTimeout(() => setStep("complete"), 800);
            return 100;
          }
          // Change cooking stage subtitle description based on progress
          if (next === 25) setCookingStep(1);
          if (next === 50) setCookingStep(2);
          if (next === 75) setCookingStep(3);
          return next;
        });
      }, 80); // ~8 seconds total simulation
    }
    return () => clearInterval(interval);
  }, [step]);

  const getCookingStatusLabel = () => {
    switch (cookingStep) {
      case 0:
        return { title: "Masa en Gravedad Cero", desc: "Fermentando la masa artesanal por 72 horas..." };
      case 1:
        return { title: "Estirado Manual", desc: "Dándole forma con técnica napolitana pura..." };
      case 2:
        return { title: "Horneado de Leña Extremo", desc: "Cocinando a 450°C en 90 segundos..." };
      case 3:
        return { title: "Toque Dorado Final", desc: "Agregando tus ingredientes premium..." };
      default:
        return { title: "Preparando", desc: "Elaborando tu obra maestra gastronómica..." };
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-xl"
            id="modal-backdrop"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-black/90 p-6 md:p-8 shadow-[0_0_50px_rgba(212,165,116,0.15)] liquid-glass text-white z-10"
            id="order-modal-content"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full border border-white/10 hover:border-gold/50 text-white/70 hover:text-white transition-colors duration-200"
              aria-label="Cerrar modal"
              id="close-modal-btn"
            >
              <X className="w-5 h-5" />
            </button>

            {step === "customize" && (
              <div id="customize-step">
                <div className="mb-6 flex items-center gap-2">
                  <span className="text-xs font-semibold tracking-wider text-gold uppercase flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-gold animate-pulse" /> PIZZAVAN Imperial
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-black font-display tracking-tight text-white mb-2">
                  Diseña Tu Experiencia
                </h2>
                <p className="text-white/60 text-sm md:text-base max-w-md mb-8">
                  Cada pizza es una obra maestra elaborada al momento con ingredientes italianos de denominación de origen certificada.
                </p>

                {/* Size Selector */}
                <div className="mb-8" id="size-selector">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-3">Tamaño</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setSize("standard")}
                      className={`p-4 rounded-xl border text-left transition-all duration-300 ${
                        size === "standard"
                          ? "border-gold bg-gold/10 shadow-[0_0_15px_rgba(212,165,116,0.1)]"
                          : "border-white/10 bg-white/5 hover:border-white/25"
                      }`}
                      id="size-standard"
                    >
                      <div className="font-bold text-white">Estándar (33cm)</div>
                      <div className="text-xs text-white/50">Ideal para compartir o disfrute personal.</div>
                      <div className="text-gold font-bold mt-2">$18.00</div>
                    </button>
                    <button
                      onClick={() => setSize("imperial")}
                      className={`p-4 rounded-xl border text-left transition-all duration-300 ${
                        size === "imperial"
                          ? "border-gold bg-gold/10 shadow-[0_0_15px_rgba(212,165,116,0.1)]"
                          : "border-white/10 bg-white/5 hover:border-white/25"
                      }`}
                      id="size-imperial"
                    >
                      <div className="font-bold text-white flex items-center gap-1.5">
                        Imperial (45cm) <Sparkles className="w-3.5 h-3.5 text-gold" />
                      </div>
                      <div className="text-xs text-white/50">Tamaño majestuoso, masa ultra fina.</div>
                      <div className="text-gold font-bold mt-2">$26.00</div>
                    </button>
                  </div>
                </div>

                {/* Toppings Selector */}
                <div className="mb-8" id="toppings-selector">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-3">
                    Ingredientes Gourmet Adicionales
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[180px] overflow-y-auto pr-1">
                    {PREMIUM_TOPPINGS.map((topping) => {
                      const isSelected = selectedToppings.includes(topping.id);
                      return (
                        <button
                          key={topping.id}
                          onClick={() => toggleTopping(topping.id)}
                          className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all duration-200 ${
                            isSelected
                              ? "border-gold/60 bg-gold/5"
                              : "border-white/5 bg-white/5 hover:border-white/15"
                          }`}
                          id={`topping-${topping.id}`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="text-xl">{topping.icon}</span>
                            <div>
                              <div className="text-sm font-semibold text-white">{topping.name}</div>
                              <div className="text-xs text-white/40">Gourmet Selecto</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono text-gold">+${topping.price.toFixed(2)}</span>
                            <div
                              className={`w-4 h-4 rounded flex items-center justify-center border transition-all ${
                                isSelected
                                  ? "bg-gold border-gold text-black"
                                  : "border-white/25 bg-transparent"
                              }`}
                            >
                              {isSelected && <Check className="w-3 h-3 stroke-[3px]" />}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Footer total and checkout */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10" id="customize-footer">
                  <div>
                    <div className="text-xs text-white/40 uppercase tracking-wider">Monto Total Estimado</div>
                    <div className="text-3xl font-black font-display text-white">
                      ${totalPrice.toFixed(2)}
                    </div>
                  </div>
                  <button
                    onClick={() => setStep("cooking")}
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gold text-black font-extrabold hover:bg-white transition-all duration-300 shadow-[0_4px_20px_rgba(212,165,116,0.3)] hover:shadow-[0_4px_30px_rgba(255,255,255,0.4)] flex items-center justify-center gap-2 text-sm uppercase tracking-wider cursor-pointer"
                    id="submit-order-btn"
                  >
                    <ShoppingBag className="w-4 h-4 stroke-[2.5px]" /> Iniciar Preparación
                  </button>
                </div>
              </div>
            )}

            {step === "cooking" && (
              <div className="text-center py-8" id="cooking-step">
                <div className="relative w-32 h-32 mx-auto mb-8">
                  {/* Outer spinning ring */}
                  <div className="absolute inset-0 rounded-full border-2 border-gold/20" />
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-transparent border-t-gold"
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                  />

                  {/* Icon centered based on progress */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <AnimatePresence mode="wait">
                      {cookingStep === 0 && (
                        <motion.div
                          key="dough"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                        >
                          <Sparkles className="w-10 h-10 text-gold animate-pulse" />
                        </motion.div>
                      )}
                      {cookingStep === 1 && (
                        <motion.div
                          key="stretching"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                        >
                          <ChefHat className="w-10 h-10 text-gold" />
                        </motion.div>
                      )}
                      {cookingStep === 2 && (
                        <motion.div
                          key="oven"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                        >
                          <Flame className="w-10 h-10 text-brandred animate-bounce" />
                        </motion.div>
                      )}
                      {cookingStep === 3 && (
                        <motion.div
                          key="finishing"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                        >
                          <Clock className="w-10 h-10 text-gold animate-spin" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="text-xs uppercase tracking-widest text-gold font-bold mb-1">
                  Paso {cookingStep + 1} de 4
                </div>
                <h3 className="text-2xl font-black font-display text-white mb-2 tracking-tight">
                  {getCookingStatusLabel().title}
                </h3>
                <p className="text-white/60 text-sm max-w-sm mx-auto mb-8">
                  {getCookingStatusLabel().desc}
                </p>

                {/* Progress bar container */}
                <div className="w-full max-w-md mx-auto bg-white/10 h-1.5 rounded-full overflow-hidden mb-2">
                  <motion.div
                    className="bg-gold h-full rounded-full"
                    style={{ width: `${cookingProgress}%` }}
                  />
                </div>
                <div className="text-xs font-mono text-white/40">{cookingProgress}% completado</div>
              </div>
            )}

            {step === "complete" && (
              <div className="text-center py-8" id="complete-step">
                <div className="w-20 h-20 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(212,165,116,0.15)]">
                  <Truck className="w-10 h-10 text-gold" />
                </div>
                <h3 className="text-3xl font-black font-display text-white tracking-tight mb-2">
                  ¡Pedido en Camino!
                </h3>
                <p className="text-white/60 text-sm max-w-sm mx-auto mb-8">
                  Tu pizza premium ha salido del horno de leña de PIZZAVAN. Se dirige a tu ubicación en velocidad warp.
                </p>

                {/* Mock receipt card */}
                <div className="max-w-md mx-auto p-5 rounded-2xl border border-white/5 bg-white/5 text-left mb-8 liquid-glass">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs text-white/40">Orden #PV-2026</span>
                    <span className="text-xs font-mono text-gold font-semibold">Listo en 12 mins</span>
                  </div>
                  <div className="border-b border-white/5 pb-3 mb-3">
                    <div className="font-semibold text-sm flex justify-between">
                      <span>PIZZAVAN Pizza {size === "standard" ? "Estándar" : "Imperial"}</span>
                      <span>${basePrice.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="space-y-1 mb-4">
                    {selectedToppings.map((id) => {
                      const t = PREMIUM_TOPPINGS.find((top) => top.id === id);
                      if (!t) return null;
                      return (
                        <div key={id} className="text-xs text-white/60 flex justify-between">
                          <span>+ {t.name}</span>
                          <span>+${t.price.toFixed(2)}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-white/5 font-bold">
                    <span className="text-sm">Monto Total Pago</span>
                    <span className="text-base text-gold font-display font-black">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="flex gap-4 max-w-md mx-auto">
                  <button
                    onClick={() => {
                      setStep("customize");
                      setCookingProgress(0);
                      setCookingStep(0);
                    }}
                    className="flex-1 py-3.5 rounded-xl border border-white/10 hover:border-gold/40 hover:text-gold text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer"
                    id="order-again-btn"
                  >
                    Nueva Orden
                  </button>
                  <button
                    onClick={onClose}
                    className="flex-1 py-3.5 rounded-xl bg-gold text-black text-xs font-black uppercase tracking-wider hover:bg-white transition-all duration-300 shadow-[0_4px_15px_rgba(212,165,116,0.2)] cursor-pointer"
                    id="finish-order-btn"
                  >
                    Seguir Navegando
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
