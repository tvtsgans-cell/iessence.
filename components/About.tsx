import React from 'react';
import { motion } from 'framer-motion';
import { XCircle, CheckCircle } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="py-24 bg-befesti-dark relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-red-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Problem */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-red-500 font-bold uppercase tracking-widest mb-4 text-sm">The Struggle is Real</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold mb-8">
            JUJUR AJA, NYIAPIN SET ITU <span className="text-gray-400 italic">EXHAUSTING.</span>
          </h3>
          <p className="text-gray-300 leading-relaxed text-lg mb-8">
            Bentar lagi <i>peak season</i> & New Year events. Lo yakin library lo udah cukup kuat buat nge-handle crowd 4 jam nonstop?
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="bg-red-500/5 border border-red-500/10 p-6 rounded-xl">
                  <XCircle className="text-red-500 mb-4" />
                  <p className="text-gray-400 text-sm">Bingung milih lagu pas <strong>crowd mulai bosen</strong> dan vibe turun.</p>
              </div>
              <div className="bg-red-500/5 border border-red-500/10 p-6 rounded-xl">
                  <XCircle className="text-red-500 mb-4" />
                  <p className="text-gray-400 text-sm"><strong>Panic attack</strong> karena transisi gak nyambung dan library berantakan.</p>
              </div>
              <div className="bg-red-500/5 border border-red-500/10 p-6 rounded-xl">
                  <XCircle className="text-red-500 mb-4" />
                  <p className="text-gray-400 text-sm">Buang waktu berjam-jam download, ujungnya <strong>file corrupt</strong> atau low-res.</p>
              </div>
          </div>
          
          <div className="mt-12 inline-block border-b border-gray-600 pb-1 text-gray-500 italic">
            Stop ngeribetin diri sendiri. Work smarter, not harder.
          </div>
        </motion.div>

        {/* Solution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-befesti-gray border border-white/5 p-8 md:p-12 rounded-2xl overflow-hidden"
        >
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-befesti-pink to-befesti-purple"></div>
           
           <h2 className="text-befesti-pink font-bold uppercase tracking-widest mb-4 text-sm">The Solution</h2>
           <h3 className="text-2xl md:text-4xl font-display font-bold mb-6">
             BUKAN SEKADAR FOLDER LAGU. <br />
             INI "CHEAT SHEET" BUAT CROWD CONTROL.
           </h3>
           <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
             Kita gak cuma ngasih lo file MP3. Kita ngasih lo <strong>Set List Strategy</strong>.
             Setiap bundle disusun berdasarkan <i>Energy Flow</i>. Mau lo main di <strong>Warm-up session</strong>, <strong>Peak Hour</strong>, atau <strong>After Party</strong>, track-nya udah dikelompokin. Lo tinggal <i>drag-and-drop</i>, fokus lo tinggal baca crowd.
           </p>

            <div className="flex justify-center">
                <CheckCircle className="text-[#D1F000] w-12 h-12" />
            </div>
        </motion.div>
      </div>
    </div>
  );
};