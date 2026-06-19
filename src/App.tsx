import React, { useState, useRef, createContext, useContext, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Music, 
  History, 
  Bookmark, 
  Crown, 
  Menu, 
  X,
  Github,
  Twitter,
  Instagram,
  LogOut,
  User as UserIcon
} from 'lucide-react';
import { Logo } from './components/Logo';
import { Hero } from './components/Hero';
import { GeneratorForm } from './components/GeneratorForm';
import { LyricsOutput } from './components/LyricsOutput';
import { generateLyrics } from './services/gemini';
import { GeneratorOptions, SongLyrics } from './types';
import { auth, googleProvider, signInWithPopup, signOut, onAuthStateChanged, User } from './firebase';

// Auth Context
interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const login = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};

function AppContent() {
  const { user, loading, login, logout } = useAuth();
  const [lyrics, setLyrics] = useState<SongLyrics | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<SongLyrics[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const formRef = useRef<HTMLDivElement>(null);

  const handleGenerate = async (options: GeneratorOptions) => {
    setIsLoading(true);
    setLyrics(null);
    
    try {
      const result = await generateLyrics(options);
      setLyrics(result);
      setHistory(prev => [result, ...prev].slice(0, 10));
      
      // Scroll to output
      setTimeout(() => {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      }, 100);
    } catch (error) {
      console.error(error);
      alert("Si è verificato un errore durante la generazione. Riprova.");
    } finally {
      setIsLoading(false);
    }
  };

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-brand-purple/20 selection:text-brand-purple">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-lg border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <Logo />
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-semibold text-slate-600 hover:text-brand-purple transition-colors">Home</a>
            <a href="#" className="text-sm font-semibold text-slate-600 hover:text-brand-purple transition-colors">Come funziona</a>
            <a href="#" className="text-sm font-semibold text-slate-600 hover:text-brand-purple transition-colors">Prezzi</a>
            <div className="h-4 w-[1px] bg-slate-200"></div>
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-xs font-bold uppercase tracking-wider">
              <Crown className="w-3 h-3" />
              Pro Plan
            </button>
          </nav>

          <div className="flex items-center gap-4">
            {loading ? (
              <div className="w-8 h-8 border-2 border-brand-purple/30 border-t-brand-purple rounded-full animate-spin"></div>
            ) : user ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex flex-col items-end">
                  <span className="text-xs font-bold text-slate-700">{user.displayName}</span>
                  <button onClick={logout} className="text-[10px] font-bold text-slate-400 hover:text-brand-pink uppercase tracking-wider">Esci</button>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-brand-purple/20 p-0.5">
                  <img src={user.photoURL || ""} alt="User" className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            ) : (
              <button 
                onClick={login}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition-all shadow-lg"
              >
                <Github className="w-4 h-4" /> {/* Using Github icon as a placeholder for Google-like feel or just use UserIcon */}
                Accedi con Google
              </button>
            )}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-slate-600"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              <a href="#" className="block text-lg font-medium text-slate-700">Home</a>
              <a href="#" className="block text-lg font-medium text-slate-700">Come funziona</a>
              <a href="#" className="block text-lg font-medium text-slate-700">Prezzi</a>
              <hr />
              {user ? (
                <button onClick={logout} className="w-full py-3 rounded-xl bg-slate-100 text-slate-700 font-bold">Esci</button>
              ) : (
                <button onClick={login} className="w-full py-3 rounded-xl bg-brand-purple text-white font-bold">Accedi con Google</button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow">
        <Hero onStart={scrollToForm} />

        <div ref={formRef} className="bg-slate-50/50 py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-display font-bold mb-4">Configura la tua <span className="gradient-text">canzone</span></h2>
              <p className="text-slate-500 max-w-xl mx-auto">
                Compila i campi sottostanti per dare all'AI tutte le informazioni necessarie per scrivere il tuo prossimo successo.
              </p>
            </div>

            <GeneratorForm onGenerate={handleGenerate} isLoading={isLoading} />
            
            <AnimatePresence>
              {lyrics && (
                <LyricsOutput 
                  lyrics={lyrics} 
                  onRegenerate={() => handleGenerate({} as GeneratorOptions)} // Simplified for demo
                  onImproveChorus={() => {}} 
                />
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Business / Dashboard Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-brand-purple/10 rounded-2xl">
                      <History className="w-6 h-6 text-brand-purple" />
                    </div>
                    <h3 className="text-2xl font-display font-bold text-slate-800">I miei testi recenti</h3>
                  </div>
                  <button className="text-sm font-bold text-brand-purple hover:underline">Vedi tutti</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {history.length > 0 ? (
                    history.map((item, i) => (
                      <div key={i} className="p-6 rounded-2xl border border-slate-100 hover:border-brand-purple/20 hover:shadow-lg transition-all group cursor-pointer">
                        <div className="flex justify-between items-start mb-4">
                          <h4 className="font-bold text-slate-800 group-hover:text-brand-purple transition-colors">{item.title}</h4>
                          <Bookmark className="w-4 h-4 text-slate-300 group-hover:text-brand-pink" />
                        </div>
                        <p className="text-sm text-slate-500 line-clamp-2 mb-4">
                          {item.fullText.substring(0, 100)}...
                        </p>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-1 rounded-md bg-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Pop</span>
                          <span className="text-[10px] text-slate-400">30 Mar 2026</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-2 py-12 text-center bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                      <Music className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                      <p className="text-slate-400 font-medium">Non hai ancora generato nessun testo.</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-8">
                <div className="p-8 rounded-3xl bg-gradient-to-br from-brand-purple to-brand-blue text-white shadow-2xl relative overflow-hidden">
                  <div className="absolute -top-12 -right-12 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-6">
                      <Crown className="w-6 h-6 text-amber-300" />
                      <span className="font-bold uppercase tracking-widest text-xs">Passa a Pro</span>
                    </div>
                    <h3 className="text-3xl font-display font-bold mb-4">Sblocca il tuo potenziale</h3>
                    <ul className="space-y-3 mb-8 text-white/80 text-sm">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-300"></div>
                        Generazioni illimitate
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-300"></div>
                        Export in PDF e MIDI
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-300"></div>
                        Collaborazione in tempo reale
                      </li>
                    </ul>
                    <button className="w-full py-4 rounded-2xl bg-white text-brand-purple font-bold shadow-xl hover:scale-105 transition-transform">
                      Prova Gratis per 7 giorni
                    </button>
                  </div>
                </div>

                <div className="p-8 rounded-3xl border border-slate-100 bg-slate-50/50">
                  <h4 className="font-bold text-slate-800 mb-4">Statistiche Creative</h4>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-500">Testi Generati</span>
                      <span className="font-bold text-brand-purple">{history.length} / 5</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-purple" style={{ width: `${(history.length / 5) * 100}%` }}></div>
                    </div>
                    <p className="text-[10px] text-slate-400 italic">
                      Il tuo piano gratuito si resetta tra 12 giorni.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <Logo className="mb-6 brightness-0 invert" />
              <p className="text-slate-400 text-sm leading-relaxed">
                Trasformiamo le tue emozioni in musica. La piattaforma leader per la generazione di testi musicali assistita da AI.
              </p>
            </div>
            <div>
              <h5 className="font-bold mb-6">Prodotto</h5>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Funzionalità</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Esempi</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Prezzi</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6">Risorse</h5>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Guida alla scrittura</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Supporto</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6">Seguici</h5>
              <div className="flex gap-4">
                <a href="#" className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
            <p>© 2026 Canta con Mie. Tutti i diritti riservati.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Termini di Servizio</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
