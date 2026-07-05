'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Radio, Smile, Cpu, Heart, Settings, ShieldAlert, Sparkles } from 'lucide-react';

interface PipelineNode {
  id: string;
  name: string;
  icon: any;
  category: 'sensing' | 'fusion' | 'actuation';
}

const NODES: PipelineNode[] = [
  { id: 'camera', name: 'Cabin Camera', icon: Camera, category: 'sensing' },
  { id: 'face', name: 'Face Recognition', icon: Smile, category: 'sensing' },
  { id: 'voice', name: 'Voice Frequency', icon: Radio, category: 'sensing' },
  { id: 'ble', name: 'BLE Proximity', icon: Radio, category: 'sensing' },
  { id: 'behavior', name: 'Behavior Analysis', icon: ShieldAlert, category: 'sensing' },
  { id: 'fusion', name: 'Fusion Engine', icon: Cpu, category: 'fusion' },
  { id: 'twin', name: 'Digital Twin Model', icon: Heart, category: 'fusion' },
  { id: 'hmi', name: 'HMI Personalization', icon: Settings, category: 'actuation' },
  { id: 'learning', name: 'Continuous Learning', icon: Sparkles, category: 'actuation' }
];

export default function EdgeAIVisualizer() {
  const [activeNodeId, setActiveNodeId] = useState<string>('idle');
  const [pipelineLogs, setPipelineLogs] = useState<string[]>([]);
  const activeColor = '#00b3cc';

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      const node = NODES[index];
      setActiveNodeId(node.id);
      
      const messages = [
        `Ingesting cabin camera 1080p stream at 30fps.`,
        `Analyzing facial features. Extracting landmark points...`,
        `Synthesizing voice audio. Signature frequency matches local parameters.`,
        `Scanning BLE RSSI strength. Phone signal proximity detected inside driver seat.`,
        `Monitoring eye blink frequencies and steering grip pressure.`,
        `Fusing biometrics: Face matching (98%), Voice matching (97%), BLE (99%).`,
        `Updating driver cognitive load profile and comfort preferences.`,
        `Deploying HMI preferences: seat motor adjustments, ambient LED tint, HVAC target.`,
        `Submitting behavioral metrics to Edge AI training pipeline.`
      ];

      const time = new Date().toLocaleTimeString();
      setPipelineLogs(prev => [`[${time}] ${messages[index]}`, ...prev].slice(0, 5));

      index = (index + 1) % NODES.length;
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full glass-card rounded-xl p-5 border border-border-dark flex flex-col gap-4 relative overflow-hidden bg-near-black">
      <div className="flex justify-between items-center">
        <div>
          <span className="text-[9px] tracking-widest text-slate-500 font-bold uppercase">Processing Pipeline</span>
          <h2 className="text-sm font-bold text-white">Edge AI Telemetry Flow</h2>
        </div>
        <span className="text-[9px] bg-cyan/10 border border-cyan/20 px-2 py-0.5 rounded text-cyan font-semibold flex items-center gap-1 animate-pulse">
          <Cpu size={10} />
          EDGE-PROCESSING ONBOARD
        </span>
      </div>

      {/* Nodes grid */}
      <div className="grid grid-cols-3 md:grid-cols-9 gap-4 py-4 relative">
        {NODES.map((node, idx) => {
          const isActive = activeNodeId === node.id;
          const NodeIcon = node.icon;
          
          return (
            <div key={node.id} className="flex flex-col items-center gap-2 text-center relative z-10">
              {/* Connector lines between nodes for desktop */}
              {idx < NODES.length - 1 && (
                <div className="hidden md:block absolute left-1/2 top-5 w-full h-[1px] bg-slate-800 -z-10">
                  {idx < NODES.findIndex(n => n.id === activeNodeId) && (
                    <motion.div 
                      className="h-full bg-[#0066cc]"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 0.5 }}
                    />
                  )}
                </div>
              )}

              <motion.div
                animate={isActive ? {
                  scale: [1, 1.1, 1],
                  borderColor: ['#0f1c30', activeColor, '#0f1c30'],
                } : {}}
                transition={{ repeat: Infinity, duration: 2 }}
                className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${
                  isActive 
                    ? 'border-cyan bg-cyan/10 text-cyan' 
                    : 'border-border-dark bg-[#0a0a0f] text-slate-400'
                }`}
              >
                <NodeIcon size={14} />
              </motion.div>
              
              <span className={`text-[8px] font-semibold tracking-tight transition-colors ${
                isActive ? 'text-cyan font-bold' : 'text-slate-500'
              }`}>
                {node.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* Terminal log logs display */}
      <div className="bg-black/40 border border-border-dark rounded-lg p-3 font-mono text-[9px] text-slate-300 flex flex-col gap-1 min-h-[90px] relative">
        <div className="absolute top-2 right-2 text-[7px] text-slate-500 font-bold uppercase">Live Logs</div>
        <AnimatePresence>
          {pipelineLogs.map((log, idx) => (
            <motion.div
              key={log}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className={`flex items-start gap-1 ${idx === 0 ? 'text-cyan' : 'text-slate-400'}`}
            >
              <span className="text-slate-600 select-none">&gt;&gt;</span>
              <span>{log}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
