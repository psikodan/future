import React, { useState } from 'react';
import { GameState, INITIAL_SCORES, INITIAL_SHADOW_DATA, TraitScores, ShadowData, CharacterTrait } from './types';
import { Chapter1, Chapter2, Chapter3, Chapter4 } from './components/GameChapters';
import { Dashboard } from './components/Dashboard';
import { Button, TypewriterText, ProgressBar } from './components/UIComponents';
import { Rocket, User, Settings } from 'lucide-react';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    currentChapter: 0,
    scores: INITIAL_SCORES,
    history: [],
    playerName: '',
    shadowData: INITIAL_SHADOW_DATA,
    gameComplete: false,
  });

  const [nameInput, setNameInput] = useState('');

  const handleStart = () => {
    if (nameInput.trim().length > 0) {
      setGameState(prev => ({ ...prev, playerName: nameInput, currentChapter: 1 }));
    }
  };

  const updateGameState = (
    newScores: Partial<TraitScores>, 
    logEntry: string, 
    newShadow: Partial<ShadowData>
  ) => {
    setGameState(prev => {
      // Merge scores
      const updatedScores = { ...prev.scores };
      (Object.keys(newScores) as CharacterTrait[]).forEach(trait => {
        updatedScores[trait] += (newScores[trait] || 0);
      });

      // Merge shadow data
      const updatedShadow = {
        ...prev.shadowData,
        clicks: prev.shadowData.clicks + (newShadow.clicks || 0),
        totalTime: prev.shadowData.totalTime + (newShadow.totalTime || 0),
        hesitationTime: prev.shadowData.hesitationTime + (newShadow.hesitationTime || 0), // Accumulating for average later
        mistakes: prev.shadowData.mistakes + (newShadow.mistakes || 0),
      };

      const nextChapter = prev.currentChapter + 1;
      const isComplete = nextChapter > 4;

      return {
        ...prev,
        scores: updatedScores,
        history: [...prev.history, logEntry],
        currentChapter: isComplete ? prev.currentChapter : nextChapter,
        shadowData: updatedShadow,
        gameComplete: isComplete
      };
    });
  };

  // --- RENDER HELPERS ---
  
  // Intro Screen
  if (gameState.currentChapter === 0) {
    return (
      <div className="min-h-screen bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center flex items-center justify-center relative">
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"></div>
        <div className="relative z-10 max-w-2xl w-full p-8 border-y-2 border-cyan-500 bg-black/60 shadow-[0_0_50px_rgba(6,182,212,0.3)] text-center">
          <div className="scanline absolute inset-0 opacity-20"></div>
          <Rocket className="mx-auto text-cyan-400 w-16 h-16 mb-6 animate-bounce" />
          <h1 className="text-6xl font-black font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 mb-2">MISSION: FUTURE</h1>
          <p className="text-xl font-rajdhani text-slate-300 tracking-widest mb-8">YIL 2085 // PROXIMA B KOLONİ GİRİŞİMİ</p>
          
          <div className="bg-slate-900/80 p-6 rounded border border-slate-700 mb-8 text-left">
            <h3 className="text-cyan-400 font-bold mb-2">KADET BİLGİLENDİRMESİ:</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Dünya kaynakları tükendi. Nova-X Koloni gemisi için potansiyel Kaptan adayı olarak seçildiniz. 
              Bir sonraki simülasyon döngüsünde dört kritik kriz noktasıyla karşılaşacaksınız. 
              Yanlış cevap yok, sadece kim olduğunuzu tanımlayan seçimler var.
            </p>
          </div>

          <div className="flex flex-col gap-4 max-w-xs mx-auto">
             <div className="relative">
                <User className="absolute left-3 top-3 text-slate-500" size={20} />
                <input 
                  type="text" 
                  placeholder="Kadet İsmi Giriniz" 
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-600 rounded py-3 pl-10 pr-4 text-white focus:outline-none focus:border-cyan-500"
                />
             </div>
             
             {/* Fake MEB Login for Requirements */}
             <button className="text-xs text-slate-500 hover:text-cyan-400 flex items-center justify-center gap-1 transition-colors">
               <Settings size={12} /> MEB Sistemi ile Eşle (Simülasyon)
             </button>

             <Button onClick={handleStart} disabled={!nameInput} className={!nameInput ? 'opacity-50 cursor-not-allowed' : ''}>
               SİMÜLASYONU BAŞLAT
             </Button>
          </div>
        </div>
      </div>
    );
  }

  // Game Complete
  if (gameState.gameComplete) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200">
        <header className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50 backdrop-blur sticky top-0 z-50">
           <div className="font-orbitron font-bold text-xl text-cyan-400">MISSION: FUTURE</div>
           <Button variant="secondary" onClick={() => window.location.reload()} className="text-xs py-2">YENİ OTURUM</Button>
        </header>
        <Dashboard gameState={gameState} />
      </div>
    );
  }

  // Active Gameplay
  const progress = ((gameState.currentChapter - 1) / 4) * 100;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col">
       {/* HUD Header */}
       <header className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/90 backdrop-blur sticky top-0 z-50">
          <div className="flex items-center gap-4">
             <div className="font-orbitron font-bold text-xl text-cyan-400">MISSION: FUTURE</div>
             <div className="hidden md:block h-6 w-px bg-slate-700"></div>
             <div className="hidden md:block text-xs font-mono text-slate-500">
                KAPTAN: {gameState.playerName.toUpperCase()}
             </div>
          </div>
          <div className="w-1/3 max-w-md">
             <div className="flex justify-between text-xs text-slate-400 mb-1">
               <span>SİMÜLASYON İLERLEMESİ</span>
               <span>BÖLÜM {gameState.currentChapter}/4</span>
             </div>
             <ProgressBar progress={progress} />
          </div>
       </header>

       {/* Main Content */}
       <main className="flex-1 flex flex-col justify-center p-4 md:p-8 relative">
          <div className="scanline absolute inset-0 opacity-5 pointer-events-none"></div>
          
          <div className="animate-fadeIn">
            {gameState.currentChapter === 1 && <Chapter1 isActive={true} onComplete={updateGameState} />}
            {gameState.currentChapter === 2 && <Chapter2 isActive={true} onComplete={updateGameState} />}
            {gameState.currentChapter === 3 && <Chapter3 isActive={true} onComplete={updateGameState} />}
            {gameState.currentChapter === 4 && <Chapter4 isActive={true} onComplete={updateGameState} />}
          </div>
       </main>
       
       <footer className="p-4 text-center text-slate-600 text-xs font-mono">
         SİSTEM DURUMU: ÇEVRİMİÇİ // GÖLGE KAYDI AKTİF
       </footer>
    </div>
  );
};

export default App;