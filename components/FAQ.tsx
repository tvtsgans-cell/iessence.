import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
    {
        q: "Ini file-nya format apa? Support semua alat DJ?",
        a: "Format MP3 High Quality (320kbps). Support di Rekordbox, Serato, Traktor, Virtual DJ, bahkan diputer di HP biasa pun aman."
    },
    {
        q: "Cara bayarnya gimana?",
        a: "Gampang. Bisa QRIS (Gopay, OVO, ShopeePay, BCA Mobile), Virtual Account, atau Transfer Bank. Konfirmasi otomatis by system."
    },
    {
        q: "Kalau download gagal gimana?",
        a: "Santai, tim support kita standby. Kalau link error, kita kirim link baru personal ke lo. Garansi file bisa diakses 100%."
    },
    {
        q: "Aman buat pemula?",
        a: "Justru ini ngebantu banget buat pemula biar gak salah pilih lagu. Lo tinggal ikutin folder mood-nya aja."
    }
];

export const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <div className="py-24 bg-befesti-gray">
            <div className="max-w-3xl mx-auto px-6">
                <h2 className="text-center text-3xl font-display font-bold mb-12">Yang Sering Ditanyain</h2>
                
                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <div key={i} className="border border-white/10 rounded-lg overflow-hidden bg-befesti-dark">
                            <button 
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="w-full flex justify-between items-center p-6 text-left hover:bg-white/5 transition-colors"
                            >
                                <span className="font-bold text-gray-200">{faq.q}</span>
                                <ChevronDown 
                                    className={`text-befesti-pink transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`} 
                                />
                            </button>
                            <AnimatePresence>
                                {openIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="p-6 pt-0 text-gray-400 text-sm leading-relaxed border-t border-white/5">
                                            {faq.a}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};