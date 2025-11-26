import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChapterProps, CharacterTrait, TraitScores, ShadowData } from '../types';
import { Button, Panel, TypewriterText } from './UIComponents';
import { Map, Mountain, Hammer, Terminal, Radio, ShieldAlert, Palette, CheckCircle, Shield } from 'lucide-react';

// --- HELPER FOR SHADOW DATA ---
const useShadowTracker = (isActive: boolean) => {
  const startTime = useRef(Date.now());
  const firstInteraction = useRef<number | null>(null);
  const clicks = useRef(0);
  
  useEffect(() => {
    if (isActive) {
      startTime.current = Date.now();
      firstInteraction.current = null;
      clicks.current = 0;
      
      const handleClick = () => {
        clicks.current++;
        if (firstInteraction.current === null) {
          firstInteraction.current = Date.now();
        }
      };
      window.addEventListener('click', handleClick);
      return () => window.removeEventListener('click', handleClick);
    }
  }, [isActive]);

  return () => {
    const now = Date.now();
    return {
      clicks: clicks.current,
      hesitationTime: firstInteraction.current ? firstInteraction.current - startTime.current : 0,
      totalTime: now - startTime.current,
    };
  };
};

// --- CHAPTER 1: LANDING ---
export const Chapter1: React.FC<ChapterProps> = ({ onComplete, isActive }) => {
  const getShadow = useShadowTracker(isActive);
  
  const handleChoice = (choice: 'A' | 'B') => {
    const shadow = getShadow();
    if (choice === 'A') {
      onComplete(
        { [CharacterTrait.STRATEGIST]: 20, [CharacterTrait.SYSTEMIZER]: 5 },
        "Nehir Kenarını Seçti (Yüksek Risk/Yüksek Ödül)",
        shadow
      );
    } else {
      onComplete(
        { [CharacterTrait.SYSTEMIZER]: 20, [CharacterTrait.STRATEGIST]: 5 },
        "Dağ Eteğini Seçti (Güvenlik/İstikrar)",
        shadow
      );
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Panel title="KRİTİK KARAR: İNİŞ BÖLGESİ">
        <div className="mb-6 text-lg text-slate-300">
          <TypewriterText text="Sensörler iki uygun iniş bölgesi tespit etti. Yakıt seviyesi kritik. Karar senin, Kaptan." />
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div 
            onClick={() => handleChoice('A')}
            className="group cursor-pointer border border-cyan-900/50 bg-slate-900/50 hover:bg-cyan-900/20 p-6 rounded transition-all hover:border-cyan-400"
          >
            <div className="flex justify-between items-start mb-4">
              <Map className="text-cyan-400 w-10 h-10" />
              <span className="text-xs font-bold text-rose-400 border border-rose-900 px-2 py-1 rounded">RİSK: YÜKSEK</span>
            </div>
            <h4 className="text-xl font-orbitron text-white mb-2">Sektör Alfa: Nehir</h4>
            <p className="text-sm text-slate-400 mb-4">Su ve hidroelektrik gücüne anında erişim. Dengesiz arazi manuel pilotluk becerisi gerektirir.</p>
            <ul className="text-xs text-cyan-200 list-disc list-inside">
              <li>+ Yüksek Kaynak Verimi</li>
              <li>- %45 Kaza Olasılığı</li>
            </ul>
          </div>

          <div 
            onClick={() => handleChoice('B')}
            className="group cursor-pointer border border-cyan-900/50 bg-slate-900/50 hover:bg-cyan-900/20 p-6 rounded transition-all hover:border-cyan-400"
          >
             <div className="flex justify-between items-start mb-4">
              <Mountain className="text-emerald-400 w-10 h-10" />
              <span className="text-xs font-bold text-emerald-400 border border-emerald-900 px-2 py-1 rounded">GÜVENLİ</span>
            </div>
            <h4 className="text-xl font-orbitron text-white mb-2">Sektör Beta: Dağ Eteği</h4>
            <p className="text-sm text-slate-400 mb-4">Sağlam kaya temeli. Rüzgar korumalı. Suya uzaklık altyapı gerektirir.</p>
             <ul className="text-xs text-emerald-200 list-disc list-inside">
              <li>+ %99 İniş Başarısı</li>
              <li>- Yavaş Başlangıç Büyümesi</li>
            </ul>
          </div>
        </div>
      </Panel>
    </div>
  );
};

// --- CHAPTER 2: REPAIR ---
export const Chapter2: React.FC<ChapterProps> = ({ onComplete, isActive }) => {
  const getShadow = useShadowTracker(isActive);
  const [subStage, setSubStage] = useState<'choice' | 'puzzle' | 'code'>('choice');
  
  // -- Puzzle Logic (Builder)
  const [puzzleState, setPuzzleState] = useState([0, 0, 0]); // Rotations
  const solvePuzzle = () => {
    const shadow = getShadow();
    onComplete({ [CharacterTrait.BUILDER]: 25 }, "Mekanik Arıza Onarıldı", shadow);
  };
  
  // -- Code Logic (Explorer)
  const [codeAnswer, setCodeAnswer] = useState<number | null>(null);
  const solveCode = (idx: number) => {
    setCodeAnswer(idx);
    const shadow = getShadow();
    // Simulate slight delay for effect
    setTimeout(() => {
        const isCorrect = idx === 1; // Correct line
        onComplete(
            { [CharacterTrait.EXPLORER]: 25, [CharacterTrait.SYSTEMIZER]: isCorrect ? 5 : 0 }, 
            isCorrect ? "Yazılım Hatası Yamandı (Başarılı)" : "Yazılım Hatası Yamandı (Optimal Değil)",
            { ...shadow, mistakes: isCorrect ? 0 : 1 }
        );
    }, 500);
  };

  if (subStage === 'choice') {
    return (
      <div className="max-w-4xl mx-auto">
        <Panel title="SİSTEM UYARISI: ARIZA TESPİT EDİLDİ">
           <p className="mb-6 text-slate-300">Yaşam destek sistemi dalgalanıyor. İki ayrı sistemde hata var. Sadece birini bizzat düzeltecek zamanımız var; diğerini dronlar (kötü bir şekilde) halledecek.</p>
           <div className="grid grid-cols-2 gap-4">
             <Button onClick={() => setSubStage('puzzle')} className="h-32 flex flex-col items-center justify-center gap-2">
               <Hammer size={32} />
               <span>Manuel Vana Kontrolü</span>
               <span className="text-xs opacity-70 font-normal">Mekanik / Uzamsal</span>
             </Button>
             <Button onClick={() => setSubStage('code')} variant="secondary" className="h-32 flex flex-col items-center justify-center gap-2">
               <Terminal size={32} />
               <span>İşletim Sistemi Çökmesi</span>
               <span className="text-xs opacity-70 font-normal">Mantık / Kodlama</span>
             </Button>
           </div>
        </Panel>
      </div>
    );
  }

  if (subStage === 'puzzle') {
    return (
      <Panel title="MEKANİK KONTROL" className="max-w-md mx-auto">
        <p className="text-sm mb-4">Akışı sağlamak için güç iletkenlerini hizalayın. Döndürmek için tıklayın.</p>
        <div className="flex justify-center gap-4 mb-6">
           {puzzleState.map((rot, i) => (
             <div 
              key={i} 
              onClick={() => {
                const newS = [...puzzleState];
                newS[i] = (newS[i] + 90) % 360;
                setPuzzleState(newS);
              }}
              className="w-20 h-20 bg-slate-800 border border-slate-600 cursor-pointer flex items-center justify-center transition-transform duration-300"
              style={{ transform: `rotate(${rot}deg)` }}
             >
               <div className="w-full h-4 bg-cyan-600 shadow-[0_0_10px_cyan]"></div>
             </div>
           ))}
        </div>
        <div className="text-center">
            <Button onClick={solvePuzzle}>BAĞLANTILARI ETKİNLEŞTİR</Button>
        </div>
      </Panel>
    );
  }

  return (
    <Panel title="ÇEKİRDEK HATA AYIKLAYICI" className="max-w-2xl mx-auto font-mono text-sm">
      <p className="mb-4 text-emerald-400">// Oksijen karıştırıcı alt yordamındaki mantık hatasını bulun.</p>
      <div className="space-y-2">
        {[
            "if (basinc > MAX_GUVENLI) { atmosferi_bosalt(); }",
            "else if (basinc < MIN_GUVENLI) { isitici_kapat(); } // Şüpheli...", // Correct bug (should be heater_on)
            "else { seviyeyi_koru(); }"
        ].map((line, idx) => (
            <div 
                key={idx} 
                onClick={() => solveCode(idx)}
                className={`p-3 border rounded cursor-pointer transition-colors ${codeAnswer === idx ? 'bg-cyan-900 border-cyan-400' : 'bg-slate-800 border-slate-700 hover:bg-slate-700'}`}
            >
                <span className="text-slate-500 mr-4">{idx + 10}</span>
                <code>{line}</code>
            </div>
        ))}
      </div>
    </Panel>
  );
};

// --- CHAPTER 3: CONTACT ---
export const Chapter3: React.FC<ChapterProps> = ({ onComplete, isActive }) => {
  const getShadow = useShadowTracker(isActive);
  const [mode, setMode] = useState<'intro' | 'rhythm' | 'defense'>('intro');
  const [rhythmScore, setRhythmScore] = useState(0);

  // Simplified Defense Logic
  const handleDefense = () => {
     const shadow = getShadow();
     onComplete(
         { [CharacterTrait.STRATEGIST]: 15, [CharacterTrait.SYSTEMIZER]: 10 },
         "Savunma Hattı Kuruldu (Tedbir)",
         shadow
     );
  };

  // Simplified Rhythm Logic
  const [beatIndex, setBeatIndex] = useState(0);
  const rhythmTarget = [1, 0, 1, 1, 0]; // 1 = click, 0 = wait
  
  const handleRhythmClick = () => {
     if (rhythmTarget[beatIndex] === 1) {
         setRhythmScore(p => p + 1);
     }
     if (beatIndex < rhythmTarget.length - 1) {
         setBeatIndex(p => p + 1);
     } else {
         const shadow = getShadow();
         onComplete(
             { [CharacterTrait.CONNECTOR]: 25 },
             `İletişim Kurma Denemesi. Rezonans: ${rhythmScore > 2 ? 'Yüksek' : 'Düşük'}`,
             shadow
         );
     }
  };

  if (mode === 'intro') {
      return (
        <Panel title="BİLİNMEYEN SİNYAL TESPİT EDİLDİ">
            <p className="mb-6">Sensörler çevreye yaklaşan biyolojik imzalar tespit etti. Henüz düşmanca görünmüyorlar...</p>
            <div className="grid grid-cols-2 gap-4">
                <Button onClick={() => setMode('rhythm')} className="flex flex-col items-center py-8">
                    <Radio className="mb-2" size={32} />
                    <span>Selamlaşmayı Başlat</span>
                    <span className="text-xs font-normal opacity-70">Diplomasi / Bağlantı</span>
                </Button>
                <Button onClick={() => setMode('defense')} variant="danger" className="flex flex-col items-center py-8">
                    <ShieldAlert className="mb-2" size={32} />
                    <span>Kalkanları Kaldır</span>
                    <span className="text-xs font-normal opacity-70">Güvenlik / Savunma</span>
                </Button>
            </div>
        </Panel>
      );
  }

  if (mode === 'defense') {
      return (
          <Panel title="ÇEVRE GÜVENLİĞİ" className="text-center">
              <div className="h-40 bg-slate-800 rounded mb-4 flex items-center justify-center border border-rose-900/50 relative overflow-hidden">
                   <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-10"></div>
                   <Shield className="text-rose-600 animate-pulse w-24 h-24" />
              </div>
              <p className="mb-4">Otomatik taretler konuşlandırıldı. Yaratıklar geri çekildi. Güvendeyiz ama yalnızız.</p>
              <Button onClick={handleDefense} variant="danger">DURUMU ONAYLA</Button>
          </Panel>
      );
  }

  return (
      <Panel title="HARMONİK ARAYÜZ" className="text-center">
          <p className="mb-8">Temel bir kelime dağarcığı oluşturmak için uzaylı ışık atımlarını eşleştir.</p>
          <div className="flex justify-center gap-2 mb-8">
              {rhythmTarget.map((val, idx) => (
                  <div key={idx} className={`w-8 h-8 rounded-full transition-colors duration-300 ${idx === beatIndex ? 'bg-white shadow-[0_0_15px_white]' : idx < beatIndex ? 'bg-slate-700' : 'bg-slate-900 border border-slate-700'}`}></div>
              ))}
          </div>
          <Button onClick={handleRhythmClick} className="w-32 h-32 rounded-full text-xl animate-pulse ring-4 ring-cyan-900 ring-offset-4 ring-offset-slate-900">
              İLET
          </Button>
      </Panel>
  );
};

// --- CHAPTER 4: FLAG DESIGN ---
export const Chapter4: React.FC<ChapterProps> = ({ onComplete, isActive }) => {
    const getShadow = useShadowTracker(isActive);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [color, setColor] = useState('#06b6d4'); // cyan-500
    const [isDrawing, setIsDrawing] = useState(false);
    
    // Draw handler
    const draw = (e: React.MouseEvent) => {
        if (!isDrawing || !canvasRef.current) return;
        const ctx = canvasRef.current.getContext('2d');
        if (!ctx) return;
        
        const rect = canvasRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
    };

    const finish = () => {
        const shadow = getShadow();
        const dataUrl = canvasRef.current?.toDataURL() || "";
        onComplete(
            { [CharacterTrait.DESIGNER]: 20, [CharacterTrait.PATIENT]: 10 },
            "Koloni Arması Tasarlandı",
            { ...shadow } // Add flag data handling in App parent if needed
        );
    };

    return (
        <Panel title="KİMLİK: KOLONİ BAYRAĞI">
            <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                    <canvas 
                        ref={canvasRef}
                        width={400}
                        height={250}
                        className="bg-white rounded cursor-crosshair w-full"
                        onMouseDown={() => setIsDrawing(true)}
                        onMouseUp={() => setIsDrawing(false)}
                        onMouseLeave={() => setIsDrawing(false)}
                        onMouseMove={draw}
                    />
                    <div className="mt-2 text-xs text-slate-500 text-center">Gelecek için vizyonunu çiz.</div>
                </div>
                <div className="w-full md:w-48 space-y-4">
                    <p className="text-sm text-slate-400">Pigment Seç:</p>
                    <div className="grid grid-cols-4 gap-2">
                        {['#06b6d4', '#10b981', '#f43f5e', '#f59e0b', '#8b5cf6', '#ffffff', '#000000', '#64748b'].map(c => (
                            <button 
                                key={c}
                                onClick={() => setColor(c)}
                                className={`w-8 h-8 rounded-full border-2 ${color === c ? 'border-white scale-110' : 'border-transparent'}`}
                                style={{ backgroundColor: c }}
                            />
                        ))}
                    </div>
                    <Button onClick={finish} className="w-full mt-8">BAYRAĞI GÖNDERE ÇEK</Button>
                </div>
            </div>
        </Panel>
    );
};