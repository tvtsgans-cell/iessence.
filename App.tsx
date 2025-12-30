import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About'; // Problem & Solution
import { Services } from './components/Services'; // What's Inside & How It Works
import { Portfolio } from './components/Portfolio'; // Social Proof
import { Pricing } from './components/Pricing'; // New Pricing Section
import { FAQ } from './components/FAQ'; // New FAQ Section
import { Contact } from './components/Contact'; // Final CTA
import { Footer } from './components/Footer';
import { PromoModal } from './components/PromoModal';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 32, seconds: 10 });
  const [isPromoOpen, setIsPromoOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Show promo modal after 3.5 seconds
    const timer = setTimeout(() => {
        setIsPromoOpen(true);
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-befesti-dark min-h-screen text-white font-sans selection:bg-befesti-pink selection:text-white overflow-x-hidden">
      {/* Noise Texture Overlay */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 mix-blend-overlay" 
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 
        }}
      ></div>

      {/* Promo Modal */}
      <PromoModal isOpen={isPromoOpen} onClose={() => setIsPromoOpen(false)} />

      {/* Sticky Countdown Bar */}
      <div className="fixed top-0 w-full bg-[#D1F000] text-black z-[60] py-2 px-4 text-center font-bold text-xs md:text-sm uppercase tracking-wider flex justify-center items-center gap-2">
        <span>⚠️ LAST CALL: Promo New Year Starter Cuma Sampai 23:59 WIB.</span>
        <span className="bg-black text-[#D1F000] px-2 py-0.5 rounded font-mono">
          {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
        </span>
      </div>

      <div className="mt-10"> {/* Offset for sticky bar */}
        <Navbar />
        <main>
          <section id="hero">
            <Hero />
          </section>
          <section id="social-proof">
            <Portfolio />
          </section>
          <section id="problem-solution">
            <About />
          </section>
          <section id="product">
            <Services />
          </section>
          <section id="pricing">
            <Pricing />
          </section>
          <section id="faq">
            <FAQ />
          </section>
          <section id="final-cta">
            <Contact />
          </section>
        </main>
        <Footer />
      </div>

      {/* Mobile Sticky CTA */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-befesti-dark/95 backdrop-blur-md border-t border-white/10 p-4 z-50 flex items-center justify-between">
        <div className="text-xs font-mono text-[#D1F000]">
          Diskon 70% Ends in {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}
        </div>
        <button 
          onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth'})}
          className="bg-befesti-pink text-white px-4 py-2 font-bold uppercase text-xs tracking-wider rounded-sm"
        >
          AMBIL PRO PACK
        </button>
      </div>
    </div>
  );
}

export default App;