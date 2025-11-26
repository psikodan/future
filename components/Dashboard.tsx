import React, { useEffect, useState } from 'react';
import { GameState, CharacterTrait, ShadowData } from '../types';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Panel, Button, ProgressBar } from './UIComponents';
import { analyzeProfile, AnalysisResult } from '../services/geminiService';
import { Brain, Star, Clock, MousePointer, Activity } from 'lucide-react';

export const Dashboard: React.FC<{ gameState: GameState }> = ({ gameState }) => {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const result = await analyzeProfile(
          gameState.playerName,
          gameState.scores,
          gameState.history,
          gameState.shadowData
        );
        setAnalysis(result);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalysis();
  }, [gameState]);

  const chartData = Object.keys(gameState.scores).map(trait => ({
    trait,
    score: gameState.scores[trait as CharacterTrait],
    fullMark: 30,
  }));

  const maxTrait = chartData.reduce((prev, current) => (prev.score > current.score) ? prev : current);

  return (
    <div className="max-w-6xl mx-auto p-4 animate-fadeIn">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400 mb-2">GÖREV TAMAMLANDI</h2>
        <p className="text-slate-400">Komutan {gameState.playerName} - Değerlendirme Bitti</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Radar Chart */}
        <Panel title="Psikometrik Radar" className="col-span-1 lg:col-span-1 min-h-[400px]">
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="trait" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <PolarRadiusAxis angle={30} domain={[0, 30]} tick={false} axisLine={false} />
                <Radar name="Yetenek" dataKey="score" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 text-center">
             <span className="text-xs uppercase tracking-widest text-slate-500">Baskın Özellik</span>
             <div className="text-2xl font-orbitron text-cyan-400">{maxTrait.trait}</div>
          </div>
        </Panel>

        {/* Middle Col: AI Analysis */}
        <div className="col-span-1 lg:col-span-2 space-y-6">
            <Panel title="YZ Subay Raporu" className="h-full">
                {loading ? (
                    <div className="flex flex-col items-center justify-center h-64 space-y-4">
                        <Brain className="animate-pulse text-fuchsia-500 w-16 h-16" />
                        <div className="text-fuchsia-300 font-mono">Nöral Modeller Analiz Ediliyor...</div>
                        <div className="w-1/2"><ProgressBar progress={75} /></div>
                    </div>
                ) : analysis ? (
                    <div className="space-y-6">
                        <div className="border-l-4 border-fuchsia-500 pl-4">
                            <h3 className="text-3xl font-orbitron text-white">{analysis.title}</h3>
                            <p className="text-slate-300 mt-2 italic">"{analysis.summary}"</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="bg-slate-800/50 p-4 rounded border border-slate-700">
                                <h4 className="flex items-center gap-2 text-emerald-400 mb-2 font-bold"><Star size={16}/> Güçlü Yönler</h4>
                                <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                                    {analysis.strengths.map((s, i) => <li key={i}>{s}</li>)}
                                </ul>
                            </div>
                            <div className="bg-slate-800/50 p-4 rounded border border-slate-700">
                                <h4 className="flex items-center gap-2 text-cyan-400 mb-2 font-bold"><Activity size={16} /> Önerilen Roller</h4>
                                <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                                    {analysis.careerSuggestions.map((s, i) => <li key={i}>{s}</li>)}
                                </ul>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="text-rose-500">Analiz Başarısız. Manuel inceleme gerekli.</div>
                )}
            </Panel>
        </div>

        {/* Bottom Row: Shadow Data (Teacher View) */}
        <Panel title="Gölge Telemetrisi (Öğretmen Görünümü)" className="col-span-1 lg:col-span-3">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-4 bg-slate-900 rounded">
                    <MousePointer className="mx-auto text-slate-500 mb-2" />
                    <div className="text-2xl font-mono text-white">{gameState.shadowData.clicks}</div>
                    <div className="text-xs text-slate-500 uppercase">Toplam Tıklama</div>
                </div>
                <div className="p-4 bg-slate-900 rounded">
                    <Clock className="mx-auto text-slate-500 mb-2" />
                    <div className="text-2xl font-mono text-white">{(gameState.shadowData.totalTime / 1000).toFixed(1)}s</div>
                    <div className="text-xs text-slate-500 uppercase">Toplam Süre</div>
                </div>
                <div className="p-4 bg-slate-900 rounded">
                    <Brain className="mx-auto text-slate-500 mb-2" />
                    <div className="text-2xl font-mono text-white">{(gameState.shadowData.hesitationTime / 1000).toFixed(2)}s</div>
                    <div className="text-xs text-slate-500 uppercase">Ort. Karar Hızı</div>
                </div>
                 <div className="p-4 bg-slate-900 rounded">
                    <Star className="mx-auto text-slate-500 mb-2" />
                    <div className="text-2xl font-mono text-white">{gameState.shadowData.mistakes}</div>
                    <div className="text-xs text-slate-500 uppercase">Kritik Hatalar</div>
                </div>
            </div>
            <div className="mt-4 text-center">
                <Button variant="secondary" onClick={() => window.print()}>PDF Raporu Al</Button>
            </div>
        </Panel>

      </div>
    </div>
  );
};