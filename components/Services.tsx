import React from 'react';
import { motion } from 'framer-motion';
import { Music2, Disc, Zap, ShieldCheck, Download, ListMusic, PlayCircle } from 'lucide-react';

const packs = [
  {
    icon: <Music2 size={32} />,
    title: "AMAPIANO 101+ (The Trendsetter)",
    description: "Genre yang lagi hype parah. Bassline log drum yang thick, cocok buat start party atau bikin crowd vibing santai tapi groovy. Include: Private Edit & Viral TikTok Remixes."
  },
  {
    icon: <Disc size={32} />,
    title: "EDM BILLBOARD ERA 600+ (Crowd Pleaser)",
    description: "Nostalgia hits 2010-2015 sampe yang fresh. Lagu-lagu yang bikin orang singalong otomatis. Senjata rahasia kalo dancefloor lagi kaku."
  },
  {
    icon: <Zap size={32} />,
    title: "BREAKBEAT 500+ (The Local Hero)",
    description: "Khusus buat lo yang main di venue lokal atau private party yang butuh BPM kenceng. Energy level: High."
  },
  {
    icon: <ShieldCheck size={32} />,
    title: "EDM NO COPYRIGHT (Content Safe)",
    description: "Buat lo yang bikin konten recap event, gym playlist, atau YouTube vlog. Gak perlu takut kena takedown atau mute. Vibe tetep premium."
  }
];

const steps = [
    {
        icon: <Download size={24} />,
        title: "Step 1: Secure Your Spot",
        desc: "Pilih paket yang cocok sama budget & kebutuhan lo. Checkout pake QRIS/Transfer."
    },
    {
        icon: <ListMusic size={24} />,
        title: "Step 2: Instant Access",
        desc: "Cek email detik itu juga. Link G-Drive private bakal langsung masuk."
    },
    {
        icon: <PlayCircle size={24} />,
        title: "Step 3: Plug & Play",
        desc: "Pindahin ke flashdisk atau laptop DJ lo. Folder udah rapi, tinggal gas."
    }
]

export const Services: React.FC = () => {
  return (
    <div className="py-24 bg-befesti-gray">
      <div className="max-w-7xl mx-auto px-6">
        {/* What's Inside */}
        <div className="mb-24">
            <div className="text-center mb-16">
            <h2 className="text-befesti-pink font-bold uppercase tracking-widest mb-3 text-sm">Inside The Bundle</h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold">
                Everything You Need <span className="text-gray-500">To Rock The Floor</span>
            </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {packs.map((pack, index) => (
                <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-befesti-dark p-8 border border-white/5 rounded-xl hover:border-befesti-pink/30 transition-colors"
                >
                <div className="text-befesti-pink mb-4">{pack.icon}</div>
                <h4 className="text-xl font-bold mb-3 font-display">{pack.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{pack.description}</p>
                </motion.div>
            ))}
            </div>
        </div>

        {/* How It Works */}
        <div className="bg-befesti-dark border border-white/5 rounded-2xl p-8 md:p-12">
             <h3 className="text-2xl font-display font-bold mb-10 text-center">How It Works</h3>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 {steps.map((step, i) => (
                     <div key={i} className="flex flex-col items-center text-center relative">
                         {i !== steps.length - 1 && (
                             <div className="hidden md:block absolute top-6 left-1/2 w-full h-[1px] bg-white/10 -z-10"></div>
                         )}
                         <div className="w-12 h-12 bg-befesti-pink/10 rounded-full flex items-center justify-center text-befesti-pink mb-4 border border-befesti-pink/20">
                             {step.icon}
                         </div>
                         <h4 className="font-bold text-lg mb-2">{step.title}</h4>
                         <p className="text-gray-400 text-sm">{step.desc}</p>
                     </div>
                 ))}
             </div>
        </div>
      </div>
    </div>
  );
};