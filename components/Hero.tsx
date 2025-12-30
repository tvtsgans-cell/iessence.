import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Check } from 'lucide-react';

const Firework = ({ delay = 0, x = 0, y = 0, color = "bg-yellow-400" }: { delay?: number, x?: number, y?: number, color?: string }) => {
  return (
    <div className="absolute top-1/2 left-1/2 w-0 h-0 pointer-events-none" style={{ transform: `translate(${x}px, ${y}px)` }}>
      {[...Array(12)].map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
            animate={{ 
              opacity: [0, 1, 0], 
              scale: [0, 1, 0],
              x: Math.cos(angle) * 40, 
              y: Math.sin(angle) * 40 
            }}
            transition={{ 
              duration: 1.2, 
              delay: delay,
              repeat: Infinity, 
              repeatDelay: 1.5,
              ease: "easeOut" 
            }}
            className={`absolute w-1 h-1 rounded-full ${color}`}
          />
        );
      })}
    </div>
  );
};

export const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 200]);

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center pt-32 md:pt-24 overflow-hidden bg-befesti-dark">
      {/* Video Background & Overlay */}
      <div className="absolute top-0 left-0 w-full h-full z-0">
          <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover opacity-80"
          >
              <source src="https://cdn.prod.website-files.com/689c3e0aeddce2fea8074571%2F68b5aa4b13a96e1a80701cdb_BeFesti%20At%20the%20Beach%20Clip-transcode.mp4" type="video/mp4" />
          </video>
          {/* Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40"></div>
          {/* Texture Blend */}
          <div className="absolute inset-0 bg-befesti-dark/20 mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Copy */}
        <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left relative"
        >
          {/* Firework Badge */}
          <div className="relative inline-block mb-10 group select-none">
              {/* Fireworks */}
              <Firework x={-50} y={-10} color="bg-[#D1F000]" delay={0} />
              <Firework x={50} y={-20} color="bg-befesti-pink" delay={0.6} />
              <Firework x={0} y={-40} color="bg-cyan-400" delay={0.3} />
              
              <div className="relative z-10 bg-black/60 backdrop-blur-md border border-[#D1F000]/50 rounded-full px-6 py-2 shadow-[0_0_25px_rgba(209,240,0,0.3)] hover:scale-105 transition-transform">
                  <span className="text-[#D1F000] text-xs md:text-sm font-bold uppercase tracking-widest flex items-center gap-2 text-shadow-sm">
                      ✨ New Year Ready ✨
                  </span>
              </div>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold leading-none mb-6 tracking-tight">
            MASTER THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              CROWD CONTROL.
            </span>
          </h1>

          <h2 className="text-xl md:text-2xl text-gray-200 font-medium mb-6 font-display tracking-wide">
              PREMIUM DJ LIBRARY & CURATED SETS.
          </h2>
          
          <p className="max-w-xl mx-auto lg:mx-0 text-gray-400 text-base md:text-lg leading-relaxed mb-8">
            Stop guessing, start performing. Get instant access to <span className="text-white font-bold">1200+ Tracks</span> (Amapiano, EDM, Breakbeat) curated by energy level. The secret weapon for unforgettable sets.
          </p>

          <div className="flex flex-col gap-3 mb-10 max-w-md mx-auto lg:mx-0">
              {[
                  "Pro-Curated: Logic-based tracklists, not random dumps.",
                  "High Fidelity Audio: 320kbps MP3s, club-system ready.",
                  "Instant Confidence: Focus on the crowd, not the digging."
              ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 text-left">
                      <div className="bg-befesti-pink rounded-full p-1 mt-1 shrink-0">
                          <Check size={12} className="text-white stroke-[3px]" />
                      </div>
                      <span className="text-gray-300 text-sm md:text-base">{item}</span>
                  </div>
              ))}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
             <button 
               onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth'})} 
               className="px-8 py-5 bg-befesti-pink text-white font-bold uppercase tracking-wider hover:bg-pink-600 transition-all duration-300 hover:scale-105 shadow-[0_0_30px_rgba(217,4,142,0.5)] border border-befesti-pink/50"
             >
               GET FULL ACCESS NOW
               <span className="block text-[10px] font-normal normal-case opacity-90 mt-1 tracking-normal">Instant delivery via Email / Google Drive</span>
             </button>
          </div>
        </motion.div>

        {/* Right: Mockup */}
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
        >
            <div className="relative z-10 bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl p-4 shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
                {/* Mockup UI Window */}
                <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                    <div className="ml-4 text-xs text-gray-400 font-mono">iessence Drive - PRO PACK</div>
                </div>
                {/* Folders */}
                <div className="space-y-3 font-mono text-sm">
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded border border-white/5 hover:bg-white/10 transition-colors">
                        <span className="text-befesti-pink">📁</span>
                        <span className="text-gray-200">01 - Amapiano 101+ [Warm Up]</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded border border-white/5 hover:bg-white/10 transition-colors">
                        <span className="text-befesti-pink">📁</span>
                        <span className="text-gray-200">02 - EDM Billboard Hits [Peak Hour]</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded border border-white/5 hover:bg-white/10 transition-colors">
                        <span className="text-befesti-pink">📁</span>
                        <span className="text-gray-200">03 - Breakbeat 500+ [After Party]</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded border border-white/5 hover:bg-white/10 transition-colors">
                        <span className="text-befesti-pink">📁</span>
                        <span className="text-gray-200">04 - No Copyright [Content Safe]</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-[#D1F000]/10 rounded border border-[#D1F000]/20">
                        <span className="text-[#D1F000]">📄</span>
                        <span className="text-[#D1F000]">BONUS - Energy Flow Guide.pdf</span>
                    </div>
                </div>
            </div>
        </motion.div>
      </div>
    </div>
  );
};