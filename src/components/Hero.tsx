import React from 'react';
import { motion } from 'motion/react';
import { Music, Sparkles, ArrowRight } from 'lucide-react';

export const Hero: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  return (
    <section className="relative min-h-[70vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-brand-purple/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-turquoise/10 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-sm border border-brand-purple/10 text-brand-purple text-sm font-medium mb-8">
          <Sparkles className="w-4 h-4" />
          <span>L'intelligenza artificiale al servizio della tua creatività</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6 leading-tight">
          Ogni canzone nasce da <br />
          <span className="gradient-text">un'emozione</span>
        </h1>

        <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Trasforma le tue idee in musica in pochi secondi. Crea testi originali, 
          emozionali e pronti per essere cantati.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={onStart}
            className="btn-primary flex items-center gap-2 group"
          >
            Crea il tuo testo
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <div className="flex items-center gap-4 text-slate-400">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                  <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
            <span className="text-sm font-medium">+1000 brani generati</span>
          </div>
        </div>
      </motion.div>

      {/* Musical Elements Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-32 flex items-end justify-center gap-1 opacity-20 pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="w-1 bg-brand-purple rounded-t-full"
            animate={{ height: [20, Math.random() * 80 + 20, 20] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.05 }}
          />
        ))}
      </div>
    </section>
  );
};
