'use client';

import React from 'react';
import { useDriverStore } from '../store/driverStore';

export default function Speedometer() {
  const { simulation } = useDriverStore();
  const { speed, style, accelerationState, isBraking } = simulation;

  // Max speed of dial is 120 km/h
  const maxSpeed = 120;
  const percentage = Math.min(speed / maxSpeed, 1);
  const rotation = percentage * 240 - 120; // Arc from -120deg to 120deg

  const stateLabels: Record<string, string> = {
    'idle': 'Engine Standby',
    'accelerating': style === 'Calm' ? 'Normal Accel' : 'Fast Accel',
    'cruise': 'Cruise Control',
    'braking': style === 'Aggressive' ? 'INSTANT BRAKE' : 'Braking'
  };

  const statusColor = isBraking 
    ? 'text-red-500' 
    : accelerationState === 'accelerating' 
      ? 'text-cyan' 
      : 'text-[#0066cc]';

  return (
    <div className="w-full glass-card rounded-xl p-4 border border-border-dark flex flex-col items-center justify-between h-[160px] relative">
      <div className="absolute top-2.5 left-3.5 text-[8px] text-slate-500 font-bold uppercase tracking-wider">Telemetry HUD</div>
      
      {/* Gauge Visual */}
      <div className="relative w-28 h-28 flex items-center justify-center mt-2.5">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          {/* Dial track */}
          <circle
            cx="50"
            cy="50"
            r="40"
            stroke="#0a0f1d"
            strokeWidth="5"
            fill="transparent"
            strokeDasharray="188 250"
            strokeLinecap="round"
            className="transform rotate-45 origin-center"
          />
          {/* Active speed arc */}
          <circle
            cx="50"
            cy="50"
            r="40"
            stroke={isBraking ? '#cc0044' : '#0066cc'}
            strokeWidth="5.5"
            fill="transparent"
            strokeDasharray={`${percentage * 188} 250`}
            strokeLinecap="round"
            className="transform rotate-45 origin-center transition-all duration-150"
          />
        </svg>

        {/* Central Speed Text */}
        <div className="absolute text-center flex flex-col items-center justify-center">
          <span className="text-2xl font-black text-white leading-none tracking-tighter">
            {Math.round(speed)}
          </span>
          <span className="text-[7px] text-slate-500 font-bold uppercase mt-1 leading-none">
            km/h
          </span>
        </div>
      </div>

      {/* State label */}
      <div className="text-center w-full mt-1.5 flex justify-between items-center px-2">
        <span className="text-[9px] text-slate-500 font-bold uppercase">Mode: {style}</span>
        <span className={`text-[9px] font-black uppercase tracking-wider ${statusColor}`}>
          {stateLabels[accelerationState] || 'Cruise'}
        </span>
      </div>
    </div>
  );
}
