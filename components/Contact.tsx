import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="py-24 bg-befesti-dark relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-befesti-pink/20 to-transparent opacity-20"></div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="bg-black/40 backdrop-blur-sm border border-befesti-pink/50 p-10 md:p-16 rounded-2xl"
        >
            <h2 className="text-[#D1F000] font-bold uppercase tracking-widest mb-4 text-sm animate-pulse">
                ⏳ WAKTU LO GAK BANYAK
            </h2>
            <h3 className="text-4xl md:text-6xl font-display font-bold mb-6">
                SIAPIN FLASHDISK LO.
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Harga promo <strong>Rp 399.000 (Pro Pack)</strong> cuma berlaku sampe jam 23:59 WIB. 
                Besok harga balik normal, lo bakal nyesel karena harus bayar 3x lipat.
            </p>

            <button 
                onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth'})}
                className="group relative inline-flex items-center gap-3 px-10 py-6 bg-befesti-pink text-white font-bold uppercase tracking-widest text-lg hover:bg-pink-600 transition-all rounded-sm shadow-[0_0_40px_rgba(217,4,142,0.6)] hover:shadow-[0_0_60px_rgba(217,4,142,0.8)] hover:scale-105"
            >
                AMBIL DISKON 70% SEKARANG
                <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
            <p className="mt-6 text-sm text-gray-500">
                Garansi Link Lifetime. Sekali bayar, akses selamanya.
            </p>
        </motion.div>
      </div>
    </div>
  );
};