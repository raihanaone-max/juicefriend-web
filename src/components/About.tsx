import React from "react";
import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section className="py-24 px-8 overflow-hidden" id="tentang">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="w-full lg:w-1/2 relative">
            <FadeIn direction="left">
              <div className="absolute inset-0 bg-primary/10 rounded-xl -rotate-3 scale-105"></div>
              <img className="relative z-10 w-full h-[600px] object-cover rounded-xl shadow-xl" alt="kitchen preparation" src="../src/assets/photos/mockup/TypoGraphy.png"/>
            </FadeIn>
          </div>
          <div className="w-full lg:w-1/2">
            <FadeIn delay={0.2} direction="right">
              <h2 className="text-4xl md:text-5xl font-black text-on-surface mb-8">Tentang Juice Friend</h2>
              <p className="text-xl text-on-surface-variant leading-relaxed mb-8">
                Juice Friend menyediakan minuman jus segar dan kopi berkualitas tinggi yang diracik khusus untuk memenuhi kebutuhan gaya hidup sehat Anda. Kami percaya bahwa kesehatan bermula dari apa yang Anda konsumsi setiap hari.
              </p>
              <p className="text-xl text-on-surface-variant leading-relaxed mb-10">
                Setiap gelas jus kami menggunakan 100% buah asli tanpa pemanis buatan berlebih, dan biji kopi kami dipilih dari petani lokal terbaik untuk memastikan setiap tegukan memberikan energi positif bagi hari Anda.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-4xl font-black text-primary mb-2">100%</p>
                  <p className="text-on-surface-variant font-bold">Bahan Alami</p>
                </div>
                
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
