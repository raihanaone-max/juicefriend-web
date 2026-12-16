import React from "react";
import FadeIn from "./FadeIn";
import JuiceMockup from "../assets/photos/mockup/Juice.png";

export default function JuiceSection() {
  return (
    <section className="py-24 px-8 overflow-hidden bg-surface-container" id="jus">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-on-surface mb-4">Varian Jus Segar</h2>
            <div className="h-1.5 w-24 bg-secondary-container mx-auto rounded-full"></div>
            <p className="mt-8 text-xl text-on-surface-variant max-w-2xl mx-auto">
              Nantikan kesegaran alami dari buah asli pilihan kami yang segera hadir.
            </p>
          </div>
        </FadeIn>

        <div className="relative max-w-4xl mx-auto rounded-3xl shadow-2xl">
          <FadeIn delay={0.2} direction="up">
            <div className="relative overflow-hidden rounded-3xl">
              <div className="absolute inset-0 bg-black/60 z-10 flex flex-col items-center justify-center rounded-3xl backdrop-blur-sm p-4">
                <span className="bg-white text-black font-black px-6 md:px-10 py-4 md:py-6 rounded-2xl text-3xl md:text-5xl -rotate-6 border-4 md:border-8 border-black text-center shadow-xl">
                  SEGERA DATANG
                </span>
                <p className="text-white/90 mt-8 text-lg md:text-2xl font-bold tracking-widest text-center uppercase">Sedang diracik sempurna untuk Anda</p>
              </div>
              <img 
                src={JuiceMockup} 
                alt="Juice Mockup Coming Soon" 
                className="w-full max-h-[400px] md:max-h-[500px] object-cover object-center opacity-80"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
