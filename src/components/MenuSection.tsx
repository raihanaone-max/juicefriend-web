import React, { useEffect, useRef } from "react";
import FadeIn from "./FadeIn";
import { MENU_ITEMS } from "../data";
import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";

function TypewriterText({ text, className }: { text: string; className?: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const displayText = useTransform(rounded, (latest) => text.slice(0, latest));
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      animate(count, text.length, {
        type: "tween",
        duration: 2, // 2 seconds typing
        ease: "linear",
      });
    }
  }, [isInView, count, text.length]);

  return (
    <h2 ref={ref} className={className}>
      <motion.span>{displayText}</motion.span>
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
        className="inline-block ml-1 font-light"
      >
        |
      </motion.span>
    </h2>
  );
}

export default function MenuSection() {
  return (
    <>
      {/* Typography Highlight */}
      <FadeIn>
        <div className="w-full bg-primary py-12 liquid-gradient">
          <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8">
            <span className="text-white text-5xl md:text-7xl font-black tracking-tighter">Segar</span>
            <span className="text-secondary-container text-5xl md:text-7xl font-black tracking-tighter">•</span>
            <span className="text-white text-5xl md:text-7xl font-black tracking-tighter">Sehat</span>
            <span className="text-secondary-container text-5xl md:text-7xl font-black tracking-tighter">•</span>
            <span className="text-white text-5xl md:text-7xl font-black tracking-tighter">Berkualitas</span>
          </div>
        </div>
      </FadeIn>

      {/* Menu Section */}
      <section className="py-24 bg-surface-container-low px-8" id="menu">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-black text-on-surface mb-4">Menu Favorit Kami</h2>
              <div className="h-1.5 w-24 bg-secondary-container mx-auto rounded-full"></div>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MENU_ITEMS.map((item, idx) => {
              const isJus = item.category === "jus";
              return (
                <FadeIn key={idx} delay={idx * 0.1}>
                  <div className={`bg-surface-container-lowest p-6 rounded-lg transition-all duration-300 group relative h-full ${isJus ? "opacity-75 cursor-not-allowed" : "hover:translate-y-[-8px]"}`}>
                    <div className="mb-6 overflow-hidden rounded-lg relative">
                      {isJus && (
                        <div className="absolute inset-0 bg-black/40 z-10 flex items-center justify-center rounded-lg">
                          <span className="bg-white text-black font-black px-4 py-2 rounded-lg text-lg rotate-12 border-2 border-black">SEGERA DATANG</span>
                        </div>
                      )}
                      <img className={`w-full h-64 object-contain ${!isJus ? "group-hover:scale-110" : ""} transition-transform duration-500`} alt={item.name} src={item.image}/>
                    </div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-2xl font-bold text-on-surface">{item.name}</h3>
                      {item.tag && !isJus && (
                        <span className="bg-tertiary-container text-on-tertiary-container text-sm font-bold px-3 py-1 rounded-full">{item.tag}</span>
                      )}
                    </div>
                    <p className="text-primary font-bold text-xl font-label">
                      {isJus ? (
                        <span className="line-through text-gray-500">{item.originalPrice}</span>
                      ) : (
                        item.price
                      )}
                    </p>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* Typography Banner */}
      <FadeIn>
        <div className="bg-secondary-container py-16 text-center overflow-hidden min-h-[160px] flex items-center justify-center">
          <TypewriterText 
            text="Dibuat Segar Setiap Hari Untuk Anda" 
            className="text-3xl md:text-5xl font-black text-on-secondary-container uppercase tracking-widest italic"
          />
        </div>
      </FadeIn>
    </>
  );
}
