import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Problem', href: '#problem-solution' },
    { name: 'What\'s Inside', href: '#product' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed w-full z-40 top-10 transition-all duration-300 ${
        isScrolled ? 'bg-befesti-dark/90 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a 
            href="https://www.instagram.com/indoesssence/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-xl md:text-2xl font-display font-bold tracking-tighter hover:text-befesti-pink transition-colors"
        >
          iessence<span className="text-befesti-pink">.</span> <span className="text-xs font-sans font-normal text-gray-400 tracking-normal ml-2 hidden sm:inline-block">DJ SUPPLY</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.href)}
              className="text-sm font-medium uppercase tracking-widest hover:text-befesti-pink transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-befesti-pink transition-all duration-300 group-hover:w-full"></span>
            </button>
          ))}
          <button 
             onClick={() => handleNavClick('#pricing')}
             className="bg-white text-black px-5 py-2 text-sm font-bold uppercase tracking-wider hover:bg-befesti-pink hover:text-white transition-all duration-300"
          >
            Get Bundles
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white hover:text-befesti-pink transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-0 left-0 w-full bg-befesti-dark flex flex-col justify-center items-center space-y-8 z-40 overflow-hidden"
          >
            <button
              className="absolute top-6 right-6 text-white hover:text-befesti-pink"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="text-2xl font-display font-bold uppercase tracking-wider hover:text-befesti-pink transition-colors"
              >
                {link.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};