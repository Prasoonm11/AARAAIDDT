'use client';

import React from 'react';
import { useDriverStore } from '../store/driverStore';
import { Navigation, Clock, Check } from 'lucide-react';

export default function CockpitMap() {
  const { simulation } = useDriverStore();
  const { urgency, recommendedRoutes } = simulation;

  return (
    <div className="w-full glass-card rounded-xl p-4 border border-border-dark flex flex-col justify-between h-full relative overflow-hidden bg-near-black">
      <div className="flex justify-between items-start flex-shrink-0">
        <div>
          <span className="text-[7px] tracking-widest text-slate-500 font-bold uppercase leading-none">Dynamic Navigation</span>
          <h3 className="text-xs font-black text-white flex items-center gap-1.5 mt-1 leading-none">
            <Navigation size={12} className="text-cyan animate-pulse" />
            Recommended Routes
          </h3>
        </div>
        <span className="text-[8px] bg-slate-900 border border-slate-700 px-1.5 py-0.5 rounded text-slate-400 font-mono font-bold uppercase">
          {urgency}
        </span>
      </div>

      {/* Routes List Options (2 routes, no SVG) */}
      <div className="flex-1 my-2 flex flex-col gap-2 justify-center">
        {recommendedRoutes.slice(0, 2).map((route, idx) => {
          return (
            <div 
              key={idx} 
              className={`p-2.5 rounded-lg border transition-all flex items-center justify-between ${
                route.selected 
                  ? 'bg-blue-500/10 border-[#0066cc] text-white shadow-sm' 
                  : 'bg-black/30 border-border-dark text-slate-400'
              }`}
            >
              <div className="flex flex-col text-left">
                <span className={`text-[10px] font-bold ${route.selected ? 'text-cyan' : 'text-slate-300'}`}>
                  {route.name}
                </span>
                <span className="text-[8px] text-slate-500 mt-0.5 font-medium leading-none">
                  {route.info}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-black/40 border border-white/5 px-2 py-0.5 rounded text-[8px] font-bold text-white">
                  <Clock size={8} className="text-cyan" />
                  {route.timeMinutes}m
                </div>

                {route.selected && (
                  <div className="w-4 h-4 rounded-full bg-cyan/20 border border-cyan/40 flex items-center justify-center text-cyan">
                    <Check size={8} strokeWidth={3} />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-[8px] text-slate-500 font-bold uppercase tracking-wider leading-none flex-shrink-0">
        GPS Guidance Active &bull; Offline Fusion Grid
      </div>
    </div>
  );
}
