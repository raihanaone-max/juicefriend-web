import React from "react";
import FadeIn from "./FadeIn";

interface ContactProps {
  onOrderClick: () => void;
}

export default function Contact({ onOrderClick }: ContactProps) {
  return (
    <section className="py-24 bg-surface-container-low px-8" id="kontak">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <FadeIn delay={0.1}>
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-on-surface mb-8">Kontak Kami</h2>
              <p className="text-lg text-on-surface-variant mb-12">Punya pertanyaan atau ingin melakukan pesanan? Hubungi kami melalui saluran di bawah ini.</p>
              <div className="space-y-8">
                <div className="flex items-center gap-6 group cursor-pointer" onClick={onOrderClick}>
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-3xl">chat</span>
                  </div>
                  <div>
                    <p className="text-sm font-label text-on-surface-variant uppercase tracking-widest font-bold">WhatsApp</p>
                    <p className="text-xl font-bold">+62 821-1890-0456</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-3xl">map</span>
                  </div>
                  <div>
                    <p className="text-sm font-label text-on-surface-variant uppercase tracking-widest font-bold">tempat</p>
                    <p className="text-xl font-bold">SMKN 3 Kendal</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-3xl">mail</span>
                  </div>
                  <div>
                    <p className="text-sm font-label text-on-surface-variant uppercase tracking-widest font-bold">Email</p>
                    <p className="text-xl font-bold">juicefriend@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
          
          {/* Direct WhatsApp Button Block */}
          <FadeIn delay={0.2} className="h-full">
            <div className="bg-surface-container-lowest flex flex-col justify-center items-center text-center p-10 md:p-12 rounded-lg shadow-xl shadow-primary/5 h-full">
                <span className="material-symbols-outlined text-7xl text-[#25D366] mb-6">chat</span>
                <h3 className="text-2xl font-bold text-on-surface mb-4">Pesan Lebih Cepat!</h3>
                <p className="text-on-surface-variant mb-8">
                  Klik tombol di bawah untuk langsung terhubung dengan admin kami melalui WhatsApp.
                </p>
                <button 
                  onClick={onOrderClick}
                  className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white text-lg font-bold py-4 rounded-full transition-colors shadow-lg shadow-[#25D366]/20 flex justify-center items-center gap-2"
                >
                  <span className="material-symbols-outlined">chat</span> Hubungi Via WhatsApp
                </button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
