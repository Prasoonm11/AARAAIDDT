'use client';

import React from 'react';
import Header from '../../components/Header';

import { useDrivers } from '../../hooks/useApi';
import { MapPin, BatteryCharging, AlertTriangle, Compass, ShieldCheck } from 'lucide-react';

export default function FleetPage() {
  const { data: drivers, isLoading } = useDrivers();

  // Mock vehicle telemetry locations for fleet view
  const fleetLocations: Record<string, string> = {
    'raj': 'Hinjewadi Sector 3, Pune',
    'aditi': 'R&D Track, Pimpri',
    'john': 'Logistics Hub A, Chakan',
    'priya': 'Wakad Crossing, Pune',
    'chauffeur': 'Autonomous Zone 4, Hinjewadi',
    'alex': 'Central Lab, Hinjewadi'
  };

  return (
    <div className="relative min-h-screen bg-[#05050a] flex flex-col font-sans">
      <Header />
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-6 flex flex-col gap-6 relative z-10">
        
        <div>
          <span className="text-[10px] tracking-widest text-slate-500 font-bold uppercase">Supervisor Hub</span>
          <h2 className="text-base font-bold text-white text-glow-blue">Fleet Telemetry Supervisor</h2>
        </div>

        {isLoading ? (
          <div className="flex-1 flex items-center justify-center text-xs text-slate-500 py-40">
            <span>Loading GPS telemetry...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Map Simulator Panel (Left 7 cols) */}
            <div className="lg:col-span-7 glass-card rounded-xl p-5 border border-white/5 flex flex-col justify-between min-h-[400px] relative overflow-hidden">
              <div className="absolute inset-0 grid-bg opacity-20" />
              
              <div className="flex justify-between items-start z-10">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Simulated fleet locator</span>
                  <div className="text-xs font-bold text-white flex items-center gap-1.5 mt-0.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan animate-pulse glow-dot" />
                    6 Active Nodes Online
                  </div>
                </div>
                <div className="text-[9px] bg-slate-900 border border-slate-700 px-2 py-1 rounded text-slate-400 font-mono">
                  REFRESHING RSSI: 1s
                </div>
              </div>

              {/* Graphic Mock map nodes */}
              <div className="flex-1 flex items-center justify-center relative py-12">
                
                {/* Simulated radar rings */}
                <div className="absolute w-64 h-64 border border-cyan/10 rounded-full animate-ping" style={{ animationDuration: '4s' }} />
                <div className="absolute w-96 h-96 border border-cyan/5 rounded-full animate-ping" style={{ animationDuration: '6s' }} />

                <div className="relative w-full max-w-md h-52 border border-white/5 bg-slate-950/40 rounded-xl flex items-center justify-center">
                  <div className="text-center flex flex-col items-center gap-1.5 p-4 z-10">
                    <Compass className="text-cyan animate-spin-slow" size={32} />
                    <span className="text-xs font-bold text-white">Pune Industrial GPS Coordinate Grid</span>
                    <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono">Lat: 18.5913&deg; N | Lon: 73.7389&deg; E</span>
                  </div>

                  {/* Mock driver location nodes pinned on map grid */}
                  {drivers?.map((drv, idx) => (
                    <div 
                      key={drv.id}
                      className="absolute group cursor-pointer"
                      style={{
                        top: `${25 + (idx * 12)}%`,
                        left: `${15 + (idx * 14)}%`
                      }}
                    >
                      <div className="relative">
                        <img 
                          src={drv.photo} 
                          alt={drv.name} 
                          className="w-8 h-8 rounded-full border border-cyan/80 p-0.5 hover:scale-110 transition-transform relative z-10"
                        />
                        <span className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-green-500 border-2 border-[#05050a] flex items-center justify-center z-20">
                          <span className="w-1 h-1 rounded-full bg-white animate-pulse" />
                        </span>
                      </div>
                      
                      {/* Hover Info window tooltip card */}
                      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black border border-white/10 rounded p-2 text-[9px] text-white font-sans font-medium whitespace-nowrap z-30 shadow-lg">
                        <div className="font-bold text-cyan">{drv.name}</div>
                        <div>GPS: {fleetLocations[drv.id] || 'Unknown'}</div>
                        <div>Score: {drv.drivingScore}/100</div>
                      </div>
                    </div>
                  ))}

                </div>
              </div>
            </div>

            {/* Fleet details grid status (Right 5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Fleet telemetry matrix</span>
              
              <div className="flex flex-col gap-2.5">
                {drivers?.map((drv) => (
                  <div key={drv.id} className="glass-card bg-slate-900/40 rounded-xl p-4 border border-white/5 flex items-center justify-between transition-all hover:border-slate-800">
                    <div className="flex items-center gap-3">
                      <img src={drv.photo} alt={drv.name} className="w-9 h-9 rounded-full object-cover border border-white/10" />
                      <div>
                        <div className="text-xs font-bold text-white leading-none">{drv.name}</div>
                        <div className="text-[9px] text-slate-500 font-bold uppercase mt-1.5 flex items-center gap-1">
                          <MapPin size={10} className="text-slate-600" />
                          {fleetLocations[drv.id] || 'Scanning position...'}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-right">
                      <div>
                        <div className="text-[10px] text-slate-400 font-bold flex items-center gap-1 justify-end">
                          <BatteryCharging size={11} className="text-green-500" />
                          88%
                        </div>
                        <div className="text-[9px] text-slate-500 font-bold uppercase mt-1">Driving: {drv.drivingScore}/100</div>
                      </div>
                      
                      <div className="w-6 h-6 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-500">
                        <ShieldCheck size={14} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </main>
    </div>
  );
}
