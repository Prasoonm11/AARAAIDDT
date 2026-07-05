'use client';

import React, { useState } from 'react';
import { useDriverStore } from '../../store/driverStore';
import Header from '../../components/Header';

import EdgeAIVisualizer from '../../components/EdgeAIVisualizer';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { Heart, Activity, ShieldAlert, Cpu, Sparkles, Brain, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function DigitalTwinPage() {
  const { activeDriver, learningEngine, startTraining } = useDriverStore();
  const [epochTarget, setEpochTarget] = useState(10);

  const handleTrain = () => {
    if (learningEngine.isTraining) return;
    toast.info(`Spawning localized Edge TPU training container...`);
    startTraining(epochTarget);
  };

  // Recharts custom tooltips
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-white/10 p-2.5 rounded shadow-lg font-sans text-[10px]">
          <p className="font-bold text-white mb-1">{payload[0].payload.day} - {payload[0].payload.focus}</p>
          <p className="text-cyan">Accuracy: {(payload[0].value * 100).toFixed(1)}%</p>
          <p className="text-purple">Features Fitted: {payload[0].payload.parametersLearned}</p>
        </div>
      );
    }
    return null;
  };

  const formattedChartData = learningEngine.history.length > 0 
    ? learningEngine.history.map(item => ({
        day: `Epoch ${item.epoch}`,
        accuracy: item.accuracy,
        focus: 'Active optimization',
        parametersLearned: Math.round(item.accuracy * 50)
      }))
    : [
        { day: 'Day 1', focus: 'Seat Preference Calibration', accuracy: 0.82, parametersLearned: 3 },
        { day: 'Week 1', focus: 'Climate & Playlist Adaptations', accuracy: 0.88, parametersLearned: 8 },
        { day: 'Month 1', focus: 'Route Optimization & Range Forecasting', accuracy: 0.91, parametersLearned: 15 },
        { day: '6 Months', focus: 'Biometric Stress & Fatigue Correlates', accuracy: 0.95, parametersLearned: 27 },
        { day: '1 Year', focus: 'Comprehensive Cognitive Profile Fusion', accuracy: 0.98, parametersLearned: 45 }
      ];

  return (
    <div className="relative min-h-screen bg-[#05050a] flex flex-col font-sans">
      <Header />
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-6 flex flex-col gap-6 relative z-10">
        
        {/* Active Driver Warning Check */}
        {!activeDriver ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-10">
            <Brain className="text-slate-700 animate-pulse mb-4" size={48} />
            <h2 className="text-base font-bold text-white">No active Driver identified</h2>
            <p className="text-xs text-slate-500 mt-1 max-w-xs leading-relaxed">
              Please authenticate via the Dashboard or Login selection to load a biometric twin profile.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Column 1: Twin overview (Left 4 cols) */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Biometric Hologram Avatar card */}
              <div className="glass-card rounded-xl p-5 border border-white/5 flex flex-col items-center gap-4 text-center hologram-glow relative overflow-hidden">
                <div className="absolute top-2 left-2 text-[8px] text-slate-500 font-bold uppercase">Digital Avatar</div>
                
                {/* Glowing biometric ring */}
                <div className="relative w-28 h-28 rounded-full border border-dashed border-cyan/40 animate-spin-slow flex items-center justify-center">
                  <img 
                    src={activeDriver.photo} 
                    alt={activeDriver.name} 
                    className="w-24 h-24 rounded-full object-cover border border-cyan/50 p-1"
                  />
                  <div className="absolute -top-1 -left-1 w-3 h-3 rounded-full bg-cyan glow-dot animate-ping" />
                </div>

                <div className="flex flex-col gap-1">
                  <h2 className="text-base font-bold text-white text-glow-blue leading-none">{activeDriver.name}</h2>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Twin Identifier: #{activeDriver.id.toUpperCase()}_TWIN</span>
                </div>

                {/* Score meters */}
                <div className="w-full grid grid-cols-3 gap-2 mt-2 border-t border-white/5 pt-4">
                  <div>
                    <div className="text-sm font-black text-cyan">{activeDriver.drivingScore}</div>
                    <div className="text-[8px] text-slate-500 uppercase font-bold tracking-tight">Driving Score</div>
                  </div>
                  <div>
                    <div className="text-sm font-black text-purple">{activeDriver.safetyScore}</div>
                    <div className="text-[8px] text-slate-500 uppercase font-bold tracking-tight">Safety Score</div>
                  </div>
                  <div>
                    <div className="text-sm font-black text-emerald-500">{activeDriver.ecoScore}</div>
                    <div className="text-[8px] text-slate-500 uppercase font-bold tracking-tight">Eco Score</div>
                  </div>
                </div>
              </div>

              {/* Behavior parameters */}
              <div className="glass-card rounded-xl p-5 border border-white/5 flex flex-col gap-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-white/5 pb-2">Twin cognitive profile</h3>
                
                <div className="flex flex-col gap-3.5">
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase font-bold">Driving Signature Style</span>
                    <div className="text-xs font-semibold text-white mt-0.5">{activeDriver.drivingStyle}</div>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase font-bold">Comfort preferences</span>
                    <div className="text-xs font-semibold text-white mt-0.5">Temp Target: {activeDriver.climate.temp}°C, fan power {activeDriver.climate.fanSpeed}</div>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase font-bold">Preferred charging habits</span>
                    <div className="text-xs font-semibold text-white mt-0.5">{activeDriver.chargingPreference}</div>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase font-bold">Risk parameters</span>
                    <div className="text-xs font-semibold text-white mt-0.5 flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${activeDriver.riskProfile === 'Low Risk' || activeDriver.riskProfile === 'Very Low Risk' ? 'bg-green-500' : 'bg-amber-500 animate-pulse'}`} />
                      {activeDriver.riskProfile} (Score: {activeDriver.aggressiveScore} Aggression)
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Column 2: Behavior timelines & learning engine (Right 8 cols) */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              
              {/* Edge AI visualizer module */}
              <EdgeAIVisualizer />

              {/* Training TPU engine dashboard */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* Controller (Left 5 cols) */}
                <div className="md:col-span-5 glass-card rounded-xl p-5 border border-white/5 flex flex-col justify-between min-h-[220px]">
                  <div>
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] tracking-widest text-slate-500 font-bold uppercase">Edge Training Simulator</span>
                      {learningEngine.isTraining && (
                        <span className="text-[9px] text-cyan font-bold animate-pulse flex items-center gap-1">
                          <Loader2 className="animate-spin" size={10} />
                          LEARNING...
                        </span>
                      )}
                    </div>
                    <h2 className="text-sm font-bold text-white mt-0.5">Retrain Driver Twin Model</h2>
                    <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                      Optimize behavioral weights by feeding simulated trips data into the onboard TPU engine.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 py-4">
                    <div className="flex-1 flex flex-col">
                      <span className="text-[9px] text-slate-500 uppercase font-bold">Optimization Epochs</span>
                      <select 
                        value={epochTarget}
                        onChange={(e) => setEpochTarget(parseInt(e.target.value))}
                        disabled={learningEngine.isTraining}
                        className="bg-slate-900 border border-white/5 rounded px-2.5 py-1.5 text-xs text-white mt-1.5 font-bold"
                      >
                        <option value={10}>10 Epochs (Quick)</option>
                        <option value={30}>30 Epochs (Deep)</option>
                        <option value={50}>50 Epochs (Comprehensive)</option>
                      </select>
                    </div>
                    
                    <button
                      onClick={handleTrain}
                      disabled={learningEngine.isTraining}
                      className="bg-cyan hover:bg-cyan/95 hover:shadow-cyan/10 hover:shadow-lg text-black font-bold text-xs px-5 py-3 rounded-lg transition-all active:scale-95 self-end flex items-center gap-1.5 disabled:opacity-50"
                    >
                      {learningEngine.isTraining ? 'Training...' : 'Train Edge AI'}
                    </button>
                  </div>

                  <div className="text-[9px] text-slate-500 font-bold uppercase tracking-wider border-t border-white/5 pt-2">
                    Current Model Accuracy: {learningEngine.currentAccuracy.toFixed(2)}% | Loss: {learningEngine.currentLoss.toFixed(4)}
                  </div>
                </div>

                {/* Graph display (Right 7 cols) */}
                <div className="md:col-span-7 glass-card rounded-xl p-5 border border-white/5 flex flex-col justify-between min-h-[220px]">
                  <span className="text-[10px] tracking-widest text-slate-500 font-bold uppercase">Learning Evolution Chart</span>
                  
                  <div className="w-full h-32 mt-3">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={formattedChartData}>
                        <defs>
                          <linearGradient id="colorAcc" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#00E5FF" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#00E5FF" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis 
                          dataKey="day" 
                          stroke="rgba(255,255,255,0.3)" 
                          fontSize={9}
                          tickLine={false}
                        />
                        <YAxis 
                          stroke="rgba(255,255,255,0.3)" 
                          fontSize={9}
                          tickLine={false}
                          domain={[0.7, 1.0]}
                          tickFormatter={(val) => `${Math.round(val * 100)}%`}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Area 
                          type="monotone" 
                          dataKey="accuracy" 
                          stroke="#00E5FF" 
                          fillOpacity={1} 
                          fill="url(#colorAcc)" 
                          strokeWidth={2}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

      </main>
    </div>
  );
}
