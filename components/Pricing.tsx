import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
    {
        name: "STARTER DROP",
        price: "179.000",
        original: "499.000",
        desc: "Buat yang cuma butuh suntikan track baru.",
        features: [
            "Amapiano 101+ Pack",
            "EDM No Copyright Pack",
            "Standard Folder Structure"
        ],
        cta: "BELI STARTER PACK",
        link: "http://lynk.id/katero/j2z67mp7o743/checkout",
        highlight: false
    },
    {
        name: "PRO CLUB PACK",
        price: "399.000",
        original: "1.299.000",
        desc: "Best value. Lo dapet library solid buat main 3-4 jam.",
        features: [
            "Everything in Starter",
            "EDM Billboard Era 600+",
            "Breakbeat 500+",
            "BONUS: Quick Pick List (PDF)"
        ],
        cta: "AMBIL PRO PACK SEKARANG",
        link: "http://lynk.id/katero/3o0r3vk7r0gl/checkout",
        highlight: true
    },
    {
        name: "ELITE VIRAL VAULT",
        price: "699.000",
        original: "2.499.000",
        desc: "Buat DJ/EO yang serius invest di library jangka panjang.",
        features: [
            "ALL ACCESS (Starter + Pro)",
            "Unreleased Edits & Mashups",
            "Priority Support (Request)",
            "BONUS: Set List Sheet",
            "BONUS: Energy Flow Guide"
        ],
        cta: "UNLOCK ELITE ACCESS",
        link: "http://lynk.id/katero/yzwx4dm7g3qn/checkout",
        highlight: false
    }
];

export const Pricing: React.FC = () => {
  return (
    <div className="py-24 bg-befesti-dark relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full max-h-[500px] bg-befesti-pink/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
            <h2 className="text-befesti-pink font-bold uppercase tracking-widest mb-3 text-sm">Pricing</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Pilih Senjata Lo
            </h3>
            <p className="text-gray-400">Harga balik normal besok. Jangan sampe nyesel.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {plans.map((plan, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className={`relative p-8 rounded-2xl border ${
                        plan.highlight 
                        ? 'bg-befesti-gray border-befesti-pink shadow-[0_0_30px_rgba(217,4,142,0.2)] md:-mt-8 md:mb-8' 
                        : 'bg-befesti-dark/50 border-white/10'
                    }`}
                >
                    {plan.highlight && (
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#D1F000] text-black text-xs font-bold uppercase px-3 py-1 rounded-full tracking-widest">
                            Most Picked 👑
                        </div>
                    )}
                    
                    <h4 className="text-xl font-bold font-display mb-2">{plan.name}</h4>
                    <p className="text-gray-400 text-xs mb-6 h-8">{plan.desc}</p>
                    
                    <div className="mb-6">
                        <span className="text-gray-500 text-sm line-through block">Rp {plan.original}</span>
                        <div className="flex items-baseline gap-1">
                            <span className="text-sm">Rp</span>
                            <span className={`text-4xl font-bold ${plan.highlight ? 'text-befesti-pink' : 'text-white'}`}>{plan.price}</span>
                        </div>
                    </div>

                    <ul className="space-y-4 mb-8">
                        {plan.features.map((feat, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
                                <Check size={16} className={`shrink-0 mt-0.5 ${feat.startsWith("BONUS") ? "text-[#D1F000]" : "text-white"}`} />
                                <span className={feat.startsWith("BONUS") ? "text-[#D1F000] font-bold" : ""}>{feat.replace("BONUS:", "")}</span>
                            </li>
                        ))}
                    </ul>

                    <a 
                        href={plan.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full py-4 font-bold uppercase tracking-widest text-sm transition-all hover:scale-105 block text-center ${
                        plan.highlight 
                        ? 'bg-befesti-pink text-white hover:bg-pink-600' 
                        : 'bg-white text-black hover:bg-gray-200'
                    }`}>
                        {plan.cta}
                    </a>
                    {plan.highlight && (
                        <p className="text-center text-xs text-befesti-pink mt-3 font-bold">Hemat 70% Hari Ini!</p>
                    )}
                </motion.div>
            ))}
        </div>

        {/* Bonus Stack */}
        <div className="mt-16 bg-gradient-to-r from-befesti-dark to-befesti-gray border border-white/10 p-8 rounded-xl text-center">
            <h3 className="text-lg font-bold mb-4 uppercase tracking-wider">Order Pro/Elite Hari Ini, Kita Kasih "Secret Weapon" Tambahan</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div className="p-4 bg-black/30 rounded">
                    <span className="block text-[#D1F000] font-bold mb-1">🎁 Set List Sheet Template</span>
                    <span className="text-gray-400">Biar lo gak lupa track apa yang udah dimainin.</span>
                </div>
                <div className="p-4 bg-black/30 rounded">
                    <span className="block text-[#D1F000] font-bold mb-1">🎁 Energy Flow Guide</span>
                    <span className="text-gray-400">Panduan milih lagu Opening vs Closing biar set lo dinamis.</span>
                </div>
                <div className="p-4 bg-black/30 rounded">
                    <span className="block text-[#D1F000] font-bold mb-1">🎁 Lifetime Link</span>
                    <span className="text-gray-400">File ilang? Laptop rusak? Link download lo aktif selamanya.</span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};