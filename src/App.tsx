import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MenuSection from "./components/MenuSection";
import JuiceSection from "./components/JuiceSection";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import OrderModal from "./components/OrderModal";
import Lenis from "lenis";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://easings.net
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Handle anchor links for smooth scrolling with lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (anchor && anchor.hash && anchor.hash.startsWith('#') && anchor.origin === window.location.origin) {
        e.preventDefault();
        lenis.scrollTo(anchor.hash, { offset: -80 }); // Offset for navbar
      }
    };

    document.documentElement.addEventListener("click", handleAnchorClick);

    return () => {
      document.documentElement.removeEventListener("click", handleAnchorClick);
      lenis.destroy();
    };
  }, []);

  const handleOrderClick = () => {
    setIsModalOpen(true);
  };

  const handleWhatsAppRedirect = () => {
    window.open(`https://wa.me/6282118900456`, "_blank");
    setIsModalOpen(false);
  };

  return (
    <div className="relative">
      <Navbar onOrderClick={handleOrderClick} />
      
      <Hero onOrderClick={handleOrderClick} />
      
      <MenuSection />

      <JuiceSection />
      
      <About />
      
      <Contact onOrderClick={handleOrderClick} />
      
      <Footer />

      {/* FAB for mobile focus */}
      <button 
        onClick={handleOrderClick}
        className="fixed bottom-8 right-8 bg-secondary-container text-on-secondary-container p-5 rounded-full shadow-2xl md:hidden hover:scale-110 transition-transform active:scale-95 z-50">
        <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_cart</span>
      </button>

      <OrderModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onConfirm={handleWhatsAppRedirect} 
      />
    </div>
  );
}