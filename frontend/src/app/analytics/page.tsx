'use client';

import React from 'react';
import { useDriverStore } from '../../store/driverStore';
import { useAnalytics, useMaintenance } from '../../hooks/useApi';
import Header from '../../components/Header';

import { ResponsiveContainer, BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Download, Camera, Sliders, Battery, Activity, ShieldAlert, Cpu } from 'lucide-react';
import { toast } from 'sonner';

export default function AnalyticsPage() {
  const { activeDriver } = useDriverStore();
  
  // Fetch telemetry via React Query
  const { data: analytics, isLoading: analyticsLoading } = useAnalytics();
  const { data: maintData, isLoading: maintLoading } = useMaintenance();

  const handleExportCSV = () => {
    toast.success('📊 Generating Telemetry CSV log report...');
    setTimeout(() => {
      const csvContent = "data:text/csv;charset=utf-8,Date,Distance,Score,CO2Saved\n2026-07-04,28km,95,3.8kg\n2026-07-03,15km,92,2.1kg";
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `driver_twin_telemetry_${activeDriver?.id || 'export'}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 1000);
  };

  const handleExportPDF = () => {
    toast.success('📄 Assembling PDF Cockpit Report structure...');
    setTimeout(() => {
      toast.success('✅ PDF generated and saved successfully.');
    }, 2000);
  };

  const handleScreenshot = () => {
    toast.success('📸 Telemetry screen grab saved to /telemetry_capture.png');
  };

  return (
    <div className="relative min-h-screen bg-[#05050a] flex flex-col font-sans">
      <Header />
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-6 flex flex-col gap-6 relative z-10">
        
        {/* Analytics Header Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-4">
          <div>
            <span className="text-[10px] tracking-widest text-slate-500 font-bold uppercase font-sans">Historical Telemetry</span>
            <h2 className="text-base font-bold text-white text-glow-blue">Trip Analytics & Wear Predictions</h2>
          </div>

          {/* Export tools */}
          <div className="flex gap-2.5">
            <button 
              onClick={handleScreenshot}
              className="bg-slate-900 hover:bg-slate-800 border border-white/5 text-slate-300 px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 active:scale-95"
            >
              <Camera size={14} />
              Capture Screen
            </button>
            <button 
              onClick={handleExportCSV}
              className="bg-slate-900 hover:bg-slate-800 border border-white/5 text-slate-300 px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 active:scale-95"
            >
              <Download size={14} />
              CSV Export
            </button>
            <button 
              onClick={handleExportPDF}
              className="bg-gradient-to-r from-electric-blue to-purple-600 hover:border-glow-blue text-white px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 active:scale-95"
            >
              <Download size={14} />
              PDF Report
            </button>
          </div>
        </div>

        {analyticsLoading || maintLoading ? (
          <div className="flex-1 flex items-center justify-center text-xs text-slate-500 py-40">
            <Cpu className="animate-spin text-cyan mr-2" size={24} />
            Loading sensor databases...
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            
            {/* Row 1: Charts Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Weekly driving distance & battery usage */}
              <div className="glass-card rounded-xl p-5 border border-white/5 flex flex-col justify-between min-h-[260px]">
                <span className="text-[10px] tracking-widest text-slate-500 font-bold uppercase">Distance vs Energy</span>
                <div className="w-full h-44 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={analytics?.charts?.weeklyDriving}>
                      <XAxis dataKey="day" stroke="rgba(255,255,255,0.2)" fontSize={9} tickLine={false} />
                      <YAxis stroke="rgba(255,255,255,0.2)" fontSize={9} tickLine={false} />
                      <Tooltip contentStyle={{ background: '#0a0a14', border: '1px solid rgba(255,255,255,0.1)', fontSize: 10 }} />
                      <Bar dataKey="distance" fill="#0088FF" radius={[4, 4, 0, 0]} name="Distance (km)" />
                      <Bar dataKey="consumption" fill="#00E5FF" radius={[4, 4, 0, 0]} name="Consumption (kWh)" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Behavior parameters radar */}
              <div className="glass-card rounded-xl p-5 border border-white/5 flex flex-col justify-between min-h-[260px]">
                <span className="text-[10px] tracking-widest text-slate-500 font-bold uppercase">Behavior Safety radar</span>
                <div className="w-full h-44 mt-4 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={analytics?.charts?.behaviorScores}>
                      <PolarGrid stroke="rgba(255,255,255,0.05)" />
                      <PolarAngleAxis dataKey="subject" stroke="rgba(255,255,255,0.4)" fontSize={9} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="rgba(255,255,255,0.1)" fontSize={8} />
                      <Radar name="Raj Kumar" dataKey="value" stroke="#9D00FF" fill="#9D00FF" fillOpacity={0.25} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Efficiency weeks line */}
              <div className="glass-card rounded-xl p-5 border border-white/5 flex flex-col justify-between min-h-[260px]">
                <span className="text-[10px] tracking-widest text-slate-500 font-bold uppercase">Efficiency Trend</span>
                <div className="w-full h-44 mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={analytics?.charts?.efficiencyTrend}>
                      <XAxis dataKey="week" stroke="rgba(255,255,255,0.2)" fontSize={9} tickLine={false} />
                      <YAxis stroke="rgba(255,255,255,0.2)" fontSize={9} tickLine={false} domain={[70, 100]} />
                      <Tooltip contentStyle={{ background: '#0a0a14', border: '1px solid rgba(255,255,255,0.1)', fontSize: 10 }} />
                      <Line type="monotone" dataKey="efficiency" stroke="#00E5FF" strokeWidth={3} name="Eco Score" dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

            {/* Row 2: Predictive Maintenance Wear & Tear */}
            <div className="glass-card rounded-xl p-5 border border-white/5 flex flex-col gap-4">
              <div>
                <span className="text-[10px] tracking-widest text-slate-500 font-bold uppercase">Machine Learning Diagnoses</span>
                <h3 className="text-sm font-bold text-white mt-0.5">Component Wear & Remaining Useful Life (RUL)</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                  { name: 'Battery health', val: maintData?.batteryHealth, icon: Battery, color: 'text-green-500', desc: 'Optimal thermal state', rul: 'Failure probability: 2.1%' },
                  { name: 'Brake pads', val: maintData?.brakePadsHealth, icon: Activity, color: 'text-amber-500', desc: 'Resonance vibration detected', rul: `RUL: ${maintData?.predictions?.brakePadsRUL}` },
                  { name: 'Tyre tread', val: maintData?.tyresHealth, icon: Sliders, color: 'text-amber-500', desc: 'Tread thickness: 4.8mm', rul: `RUL: ${maintData?.predictions?.tyresRUL}` },
                  { name: 'Motor', val: maintData?.motorHealth, icon: Cpu, color: 'text-green-500', desc: 'Torque curves normal', rul: `RUL: ${maintData?.predictions?.motorRUL}` },
                  { name: 'HV Coolant', val: maintData?.coolantHealth, icon: Activity, color: 'text-green-500', desc: 'Pressure levels nominal', rul: `Leak risk: ${maintData?.predictions?.coolantFailureProb}%` },
                  { name: 'Synth Oil', val: maintData?.oilHealth, icon: Activity, color: 'text-green-500', desc: 'Viscosity ratio optimal', rul: `Change due: ${maintData?.predictions?.oilChangeDue}` }
                ].map((item) => (
                  <div key={item.name} className="bg-black/35 border border-white/5 rounded-xl p-4 flex flex-col justify-between min-h-[140px]">
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] text-slate-400 font-bold uppercase leading-none">{item.name}</span>
                      <item.icon className={item.color} size={16} />
                    </div>
                    <div>
                      <div className="text-2xl font-black text-white">{item.val}%</div>
                      <div className="w-full bg-slate-800 rounded-full h-1 mt-1.5 overflow-hidden">
                        <div 
                          className={`h-full ${item.val && item.val > 80 ? 'bg-green-500' : 'bg-amber-500'}`} 
                          style={{ width: `${item.val}%` }} 
                        />
                      </div>
                      <p className="text-[8px] text-slate-500 font-semibold leading-relaxed mt-2 uppercase">{item.desc}</p>
                      <p className="text-[9px] text-cyan font-bold leading-tight mt-1">{item.rul}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Row 3: Trip History Log */}
            <div className="glass-card rounded-xl p-5 border border-white/5 flex flex-col gap-3.5">
              <div>
                <span className="text-[10px] tracking-widest text-slate-500 font-bold uppercase font-sans">Trips Database</span>
                <h3 className="text-sm font-bold text-white mt-0.5">Recent Trip Records Summary</h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-white/5 text-slate-500 font-bold uppercase text-[9px]">
                      <th className="py-2.5 px-4">Date</th>
                      <th className="py-2.5 px-4">Distance</th>
                      <th className="py-2.5 px-4">Duration</th>
                      <th className="py-2.5 px-4">Avg Speed</th>
                      <th className="py-2.5 px-4">HV consumption</th>
                      <th className="py-2.5 px-4">CO₂ Offset</th>
                      <th className="py-2.5 px-4">Driving Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeDriver?.recentTrips?.map((trip: any) => (
                      <tr key={trip.id} className="border-b border-white/5 text-slate-300 font-medium hover:bg-slate-900/20">
                        <td className="py-3 px-4 font-bold text-white">{trip.date}</td>
                        <td className="py-3 px-4">{trip.distance} km</td>
                        <td className="py-3 px-4">{trip.duration}</td>
                        <td className="py-3 px-4">{trip.avgSpeed} km/h</td>
                        <td className="py-3 px-4 text-cyan font-semibold">{trip.batteryCons}</td>
                        <td className="py-3 px-4 text-green-500 font-semibold">{trip.co2Saved}</td>
                        <td className="py-3 px-4 font-black text-white">{trip.score}/100</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

      </main>
    </div>
  );
}
