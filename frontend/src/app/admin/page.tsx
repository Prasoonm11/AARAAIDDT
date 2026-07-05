'use client';

import React, { useState } from 'react';
import Header from '../../components/Header';

import { useSystemLogs } from '../../hooks/useApi';
import { ShieldCheck, Database, Hammer, Terminal, RefreshCw, Cpu, Activity } from 'lucide-react';
import { toast } from 'sonner';
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function AdminPage() {
  const { data: logs, refetch } = useSystemLogs();
  const [dbStatus, setDbStatus] = useState<'MongoDB' | 'Local JSON'>('Local JSON');
  
  // Overrides simulation calls
  const handleReloadSeeder = async () => {
    toast.loading('Flushing databases and running seed seeder script...');
    try {
      const response = await fetch(`${API_BASE}/api/drivers`);
      if (response.ok) {
        toast.success('✅ Database seeder flushed and successfully re-seeded.');
        refetch();
      }
    } catch (err) {
      toast.error('❌ Failed database seed reload: Server down.');
    }
  };

  const handleTriggerSOS = async () => {
    toast.error('🚨 SOS Safety Trigger triggered manually! Dispatching hazard alarms.');
    try {
      await fetch(`${API_BASE}/api/ai/logs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'EMERGENCY_SOS',
          message: 'Admin manual override: EMERGENCY SOS signal dispatched.',
          confidence: 100,
          sensors: ['Admin_Console']
        })
      });
      refetch();
    } catch (e) {
      console.error(e);
    }

  };

  return (
    <div className="relative min-h-screen bg-[#05050a] flex flex-col font-sans">
      <Header />
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-6 flex flex-col gap-6 relative z-10">
        
        <div>
          <span className="text-[10px] tracking-widest text-slate-500 font-bold uppercase">System Console</span>
          <h2 className="text-base font-bold text-white text-glow-blue">Onboard System Admin Override</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Diagnostic Stats / Telemetry Health (Left 5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* System Status cards */}
            <div className="glass-card rounded-xl p-5 border border-white/5 flex flex-col gap-4">
              <span className="text-[10px] tracking-widest text-slate-500 font-bold uppercase">HV Telemetry metrics</span>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-black/35 border border-white/5 rounded-lg p-3">
                  <div className="text-[9px] text-slate-500 uppercase font-bold leading-none">TPU temperature</div>
                  <div className="text-lg font-black text-white mt-1">42.5 &deg;C</div>
                  <div className="w-full bg-slate-800 rounded-full h-1 mt-1.5 overflow-hidden">
                    <div className="h-full bg-cyan" style={{ width: '42%' }} />
                  </div>
                </div>

                <div className="bg-black/35 border border-white/5 rounded-lg p-3">
                  <div className="text-[9px] text-slate-500 uppercase font-bold leading-none">TPU Utilization</div>
                  <div className="text-lg font-black text-white mt-1">18.2 %</div>
                  <div className="w-full bg-slate-800 rounded-full h-1 mt-1.5 overflow-hidden">
                    <div className="h-full bg-purple" style={{ width: '18%' }} />
                  </div>
                </div>

                <div className="bg-black/35 border border-white/5 rounded-lg p-3">
                  <div className="text-[9px] text-slate-500 uppercase font-bold leading-none">Database engine</div>
                  <div className="text-xs font-bold text-cyan mt-1.5 flex items-center gap-1">
                    <Database size={12} />
                    {dbStatus} Fallback
                  </div>
                </div>

                <div className="bg-black/35 border border-white/5 rounded-lg p-3">
                  <div className="text-[9px] text-slate-500 uppercase font-bold leading-none">Gateway API STATUS</div>
                  <div className="text-xs font-bold text-green-500 mt-1.5 flex items-center gap-1">
                    <ShieldCheck size={12} />
                    ONLINE (5000)
                  </div>
                </div>
              </div>
            </div>

            {/* Overrides commands */}
            <div className="glass-card rounded-xl p-5 border border-white/5 flex flex-col gap-3">
              <span className="text-[10px] tracking-widest text-slate-500 font-bold uppercase font-sans">Active Command overrides</span>
              
              <div className="flex flex-col gap-2 mt-1">
                <button
                  onClick={handleReloadSeeder}
                  className="w-full flex items-center gap-3 p-3 bg-slate-900 hover:bg-slate-800 border border-white/5 rounded-lg text-left text-xs font-bold text-white transition-all active:scale-95"
                >
                  <RefreshCw className="text-cyan animate-pulse-slow" size={16} />
                  <div>
                    <div>Flush & Re-seed Database</div>
                    <div className="text-[9px] text-slate-500 font-normal mt-0.5">Restore original 6 driver profiles & recent trip records.</div>
                  </div>
                </button>

                <button
                  onClick={handleTriggerSOS}
                  className="w-full flex items-center gap-3 p-3 bg-red-950/20 hover:bg-red-950/40 border border-red-500/30 rounded-lg text-left text-xs font-bold text-red-200 transition-all active:scale-95"
                >
                  <ShieldCheck className="text-red-500" size={16} />
                  <div>
                    <div>Simulate Emergency Crash SOS</div>
                    <div className="text-[9px] text-red-400/70 font-normal mt-0.5">Fire collision parameters, hazard LEDs, and auto GPS broadcast.</div>
                  </div>
                </button>
              </div>
            </div>

          </div>

          {/* Diagnostic system logs (Right 7 cols) */}
          <div className="lg:col-span-7 glass-card rounded-xl p-5 border border-white/5 flex flex-col h-[400px] relative">
            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <Terminal className="text-cyan animate-pulse" size={18} />
                <div>
                  <span className="text-[10px] tracking-widest text-slate-500 font-bold uppercase font-sans">Telemetry logs</span>
                  <h2 className="text-base font-bold text-white">Central System Log Registry</h2>
                </div>
              </div>
              <button 
                onClick={() => refetch()}
                className="bg-slate-900 hover:bg-slate-800 border border-slate-700 p-2 rounded-lg text-xs font-bold text-slate-300 transition-all active:scale-95"
              >
                Refresh
              </button>
            </div>

            {/* Terminal display */}
            <div className="flex-1 overflow-y-auto font-mono text-[10px] text-slate-300 py-3 scrollbar-thin">
              {logs && logs.length > 0 ? (
                <div className="flex flex-col gap-1.5">
                  {logs.map((log: any, index: number) => (
                    <div key={log.id || log._id || index} className="flex items-start gap-2 border-b border-white/5 pb-1">
                      <span className="text-cyan select-none flex-shrink-0">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
                      <span className="text-purple font-bold flex-shrink-0">[{log.type}]</span>
                      <p className="text-slate-300">{log.message}</p>
                      </div>
                  ))}

                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-500 font-bold">
                  NO Telemetry Logs Logged. Select a driver or trigger commands.
                </div>
              )}
            </div>
          </div>

        </div>

      </main>
    </div>
  );
}
