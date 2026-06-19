import React from 'react';
import { Mic2, Music, Waves } from 'lucide-react';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-2 group ${className}`}>
      <div className="relative">
        <div className="absolute -inset-1 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-turquoise rounded-full blur opacity-40 group-hover:opacity-70 transition duration-1000"></div>
        <div className="relative bg-white p-2 rounded-full shadow-sm">
          <Mic2 className="w-6 h-6 text-brand-purple" />
        </div>
        <div className="absolute -top-1 -right-1">
          <Music className="w-3 h-3 text-brand-pink animate-bounce" />
        </div>
      </div>
      <div className="flex flex-col">
        <span className="font-display font-bold text-xl leading-tight tracking-tight gradient-text">
          Canta con Mie
        </span>
        <div className="flex items-center gap-1 opacity-60">
          <Waves className="w-3 h-3 text-brand-turquoise" />
          <span className="text-[10px] uppercase tracking-widest font-semibold text-slate-500">AI Lyrics</span>
        </div>
      </div>
    </div>
  );
};
