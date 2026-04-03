import React from "react";
import LogoCalm from "../assets/photos/logo/Calm.png";
import { useActiveSection } from "../hooks/useActiveSection";

interface NavbarProps {
  onOrderClick: () => void;
}

export default function Navbar({ onOrderClick }: NavbarProps) {
  const activeSection = useActiveSection(["beranda", "menu", "jus", "tentang", "kontak"]);

  const getLinkClass = (section: string) => {
    const isActive = activeSection === section;
    return `font-bold tracking-tight transition-transform duration-300 hover:scale-105 hover:text-sky-600 pb-1 ${
      isActive
        ? "text-sky-700 dark:text-sky-300 border-b-2 border-sky-500"
        : "text-slate-500 dark:text-slate-400 border-transparent border-b-2"
    }`;
  };

  return (
    <nav className="fixed top-0 w-full z-40 bg-white/80 dark:bg-slate-900/70 glass-nav shadow-sm dark:shadow-none">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 h-20">
        <a href="#beranda" className="flex items-center gap-3">
          <img src={LogoCalm} alt="Juice Friend Logo" className="h-10 w-auto object-contain" />
        </a>
        <div className="hidden md:flex items-center gap-8">
          <a href="#beranda" className={getLinkClass("beranda")}>Beranda</a>
          <a href="#menu" className={getLinkClass("menu")}>Kopi</a>
          <a href="#jus" className={getLinkClass("jus")}>Jus</a>
          <a href="#tentang" className={getLinkClass("tentang")}>Tentang</a>
          <a href="#kontak" className={getLinkClass("kontak")}>Kontak</a>
        </div>
        <button 
          onClick={onOrderClick}
          className="bg-secondary-container text-on-secondary-container font-bold py-2.5 px-6 rounded-full hover:scale-105 transition-transform duration-300 active:scale-95"
        >
          Pesan Sekarang
        </button>
      </div>
    </nav>
  );
}
