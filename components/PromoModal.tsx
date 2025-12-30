import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, Tag } from 'lucide-react';

interface PromoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PromoModal: React.FC<PromoModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const code = "NEWYEARNEWSET";

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 px-4">
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="relative w-full max-w-md bg-[#0a0a0a] border border-[#D1F000] rounded-xl p-8 shadow-[0_0_50px_rgba(209,240,0,0.2)] text-center overflow-hidden"
            >
                 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-befesti-pink to-[#D1F000]"></div>

                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
                >
                    <X size={24} />
                </button>

                <div className="relative z-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-[#D1F000]/10 rounded-full mb-6 text-[#D1F000] border border-[#D1F000]/20">
                        <Tag size={32} />
                    </div>

                    <h3 className="text-2xl font-display font-bold text-white mb-2 uppercase">
                        Flash Sale Alert!
                    </h3>
                    <p className="text-befesti-pink font-bold uppercase tracking-widest text-xs mb-4">
                        First 10 Buyers Only
                    </p>
                    
                    <p className="text-gray-300 text-sm mb-8 leading-relaxed px-4">
                        AMBIL SEKARANG DAPAT TAMBAHAN POTONGAN SAAT CO.
                    </p>

                    <div 
                        onClick={handleCopy}
                        className="bg-white/5 border border-dashed border-gray-600 hover:border-[#D1F000] rounded-lg p-4 mb-4 cursor-pointer hover:bg-white/10 transition-all group relative"
                    >
                        <p className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Voucher Code</p>
                        <div className="flex items-center justify-center gap-3">
                            <code className="text-2xl font-mono font-bold text-white tracking-widest">
                                {code}
                            </code>
                            <div className="text-[#D1F000]">
                                {copied ? <Check size={20} /> : <Copy size={20} />}
                            </div>
                        </div>
                        {copied && (
                             <motion.span 
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-[#D1F000] font-bold"
                             >
                                Copied to clipboard!
                             </motion.span>
                        )}
                    </div>

                    {/* Instruction Text */}
                    <div className="flex items-center justify-center gap-2 mb-6">
                         <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                         <p className="text-[10px] md:text-xs text-gray-500 uppercase tracking-widest">
                             Simpan code dan masukkan saat pembayaran
                         </p>
                         <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                    </div>

                    <button
                        onClick={onClose}
                        className="w-full bg-[#D1F000] text-black font-bold py-4 uppercase tracking-widest hover:bg-[#b8d200] transition-colors rounded-sm text-sm"
                    >
                        Use Code Now
                    </button>
                </div>
            </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};