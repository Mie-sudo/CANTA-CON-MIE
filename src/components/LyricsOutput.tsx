import React from 'react';
import { motion } from 'motion/react';
import { Copy, RefreshCw, Sparkles, Maximize2, Minimize2, Download, Check } from 'lucide-react';
import { SongLyrics } from '../types';

interface Props {
  lyrics: SongLyrics;
  onRegenerate: () => void;
  onImproveChorus: () => void;
}

export const LyricsOutput: React.FC<Props> = ({ lyrics, onRegenerate, onImproveChorus }) => {
  const [copied, setCopied] = React.useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(lyrics.fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto px-4 py-12"
    >
      <div className="glass-card rounded-3xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-brand-purple/10 via-brand-pink/10 to-brand-blue/10 p-8 border-b border-white/20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-3xl font-display font-bold text-slate-800 mb-2">{lyrics.title}</h2>
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <Sparkles className="w-4 h-4 text-brand-pink" />
                <span>Testo generato con AI</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={copyToClipboard}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all text-sm font-medium"
              >
                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copiato!' : 'Copia'}
              </button>
              <button 
                onClick={onRegenerate}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all text-sm font-medium"
              >
                <RefreshCw className="w-4 h-4" />
                Rigenera
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 md:p-12 bg-white/40">
          <div className="max-w-2xl mx-auto space-y-12">
            {lyrics.intro && (
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-purple/60">Intro</span>
                <p className="text-slate-600 italic leading-relaxed whitespace-pre-wrap">{lyrics.intro}</p>
              </div>
            )}

            {lyrics.verses.map((verse, i) => (
              <React.Fragment key={i}>
                <div className="space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-blue/60">Strofa {i + 1}</span>
                  <p className="text-slate-800 text-lg leading-relaxed whitespace-pre-wrap">{verse}</p>
                </div>
                
                {i === 0 && (
                  <motion.div 
                    initial={{ scale: 0.98 }}
                    whileInView={{ scale: 1 }}
                    className="p-8 rounded-2xl bg-gradient-to-br from-brand-purple/5 to-brand-pink/5 border border-brand-purple/10 relative"
                  >
                    <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-1 h-12 bg-brand-pink rounded-full"></div>
                    <div className="space-y-3">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-pink">Ritornello</span>
                      <p className="text-brand-purple text-xl font-medium leading-relaxed whitespace-pre-wrap">
                        {lyrics.chorus}
                      </p>
                    </div>
                  </motion.div>
                )}
              </React.Fragment>
            ))}

            {lyrics.bridge && (
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-turquoise/60">Bridge</span>
                <p className="text-slate-700 text-lg leading-relaxed whitespace-pre-wrap">{lyrics.bridge}</p>
              </div>
            )}

            {lyrics.outro && (
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Finale</span>
                <p className="text-slate-500 italic leading-relaxed whitespace-pre-wrap">{lyrics.outro}</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-center gap-4">
          <button 
            onClick={onImproveChorus}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-brand-pink/10 text-brand-pink hover:bg-brand-pink/20 transition-all text-sm font-bold"
          >
            <Sparkles className="w-4 h-4" />
            Migliora Ritornello
          </button>
          <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-brand-blue/10 text-brand-blue hover:bg-brand-blue/20 transition-all text-sm font-bold">
            <Maximize2 className="w-4 h-4" />
            Espandi
          </button>
          <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-slate-200 text-slate-600 hover:bg-slate-300 transition-all text-sm font-bold">
            <Download className="w-4 h-4" />
            Scarica PDF
          </button>
        </div>
      </div>
    </motion.div>
  );
};
