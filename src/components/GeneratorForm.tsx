import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Music, 
  Type as TypeIcon, 
  User, 
  Globe, 
  Settings2, 
  Plus, 
  X, 
  ChevronDown,
  Sparkles,
  Mic
} from 'lucide-react';
import { GeneratorOptions, MusicGenre, EmotionalTone, VoiceType, VoiceAge, Language, TargetAudience, LinguisticRegister, SongStructure, Duration } from '../types';

interface Props {
  onGenerate: (options: GeneratorOptions) => void;
  isLoading: boolean;
}

export const GeneratorForm: React.FC<Props> = ({ onGenerate, isLoading }) => {
  const [options, setOptions] = useState<GeneratorOptions>({
    title: '',
    theme: '',
    inspirationArtist: '',
    genre: 'Pop',
    tone: 'Romantico',
    voiceType: 'Neutra',
    voiceAge: 'Giovane adulto',
    language: 'Italiano',
    target: 'Giovani adulti',
    register: 'Commerciale',
    intensity: 3,
    structure: 'Standard',
    duration: 'Media',
    keywords: [],
    avoidWords: [],
    advanced: {
      rhymes: true,
      catchyChorus: true,
      radioStyle: false,
      tiktokStyle: false,
      morePoetic: false,
      moreCommercial: true,
      addBridge: true,
      strongHook: true,
    }
  });

  const [keywordInput, setKeywordInput] = useState('');
  const [avoidInput, setAvoidInput] = useState('');

  const genres: MusicGenre[] = ['Pop', 'Rock', 'Rap', 'Trap', 'Indie', 'R&B', 'Reggaeton', 'Dance', 'Jazz', 'Classica', 'Urban', 'Soul', 'Elettronica'];
  const tones: EmotionalTone[] = ['Romantico', 'Triste', 'Energico', 'Motivazionale', 'Malinconico', 'Felice', 'Nostalgico', 'Intenso', 'Sensuale'];
  const voiceTypes: VoiceType[] = ['Maschile', 'Femminile', 'Neutra'];
  const voiceAges: VoiceAge[] = ['Adolescente', 'Giovane adulto', 'Adulto', 'Maturo'];
  const languages: Language[] = ['Italiano', 'Inglese', 'Spagnolo', 'Francese'];
  const targets: TargetAudience[] = ['Bambini', 'Teen', 'Giovani adulti', 'Adulti'];
  const registers: LinguisticRegister[] = ['Semplice', 'Poetico', 'Commerciale', 'Urban', 'Elegante'];
  const structures: SongStructure[] = ['Base', 'Standard', 'Completa', 'Personalizzata'];
  const durations: Duration[] = ['Breve', 'Media', 'Lunga'];

  const addKeyword = () => {
    if (keywordInput.trim() && !options.keywords.includes(keywordInput.trim())) {
      setOptions({ ...options, keywords: [...options.keywords, keywordInput.trim()] });
      setKeywordInput('');
    }
  };

  const addAvoidWord = () => {
    if (avoidInput.trim() && !options.avoidWords.includes(avoidInput.trim())) {
      setOptions({ ...options, avoidWords: [...options.avoidWords, avoidInput.trim()] });
      setAvoidInput('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(options);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto px-4 py-12"
    >
      <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-8 md:p-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Main Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-brand-purple mb-2">
              <Music className="w-5 h-5" />
              <h3 className="font-semibold uppercase tracking-wider text-sm">Informazioni Base</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Titolo o Idea del brano</label>
                <input 
                  type="text" 
                  value={options.title}
                  onChange={e => setOptions({...options, title: e.target.value})}
                  placeholder="Es: Una notte d'estate a Roma"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tema del brano</label>
                <input 
                  type="text" 
                  value={options.theme}
                  onChange={e => setOptions({...options, theme: e.target.value})}
                  placeholder="Es: Amore perduto, libertà, viaggio..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Artista di ispirazione</label>
                <input 
                  type="text" 
                  value={options.inspirationArtist}
                  onChange={e => setOptions({...options, inspirationArtist: e.target.value})}
                  placeholder="Es: Coldplay, Taylor Swift, Sfera Ebbasta..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none transition-all"
                />
              </div>
            </div>
          </div>

          {/* Style & Tone */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-brand-pink mb-2">
              <Sparkles className="w-5 h-5" />
              <h3 className="font-semibold uppercase tracking-wider text-sm">Stile & Mood</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Genere</label>
                <select 
                  value={options.genre}
                  onChange={e => setOptions({...options, genre: e.target.value as MusicGenre})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-purple/20 outline-none appearance-none bg-white"
                >
                  {genres.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tono Emotivo</label>
                <select 
                  value={options.tone}
                  onChange={e => setOptions({...options, tone: e.target.value as EmotionalTone})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-purple/20 outline-none appearance-none bg-white"
                >
                  {tones.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Lingua</label>
                <select 
                  value={options.language}
                  onChange={e => setOptions({...options, language: e.target.value as Language})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-purple/20 outline-none appearance-none bg-white"
                >
                  {languages.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Target</label>
                <select 
                  value={options.target}
                  onChange={e => setOptions({...options, target: e.target.value as TargetAudience})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-purple/20 outline-none appearance-none bg-white"
                >
                  {targets.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-slate-100" />

        {/* Voice & Technical */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-brand-blue mb-2">
              <Mic className="w-4 h-4" />
              <h3 className="font-semibold uppercase tracking-wider text-xs">Voce</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Tipo</label>
                <select 
                  value={options.voiceType}
                  onChange={e => setOptions({...options, voiceType: e.target.value as VoiceType})}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
                >
                  {voiceTypes.map(v => <option key={v} value={v}>{v}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Età</label>
                <select 
                  value={options.voiceAge}
                  onChange={e => setOptions({...options, voiceAge: e.target.value as VoiceAge})}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
                >
                  {voiceAges.map(v => <option key={v} value={v}>{v}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-brand-turquoise mb-2">
              <Settings2 className="w-4 h-4" />
              <h3 className="font-semibold uppercase tracking-wider text-xs">Struttura</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Registro</label>
                <select 
                  value={options.register}
                  onChange={e => setOptions({...options, register: e.target.value as LinguisticRegister})}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
                >
                  {registers.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Durata</label>
                <select 
                  value={options.duration}
                  onChange={e => setOptions({...options, duration: e.target.value as Duration})}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
                >
                  {durations.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-brand-purple mb-2">
              <Sparkles className="w-4 h-4" />
              <h3 className="font-semibold uppercase tracking-wider text-xs">Intensità</h3>
            </div>
            <div className="space-y-6 pt-4">
              <input 
                type="range" 
                min="1" 
                max="5" 
                value={options.intensity}
                onChange={e => setOptions({...options, intensity: parseInt(e.target.value)})}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-purple"
              />
              <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                <span>Delicata</span>
                <span>Media</span>
                <span>Esplosiva</span>
              </div>
            </div>
          </div>
        </div>

        {/* Keywords */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <label className="block text-sm font-medium text-slate-700">Parole Chiave</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={keywordInput}
                onChange={e => setKeywordInput(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), addKeyword())}
                placeholder="Aggiungi parola..."
                className="flex-1 px-4 py-2 rounded-xl border border-slate-200 text-sm"
              />
              <button 
                type="button" 
                onClick={addKeyword}
                className="p-2 bg-brand-purple text-white rounded-xl hover:bg-brand-purple/90"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {options.keywords.map(kw => (
                <span key={kw} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-brand-purple/10 text-brand-purple text-xs font-medium">
                  {kw}
                  <button type="button" onClick={() => setOptions({...options, keywords: options.keywords.filter(k => k !== kw)})}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-slate-700">Parole da Evitare</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={avoidInput}
                onChange={e => setAvoidInput(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), addAvoidWord())}
                placeholder="Aggiungi parola..."
                className="flex-1 px-4 py-2 rounded-xl border border-slate-200 text-sm"
              />
              <button 
                type="button" 
                onClick={addAvoidWord}
                className="p-2 bg-slate-400 text-white rounded-xl hover:bg-slate-500"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {options.avoidWords.map(aw => (
                <span key={aw} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-xs font-medium">
                  {aw}
                  <button type="button" onClick={() => setOptions({...options, avoidWords: options.avoidWords.filter(a => a !== aw)})}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Advanced Options */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-slate-700 mb-2">
            <Settings2 className="w-5 h-5" />
            <h3 className="font-semibold uppercase tracking-wider text-sm">Opzioni Avanzate</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(options.advanced).map(([key, val]) => (
              <label key={key} className="flex items-center gap-3 p-4 rounded-2xl border border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors">
                <input 
                  type="checkbox" 
                  checked={val}
                  onChange={() => setOptions({
                    ...options, 
                    advanced: { ...options.advanced, [key]: !val }
                  })}
                  className="w-5 h-5 rounded border-slate-300 text-brand-purple focus:ring-brand-purple"
                />
                <span className="text-sm font-medium text-slate-600 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="pt-8 text-center">
          <button 
            type="submit" 
            disabled={isLoading}
            className={`btn-primary w-full md:w-auto min-w-[280px] relative overflow-hidden group ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-3">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Componendo il tuo brano...</span>
              </div>
            ) : (
              <span className="flex items-center justify-center gap-2">
                Genera Testo
                <Sparkles className="w-5 h-5 group-hover:scale-125 transition-transform" />
              </span>
            )}
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
          </button>
        </div>
      </form>
    </motion.div>
  );
};
