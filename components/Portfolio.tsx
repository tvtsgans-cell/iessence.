import React from 'react';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';

const testimonials = [
  {
    name: "Dimas",
    role: "Club DJ",
    quote: "Jujur ngebantu banget pas last minute gig. Folder structure-nya rapi, gak pusing nyari track pas lagi chaos."
  },
  {
    name: "Sarah",
    role: "Lifestyle Creator",
    quote: "Buat content creator kayak gue, pack No Copyright-nya life saver sih. Aman, vibe tetep dapet."
  },
  {
    name: "Raka",
    role: "Event Organizer",
    quote: "Gue kira isinya lagu pasaran, ternyata banyak hidden gems Amapiano yang proper. Worth every penny."
  }
];

export const Portfolio: React.FC = () => {
  return (
    <div className="py-12 bg-befesti-gray border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 items-start bg-befesti-dark/50 p-6 rounded-lg border border-white/5"
            >
              <div className="bg-befesti-pink/20 p-2 rounded-full shrink-0">
                <User size={20} className="text-befesti-pink" />
              </div>
              <div>
                <p className="text-gray-300 text-sm leading-relaxed italic mb-3">"{t.quote}"</p>
                <div className="font-bold text-white text-sm">{t.name}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8 text-gray-500 text-xs uppercase tracking-[0.2em]">
            Trusted by 500+ Local DJs & Creators
        </div>
      </div>
    </div>
  );
};