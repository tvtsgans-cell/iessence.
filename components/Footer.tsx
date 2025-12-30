import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-12 border-t border-white/10 text-center md:text-left">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Brand */}
          <div className="text-center md:text-left">
             <a 
                href="https://www.instagram.com/indoesssence/"
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-2xl font-display font-bold tracking-tighter hover:text-befesti-pink transition-colors block mb-2"
             >
              iessence<span className="text-befesti-pink">.</span> DJ SUPPLY
            </a>
            <p className="text-gray-500 text-xs">
              Part of iessence Event Production.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-6 text-xs text-gray-500">
              <a href="#" className="hover:text-white transition-colors">Contact Support</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <span className="hidden md:inline">|</span>
              <span>Disclaimer: Digital Product. Non-refundable due to nature of product.</span>
          </div>

          <div className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} iessence B.V.
          </div>
      </div>
    </footer>
  );
};