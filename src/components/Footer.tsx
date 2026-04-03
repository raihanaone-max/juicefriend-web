import React from "react";
import FadeIn from "./FadeIn";

export default function Footer() {
  return (
    <footer className="bg-sky-600 dark:bg-sky-900 w-full py-16">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12 font-['Plus_Jakarta_Sans'] text-white">
        <div className="md:col-span-2">
          <FadeIn delay={0.1}>
            <a className="font-black text-white italic tracking-tighter mb-6 block" href="#"><img src="../src/assets/photos/logo/Calm.png" className="w-34" alt="" /></a>
            <p className="text-sky-100/80 max-w-md leading-relaxed">
              Menyediakan pilihan minuman sehat yang menyegarkan untuk menunjang aktivitas harian Anda. Kualitas buah segar dan kopi pilihan adalah janji kami.
            </p>
          </FadeIn>
        </div>
        <div>
          <FadeIn delay={0.2}>
            <h4 className="text-yellow-400 font-bold mb-6">Navigasi</h4>
            <ul className="space-y-4">
              <li><a className="text-sky-100/80 hover:text-white hover:translate-x-1 transition-all block" href="#beranda">Beranda</a></li>
              <li><a className="text-sky-100/80 hover:text-white hover:translate-x-1 transition-all block" href="#menu">Kopi</a></li>
              <li><a className="text-sky-100/80 hover:text-white hover:translate-x-1 transition-all block" href="#jus">Jus</a></li>
              <li><a className="text-sky-100/80 hover:text-white hover:translate-x-1 transition-all block" href="#tentang">Tentang</a></li>
              <li><a className="text-sky-100/80 hover:text-white hover:translate-x-1 transition-all block" href="#kontak">Kontak</a></li>
            </ul>
          </FadeIn>
        </div>
        <div>
          <FadeIn delay={0.3}>
            <h4 className="text-yellow-400 font-bold mb-6">Legalitas</h4>
            <ul className="space-y-4">
              <li><a className="text-sky-100/80 hover:text-white hover:translate-x-1 transition-all block" href="#">Kebijakan Privasi</a></li>
              <li><a className="text-sky-100/80 hover:text-white hover:translate-x-1 transition-all block" href="#">Syarat &amp; Ketentuan</a></li>
            </ul>
          </FadeIn>
        </div>
      </div>
      <FadeIn delay={0.4}>
        <div className="max-w-7xl mx-auto px-8 mt-16 pt-8 border-t border-white/10 text-center">
          <p className="text-sky-100/60 text-sm">
            © 2026 Juice Friend. Segarkan Harimu dengan Penuh Rasa.
          </p>
        </div>
      </FadeIn>
    </footer>
  );
}
