export type MusicGenre = 
  | 'Pop' | 'Rock' | 'Rap' | 'Trap' | 'Indie' | 'R&B' | 'Reggaeton' 
  | 'Dance' | 'Jazz' | 'Classica' | 'Urban' | 'Soul' | 'Elettronica';

export type EmotionalTone = 
  | 'Romantico' | 'Triste' | 'Energico' | 'Motivazionale' 
  | 'Malinconico' | 'Felice' | 'Nostalgico' | 'Intenso' | 'Sensuale';

export type VoiceType = 'Maschile' | 'Femminile' | 'Neutra';
export type VoiceAge = 'Adolescente' | 'Giovane adulto' | 'Adulto' | 'Maturo';
export type Language = 'Italiano' | 'Inglese' | 'Spagnolo' | 'Francese';
export type TargetAudience = 'Bambini' | 'Teen' | 'Giovani adulti' | 'Adulti';
export type LinguisticRegister = 'Semplice' | 'Poetico' | 'Commerciale' | 'Urban' | 'Elegante';
export type SongStructure = 'Base' | 'Standard' | 'Completa' | 'Personalizzata';
export type Duration = 'Breve' | 'Media' | 'Lunga';

export interface GeneratorOptions {
  title: string;
  theme: string;
  inspirationArtist: string;
  genre: MusicGenre;
  tone: EmotionalTone;
  voiceType: VoiceType;
  voiceAge: VoiceAge;
  language: Language;
  target: TargetAudience;
  register: LinguisticRegister;
  intensity: number;
  structure: SongStructure;
  duration: Duration;
  keywords: string[];
  avoidWords: string[];
  advanced: {
    rhymes: boolean;
    catchyChorus: boolean;
    radioStyle: boolean;
    tiktokStyle: boolean;
    morePoetic: boolean;
    moreCommercial: boolean;
    addBridge: boolean;
    strongHook: boolean;
  };
}

export interface SongLyrics {
  title: string;
  intro?: string;
  verses: string[];
  chorus: string;
  bridge?: string;
  outro?: string;
  fullText: string;
}
