import React from "react";
import FadeIn from "./FadeIn";

interface HeroProps {
  onOrderClick: () => void;
}

export default function Hero({ onOrderClick }: HeroProps) {
  return (
    <section id="beranda" className="pt-32 pb-20 px-8">
      <div className="max-w-7xl mx-auto">
        <FadeIn delay={0.1}>
          <div className="mb-12 overflow-hidden">
            <div className="flex whitespace-nowrap gap-12 animate-[marquee_20s_linear_infinite] py-4 border-y border-outline-variant/10">
              <span className="text-primary text-xl font-black italic tracking-widest">Segar Setiap Hari • Rasa Alami • Juice Friend</span>
              <span className="text-primary text-xl font-black italic tracking-widest">Segar Setiap Hari • Rasa Alami • Juice Friend</span>
              <span className="text-primary text-xl font-black italic tracking-widest">Segar Setiap Hari • Rasa Alami • Juice Friend</span>
            </div>
          </div>
        </FadeIn>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeIn delay={0.2}>
            <div>
              <h1 className="text-6xl md:text-7xl font-extrabold text-on-surface leading-[1.1] tracking-tight mb-8">
                Jus Segar &amp; Kopi Berkualitas <span className="text-primary">Setiap Hari</span>
              </h1>
              <p className="text-lg text-on-surface-variant max-w-lg mb-10 leading-relaxed">
                Dibuat dari bahan pilihan dengan rasa alami dan harga terjangkau. Rasakan sensasi kesegaran buah asli dan aroma kopi premium dalam satu tempat.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={onOrderClick}
                  className="bg-secondary-container text-on-secondary-container text-lg font-bold py-4 px-10 rounded-full hover:scale-105 transition-transform duration-300 shadow-lg shadow-primary/10"
                >
                  Pesan Sekarang
                </button>
                <a 
                  href="#menu"
                  className="inline-block border-2 border-primary text-primary text-lg font-bold py-4 px-10 rounded-full hover:bg-primary/5 transition-colors"
                >
                  Lihat Menu
                </a>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="relative">
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-secondary-container/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-primary-container/20 rounded-full blur-3xl"></div>
              <img className="relative w-full h-[500px] object-cover rounded-lg shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500" alt="vibrant cold pressed juices" src="../src/assets/photos/mockup/hero.png"/>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
