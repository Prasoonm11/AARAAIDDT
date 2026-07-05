'use client';
// Triggering clean Vercel deployment with env variables

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Cpu, Eye, ShieldAlert, Sparkles, ArrowRight, Layers, HelpCircle, Activity } from 'lucide-react';

export default function LandingPage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Background particles animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let particles: { x: number; y: number; size: number; speedX: number; speedY: number; color: string }[] = [];

    const colors = ['rgba(0,136,255,0.3)', 'rgba(0,229,255,0.3)', 'rgba(157,0,255,0.2)'];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Seed particles
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.015)';
      ctx.lineWidth = 1;
      const size = 50;
      for (let x = 0; x < canvas.width; x += size) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += size) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Move & draw particles
      particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.shadowBlur = 0;

      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  const features = [
    { title: 'Biometric Driver Recognition', desc: 'Instant facial, vocal, and BLE key identification directly on vehicle edge CPU.', icon: Eye },
    { title: 'Intelligent personalization', desc: 'Auto-loads custom seat recline, mirror angles, and styling themes per driver profile.', icon: Sparkles },
    { title: 'Selective Climate Controls', desc: 'Intelligent AC and blower controls that react to styles, timings, and custom voice overrides.', icon: Layers },
    { title: 'Safety Fatigue Shield', desc: 'Biometric alerts that activate dim ambient safety lighting and upbeat playlists during high drowsiness.', icon: ShieldAlert },
    { title: 'NLP AI Voice Assistant', desc: 'Natural language speech and text dialogue processing to command vehicle components.', icon: HelpCircle },
    { title: 'System Logs Registry', desc: 'Central system registry tracking telemetry records, database actions, and API events.', icon: Activity }
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#030306] overflow-x-hidden flex flex-col font-sans">
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Landing Header */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-electric-blue to-cyan flex items-center justify-center font-bold text-black text-sm tracking-tighter">
            T
          </div>
          <div>
            <h1 className="text-sm font-bold uppercase tracking-widest text-white leading-none">Tata Technologies</h1>
            <span className="text-[10px] text-cyan font-bold tracking-wider uppercase">Future Mobility Innovation</span>
          </div>
        </div>
        
        <Link 
          href="/login"
          className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-xs px-5 py-2.5 rounded-lg transition-all active:scale-95 flex items-center gap-2"
        >
          Enter Simulator Demo
          <ArrowRight size={14} />
        </Link>
      </header>

      {/* Hero Section */}
      <section className="flex-1 w-full max-w-6xl mx-auto px-6 pt-16 pb-20 relative z-10 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center gap-6"
        >
          {/* Tag badge */}
          <div className="bg-electric-blue/10 border border-electric-blue/30 text-electric-blue text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1.5 animate-pulse">
            <Cpu size={12} />
            Edge AI Vehicle Personalization
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-tight max-w-4xl tracking-tight">
            Autonomous Driver Recognition & <br/>
            <span className="bg-gradient-to-r from-electric-blue via-cyan to-purple text-transparent bg-clip-text text-glow-cyan">
              AI-Powered Driver Digital Twin
            </span>
          </h2>
          
          <p className="text-sm md:text-base text-slate-400 max-w-2xl leading-relaxed mt-2">
            A premium, animated software prototype demonstrating continuous biometric learning, predictive cockpit personalization, fatigue guard, and fleet telemetry for Next-Gen luxury cars.
          </p>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-4 mt-6 justify-center">
            <Link 
              href="/login"
              className="bg-gradient-to-r from-electric-blue to-purple-600 hover:border-glow-blue text-white font-bold px-8 py-3.5 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/20 text-sm flex items-center gap-2"
            >
              Launch Live Cockpit
              <ArrowRight size={16} />
            </Link>
            <button
              onClick={() => {
                document.getElementById('guide-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold px-8 py-3.5 rounded-xl transition-all hover:scale-105 active:scale-95 text-sm flex items-center gap-2"
            >
              How to Use Simulator
              <HelpCircle size={16} />
            </button>
          </div>
        </motion.div>

        {/* Animated Vector Car Outline */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="w-full max-w-3xl mt-16 aspect-[16/7] relative border border-white/5 rounded-2xl bg-slate-900/10 backdrop-blur-sm overflow-hidden flex items-center justify-center p-6"
        >
          <div className="absolute inset-0 grid-bg opacity-15" />
          {/* Sleek dashboard mock layout mockup */}
          <div className="w-full h-full glass-card border border-white/5 rounded-xl flex flex-col justify-between p-6">
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-cyan animate-pulse glow-dot" />
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">SYSTEM INITIALIZED</span>
              </div>
              <span className="text-[10px] text-cyan font-bold tracking-widest font-mono">TATA_AI_PILOT_v1.0</span>
            </div>

            {/* Futuristic layout representation */}
            <div className="grid grid-cols-3 gap-6 flex-1 py-6 items-center">
              <div className="border border-white/5 bg-slate-900/25 p-3 rounded-lg flex flex-col gap-2">
                <div className="w-6 h-6 rounded bg-cyan/15 flex items-center justify-center text-cyan"><Eye size={12}/></div>
                <span className="text-[9px] text-slate-500 font-bold uppercase">Biometric Authenticator</span>
                <div className="text-xs font-bold text-white">Edge-Inference Active</div>
              </div>
              <div className="border border-white/5 bg-slate-900/25 p-3 rounded-lg flex flex-col gap-2">
                <div className="w-6 h-6 rounded bg-purple-600/15 flex items-center justify-center text-purple"><Sparkles size={12}/></div>
                <span className="text-[9px] text-slate-500 font-bold uppercase">Digital Twin Engine</span>
                <div className="text-xs font-bold text-white">98.2% Accuracy Calibration</div>
              </div>
              <div className="border border-white/5 bg-slate-900/25 p-3 rounded-lg flex flex-col gap-2">
                <div className="w-6 h-6 rounded bg-emerald-500/15 flex items-center justify-center text-green-500"><Layers size={12}/></div>
                <span className="text-[9px] text-slate-500 font-bold uppercase">Cockpit personalization</span>
                <div className="text-xs font-bold text-white">Can-Bus Synced</div>
              </div>
            </div>

            <div className="text-[9px] text-slate-500 text-left leading-none uppercase font-bold tracking-widest">
              Tata Technologies Hackathon Prototype &bull; Mercedes MBUX + Tesla UI Theme
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="w-full bg-[#06060c] border-t border-white/5 py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[10px] text-cyan font-black uppercase tracking-widest">Interactive Features</span>
            <h3 className="text-2xl md:text-3.5xl font-black text-white mt-1 text-glow-blue">Engineered Core Capabilities</h3>
            <p className="text-xs md:text-sm text-slate-500 mt-2 max-w-xl mx-auto">
              Simulating continuous driver state adaptations via connected real-time panels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.title} className="glass-card glass-card-hover rounded-xl p-6 flex flex-col gap-3">
                  <div className="w-9 h-9 rounded-lg bg-electric-blue/15 flex items-center justify-center text-electric-blue">
                    <Icon size={18} />
                  </div>
                  <h4 className="text-sm font-bold text-white">{feat.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Simulator Guide */}
      <section id="guide-section" className="w-full bg-[#030306] border-t border-white/5 py-20 relative z-10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[10px] text-cyan font-black uppercase tracking-widest">User Tutorial</span>
            <h3 className="text-2xl md:text-3.5xl font-black text-white mt-1 text-glow-blue">How to Use the Simulator</h3>
            <p className="text-xs md:text-sm text-slate-500 mt-2 max-w-xl mx-auto">
              Follow these simple steps to explore the AI Driver Digital Twin cockpit capabilities.
            </p>
          </div>

          <div className="flex flex-col gap-20">
            
            {/* Step 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="flex flex-col gap-4 text-left order-2 lg:order-1">
                <span className="text-[10px] text-cyan font-bold uppercase tracking-wider font-mono">Step 01 / Biometric Entry</span>
                <h4 className="text-lg md:text-xl font-bold text-white leading-tight">Select an Operational Driver Profile</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Start by choosing one of the three configured driver profiles on the centered login panel:
                </p>
                <ul className="list-disc list-inside text-xs text-slate-400 flex flex-col gap-2 pl-2">
                  <li><strong>Driver (Raj Kumar):</strong> Defensive telemetry, electric blue cockpit aesthetics.</li>
                  <li><strong>Owner (Male - Prasoon Mathur):</strong> Custom technical theme, crimson color profile.</li>
                  <li><strong>Owner (Female - Aditi Sharma):</strong> Sporty driving profile, cyan-purple cockpit layout.</li>
                </ul>
                <p className="text-xs text-slate-500 italic mt-1 leading-relaxed">
                  Once clicked, the simulator verifies your facial and vocal biometric tables, establishing a secure connection to the MongoDB cluster database.
                </p>
              </div>
              <div className="order-1 lg:order-2 border border-white/10 rounded-xl overflow-hidden shadow-2xl shadow-cyan/5 bg-slate-950 p-2 transition-all hover:border-cyan/35">
                <img src="/screenshot1.png" alt="Driver Selection Screen" className="w-full h-auto rounded-lg object-cover" />
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="border border-white/10 rounded-xl overflow-hidden shadow-2xl shadow-cyan/5 bg-slate-950 p-2 transition-all hover:border-cyan/35">
                <img src="/screenshot2.png" alt="Simulator Dashboard Telemetry" className="w-full h-auto rounded-lg object-cover" />
              </div>
              <div className="flex flex-col gap-4 text-left">
                <span className="text-[10px] text-cyan font-bold uppercase tracking-wider font-mono">Step 02 / Telemetry Driving</span>
                <h4 className="text-lg md:text-xl font-bold text-white leading-tight">Trigger Preset Drives & Monitor Cockpit HUD</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Inside the simulator console, engage one of the drive presets (Calm AM, Aggr PM, Fun Night) or build a Custom Manual drive:
                </p>
                <ul className="list-disc list-inside text-xs text-slate-400 flex flex-col gap-2 pl-2">
                  <li><strong>Live Speedometer:</strong> Watch the HUD speedometer accelerate up to target driving speeds.</li>
                  <li><strong>Intelligent AC Climate:</strong> Binds automatically to drive styles and timing (e.g. setting cooler targets during afternoon aggressive runs).</li>
                  <li><strong>Fatigue Safety Overrides:</strong> Setting fatigue to High triggers automatic cold climate ventilation and alerts.</li>
                  <li><strong>Route ETA reduction:</strong> Route travel times decrement dynamically every 15 seconds to simulate drive progress.</li>
                </ul>
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="flex flex-col gap-4 text-left order-2 lg:order-1">
                <span className="text-[10px] text-cyan font-bold uppercase tracking-wider font-mono">Step 03 / AI Control</span>
                <h4 className="text-lg md:text-xl font-bold text-white leading-tight">Interact with AI Voice & Speech Controls</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Use the natural language dialogue logs panel to customize your environment. Click the Microphone icon to speak or type commands:
                </p>
                <ul className="list-disc list-inside text-xs text-slate-400 flex flex-col gap-2 pl-2">
                  <li><strong>AC Controls:</strong> Speak <em>"set AC temperature to 27"</em> or <em>"set blower speed to 2"</em> to update variables independently.</li>
                  <li><strong>Ambient Lights & Music:</strong> Ask the AI to <em>"change ambient color to purple"</em> or <em>"play jazz music"</em>.</li>
                  <li><strong>Waypoint Routing:</strong> Ask to <em>"navigate to school"</em> or <em>"give directions to movie theatre"</em> to update recommended HUD routes.</li>
                </ul>
              </div>
              <div className="order-1 lg:order-2 border border-white/10 rounded-xl overflow-hidden shadow-2xl shadow-cyan/5 bg-slate-950 p-6 transition-all hover:border-cyan/35 flex items-center justify-center min-h-[220px]">
                <div className="glass-card rounded-lg p-5 border border-white/5 bg-near-black flex flex-col gap-3 text-center max-w-sm">
                  <div className="w-10 h-10 rounded-full bg-cyan/15 flex items-center justify-center text-cyan mx-auto animate-pulse">
                    <Cpu size={16} />
                  </div>
                  <h5 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Natural Language Processing Engine</h5>
                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    Connected to a dynamic regex word boundary parser, mapping instructions to specific JSON payload actions immediately.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Meet the Team / Hackathon metadata */}
      <footer className="w-full border-t border-white/5 bg-[#030306] py-12 relative z-10 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="font-bold text-slate-400">Team TAiCreato - Prasoon Mathur</div>
            <div className="text-[10px] mt-1">Automatic Biometric Driver Personalization Platform</div>
          </div>
          <div>
            Next.js 15 &bull; Express.js &bull; MongoDB Cloud &bull; Framer Motion
          </div>
        </div>
      </footer>
    </div>
  );
}



