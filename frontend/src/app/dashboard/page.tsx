'use client';

import React, { useState, useEffect } from 'react';
import { useDriverStore } from '../../store/driverStore';
import Header from '../../components/Header';
import Car3D from '../../components/Car3D';
import Speedometer from '../../components/Speedometer';
import CockpitMap from '../../components/CockpitMap';
import { Volume2, Palette, Square, Terminal, ShieldAlert, Sparkles, Navigation, Mic, Wind, Thermometer, Fan } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { useVoiceAssistant } from '../../hooks/useApi';


export default function Dashboard() {
  const { 
    simulation, 
    startDemo, 
    startManualDemo, 
    updateSimulationParam, 
    stopSimulation,
    alerts,
    addVoiceMessage,
    isVoiceSpeaking
  } = useDriverStore();

  const { activeDemo, timing, style, urgency, fatigue, speed, isBraking, recommendedRoutes, ambientColor, ambientBrightness, musicTrack, logs, climateTemp, climateFanSpeed } = simulation;

  const voiceMutation = useVoiceAssistant();
  const [isListening, setIsListening] = useState(false);
  const [inputText, setInputText] = useState('');



  const startSpeechRecognition = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsListening(true);
      toast.info("🎤 Microphone listening simulation initiated...");
      
      const presetCommands = [
        "I'm feeling sleepy.",
        "Navigate to office.",
        "Turn on AC.",
        "What's my battery?",
        "Find charging station.",
        "Schedule service."
      ];
      const randomCommand = presetCommands[Math.floor(Math.random() * presetCommands.length)];
      
      setTimeout(() => {
        setIsListening(false);
        addVoiceMessage({ role: 'user', text: randomCommand });
        voiceMutation.mutate(randomCommand);
      }, 2000);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      toast.info("🎤 Listening... Speak your command.");
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setIsListening(false);
      addVoiceMessage({ role: 'user', text: transcript });
      voiceMutation.mutate(transcript);
    };

    recognition.onerror = () => {
      setIsListening(false);
      toast.error("❌ Mic access blocked or unsupported in current container.");
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  // Track progress bar on Audio Controller
  const [musicProgress, setMusicProgress] = useState(30);
  useEffect(() => {
    if (activeDemo === 'none') return;
    const interval = setInterval(() => {
      setMusicProgress((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [activeDemo]);

  // Ambient Colors setup
  const ambientColors = [
    { name: 'Sober Blue', hex: '#0066cc' },
    { name: 'Sober Cyan', hex: '#00b3cc' },
    { name: 'Sober Purple', hex: '#7700cc' },
    { name: 'Sober Crimson', hex: '#cc0044' },
    { name: 'Sober Emerald', hex: '#009944' }
  ];

  // State hook for 3s Adaptation Popup in Center
  const [adaptationPopup, setAdaptationPopup] = useState<{
    visible: boolean;
    music: string;
    color: string;
    colorName: string;
  }>({
    visible: false,
    music: '',
    color: '',
    colorName: ''
  });

  const getColorName = (hex: string) => {
    const found = ambientColors.find(c => c.hex.toLowerCase() === hex.toLowerCase());
    return found ? found.name : 'Sober Color';
  };

  // Watch for Changes in Song or Ambient Light
  useEffect(() => {
    if (activeDemo === 'none') return; // Do not show popup on ignition standby
    
    setAdaptationPopup({
      visible: true,
      music: musicTrack,
      color: ambientColor,
      colorName: getColorName(ambientColor)
    });

    const timer = setTimeout(() => {
      setAdaptationPopup(prev => ({ ...prev, visible: false }));
    }, 3000);

    return () => clearTimeout(timer);
  }, [musicTrack, ambientColor]);

  // Adjust ambient parameters manually
  const handleColorSelect = (colorHex: string) => {
    if (activeDemo !== 'manual') {
      toast.warning('⚠️ Switch to Manual Drive to override parameters.');
      return;
    }
    useDriverStore.setState((state) => ({
      simulation: {
        ...state.simulation,
        ambientColor: colorHex
      }
    }));
  };

  const handleBrightnessChange = (val: number) => {
    if (activeDemo !== 'manual') {
      toast.warning('⚠️ Switch to Manual Drive to override parameters.');
      return;
    }
    useDriverStore.setState((state) => ({
      simulation: {
        ...state.simulation,
        ambientBrightness: val
      }
    }));
  };

  return (
    <div className="relative h-screen bg-near-black flex flex-col font-sans overflow-hidden text-white">
      {/* Background Mesh */}
      <div className="absolute inset-0 grid-bg opacity-5 pointer-events-none" />

      {/* Header (Fixed height) */}
      <div className="flex-shrink-0">
        <Header />
      </div>

      {/* Grid container taking all remaining height */}
      <div className="flex-1 h-[calc(100vh-3.5rem)] min-h-0 flex gap-4 p-4 overflow-hidden relative">
        
        {/* Central 3-second Adaptation Popup Overlay */}
        <AnimatePresence>
          {adaptationPopup.visible && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              exit={{ opacity: 0, scale: 0.95, x: '-50%', y: '-50%' }}
              transition={{ duration: 0.2 }}
              className="absolute top-[35%] left-1/2 z-50 bg-[#07070b]/95 backdrop-blur-md border border-cyan/40 px-6 py-4 rounded-xl shadow-2xl flex flex-col items-center gap-3 max-w-sm text-center"
            >
              <div className="flex items-center gap-2 text-cyan">
                <Sparkles size={16} className="animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-widest">AI Cockpit Adaptation</span>
              </div>
              <div className="flex flex-col gap-1 mt-1">
                <div className="text-[10px] text-slate-400">Ambient Lighting synchronized:</div>
                <div className="text-xs font-bold text-white flex items-center gap-2 justify-center mt-0.5">
                  <div className="w-2.5 h-2.5 rounded-full border border-white/20" style={{ backgroundColor: adaptationPopup.color }} />
                  {adaptationPopup.colorName}
                </div>
                <div className="text-[10px] text-slate-400 mt-2">Personalized media loaded:</div>
                <div className="text-xs font-black text-white italic truncate max-w-[280px] mt-0.5">
                  "{adaptationPopup.music}"
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ================= LEFT SIDE PANEL (26% width) ================= */}
        <div className="w-[26%] flex flex-col gap-4 min-h-0 flex-shrink-0">
          
          {/* Drive Simulator Controller */}
          <div className="glass-card rounded-xl p-4 border border-border-dark flex flex-col gap-3.5 flex-shrink-0">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[7px] tracking-widest text-slate-500 font-bold uppercase leading-none">Simulation Console</span>
                <h2 className="text-xs font-black text-white mt-1 leading-none">Cockpit Preset Drives</h2>
              </div>
              <span className={`text-[8px] px-2 py-0.5 rounded font-black uppercase ${
                activeDemo === 'none' 
                  ? 'bg-slate-900 border border-slate-700 text-slate-400' 
                  : 'bg-blue-500/10 border border-blue-500/35 text-cyan animate-pulse'
              }`}>
                {activeDemo === 'none' ? 'Ignition Off' : activeDemo.toUpperCase()}
              </span>
            </div>

            {/* Preset drive buttons */}
            <div className="flex flex-col gap-2">
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => startDemo('calm-morning')}
                  className={`text-[9px] py-2 rounded-lg border font-bold transition-all active:scale-95 ${
                    activeDemo === 'calm-morning'
                      ? 'bg-cyan border-cyan text-black shadow shadow-cyan/20'
                      : 'bg-slate-900/60 border-border-dark text-slate-400 hover:text-white'
                  }`}
                >
                  A- Calm AM
                </button>
                <button
                  onClick={() => startDemo('aggressive-evening')}
                  className={`text-[9px] py-2 rounded-lg border font-bold transition-all active:scale-95 ${
                    activeDemo === 'aggressive-evening'
                      ? 'bg-cyan border-cyan text-black shadow shadow-cyan/20'
                      : 'bg-slate-900/60 border-border-dark text-slate-400 hover:text-white'
                  }`}
                >
                  B- Aggr PM
                </button>
                <button
                  onClick={() => startDemo('fun-night')}
                  className={`text-[9px] py-2 rounded-lg border font-bold transition-all active:scale-95 ${
                    activeDemo === 'fun-night'
                      ? 'bg-cyan border-cyan text-black shadow shadow-cyan/20'
                      : 'bg-slate-900/60 border-border-dark text-slate-400 hover:text-white'
                  }`}
                >
                  C- Fun Night
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={startManualDemo}
                  className={`flex-1 text-[9px] py-2 rounded-lg border font-bold transition-all active:scale-95 ${
                    activeDemo === 'manual'
                      ? 'bg-cyan border-cyan text-black shadow shadow-cyan/20'
                      : 'bg-slate-900/60 border-border-dark text-slate-400 hover:text-white'
                  }`}
                >
                  Custom Manual Drive
                </button>
                {activeDemo !== 'none' && (
                  <button
                    onClick={stopSimulation}
                    className="bg-red-500/10 border border-red-500/30 hover:bg-red-500 hover:text-black text-red-500 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center"
                    title="Stop Drive"
                  >
                    <Square size={12} fill="currentColor" />
                  </button>
                )}
              </div>
            </div>

            {/* Manual Parameter dials */}
            <div className={`flex flex-col gap-2 pt-2 border-t border-white/5 transition-opacity duration-300 ${
              activeDemo === 'manual' ? 'opacity-100 pointer-events-auto' : 'opacity-35 pointer-events-none'
            }`}>
              <div className="grid grid-cols-2 gap-2 text-[8px] font-bold">
                
                {/* Timing */}
                <div className="flex flex-col gap-1">
                  <span className="text-slate-500">TIMING</span>
                  <select
                    value={timing}
                    onChange={(e) => updateSimulationParam({ timing: e.target.value as any })}
                    className="bg-slate-900 border border-border-dark rounded p-1.5 text-white"
                  >
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Evening">Evening</option>
                    <option value="Night">Night</option>
                  </select>
                </div>

                {/* Style */}
                <div className="flex flex-col gap-1">
                  <span className="text-slate-500">STYLE</span>
                  <select
                    value={style}
                    onChange={(e) => updateSimulationParam({ style: e.target.value as any })}
                    className="bg-slate-900 border border-border-dark rounded p-1.5 text-white"
                  >
                    <option value="Calm">Calm</option>
                    <option value="Aggressive">Aggressive</option>
                    <option value="Fun">Fun</option>
                  </select>
                </div>

                {/* Fatigue */}
                <div className="flex flex-col gap-1">
                  <span className="text-slate-500">FATIGUE LEVEL</span>
                  <select
                    value={fatigue}
                    onChange={(e) => updateSimulationParam({ fatigue: e.target.value as any })}
                    className="bg-slate-900 border border-border-dark rounded p-1.5 text-white"
                  >
                    <option value="Low">Low (Calm)</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>

                {/* Urgency */}
                <div className="flex flex-col gap-1">
                  <span className="text-slate-500">URGENCY TO REACH</span>
                  <select
                    value={urgency}
                    onChange={(e) => updateSimulationParam({ urgency: e.target.value as any })}
                    className="bg-slate-900 border border-border-dark rounded p-1.5 text-white"
                  >
                    <option value="Not urgent">Not Urgent</option>
                    <option value="Moderate">Moderate</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>

              </div>
            </div>
          </div>

          {/* Speedometer telemetry card */}
          <div className="flex-shrink-0">
            <Speedometer />
          </div>

          {/* Text-based Route Options Card */}
          <div className="flex-1 min-h-0">
            <CockpitMap />
          </div>

        </div>

        {/* ================= CENTER COLUMN (44% width) ================= */}
        <div className="w-[44%] flex flex-col gap-4 min-h-0">
          
          {/* Chassis Canvas visualization (reduced height container) */}
          <div className="flex-shrink-0">
            <Car3D />
          </div>

          {/* AI Voice Assistant (reduced height: 190px) */}
          <div className="flex-1 min-h-0 flex flex-col bg-black/10 border border-border-dark rounded-xl overflow-hidden p-4 relative">
            <div className="absolute top-2.5 left-4 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan glow-dot animate-pulse" />
              <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider leading-none">Alexa Dialogue Logs</span>
            </div>

            <div className="absolute top-2.5 right-4 flex items-center gap-1.5">
              {(isListening || isVoiceSpeaking) && (
                <div className="flex gap-0.5 items-end h-3 mr-1">
                  {[...Array(4)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [3, 10, 3] }}
                      transition={{
                        repeat: Infinity,
                        duration: 0.6 + i * 0.1,
                        ease: "easeInOut"
                      }}
                      className={`w-0.5 rounded-full ${isListening ? 'bg-red-500' : 'bg-cyan'}`}
                    />
                  ))}
                </div>
              )}
              <span className={`text-[8px] font-bold uppercase tracking-wider leading-none ${
                isListening ? 'text-red-500 animate-pulse' : isVoiceSpeaking ? 'text-cyan animate-pulse' : 'text-slate-400'
              }`}>
                {isListening ? 'RECORDING VOICE' : isVoiceSpeaking ? 'AI SPEAKING' : 'System Standby'}
              </span>
            </div>
            
            {/* Voice chat wrapper (using reactive voiceDialogue from store) */}
            <div className="flex-1 overflow-y-auto mt-5 mb-2.5 text-[10px] space-y-2.5 pr-1 font-sans scrollbar-thin">
              {useDriverStore((state) => state.voiceDialogue).slice(-5).map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex flex-col rounded p-2.5 max-w-[90%] leading-relaxed ${
                    msg.role === 'user' 
                      ? 'self-end bg-blue-500/10 border border-blue-900/30 text-white ml-auto' 
                      : 'self-start bg-slate-900/50 border border-white/5 text-slate-300'
                  }`}
                >
                  <span className={`text-[7px] font-bold uppercase tracking-wider mb-0.5 ${
                    msg.role === 'user' ? 'text-blue-400' : 'text-cyan'
                  }`}>
                    {msg.role === 'user' ? 'Driver' : 'AI Assistant'}
                  </span>
                  <p>{msg.text}</p>
                </div>
              ))}
            </div>

            {/* Voice inputs form */}
            <div className="flex gap-2 flex-shrink-0 items-center">
              <button
                onClick={startSpeechRecognition}
                className={`p-2 rounded-lg border transition-all flex items-center justify-center flex-shrink-0 ${
                  isListening 
                    ? 'bg-red-500/20 border-red-500/60 text-red-500 animate-pulse' 
                    : 'bg-slate-900 border-border-dark text-slate-400 hover:text-white hover:border-slate-600'
                }`}
                title="Speak to AI"
              >
                <Mic size={14} className={isListening ? 'animate-bounce' : ''} />
              </button>

              <input
                type="text"
                placeholder={isListening ? "Listening... Speak now." : "Talk to assistant or ask route updates..."}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    if (!inputText.trim()) return;
                    addVoiceMessage({ role: 'user', text: inputText });
                    voiceMutation.mutate(inputText);
                    setInputText('');
                  }
                }}
                disabled={isListening}
                className="flex-1 bg-black/45 border border-border-dark rounded px-2.5 py-1.5 text-[10px] text-white focus:outline-none focus:border-cyan/40"
              />
              <button 
                onClick={() => {
                  if (!inputText.trim()) {
                    addVoiceMessage({ role: 'user', text: 'Status update' });
                    voiceMutation.mutate('Status update');
                  } else {
                    addVoiceMessage({ role: 'user', text: inputText });
                    voiceMutation.mutate(inputText);
                    setInputText('');
                  }
                }}
                className="bg-slate-900 hover:bg-slate-800 border border-border-dark px-3 py-1.5 rounded text-[10px] font-bold text-slate-300 transition-colors"
              >
                Send
              </button>
            </div>
          </div>

          {/* Dynamic Intelligent Climate Control (AC) Widget */}
          <div className="h-[125px] flex-shrink-0 glass-card rounded-xl p-3 border border-border-dark flex flex-col justify-between bg-near-black">
            <div className="flex justify-between items-start flex-shrink-0">
              <div>
                <span className="text-[6.5px] tracking-widest text-slate-500 font-bold uppercase leading-none">HVAC Edge Automation</span>
                <h3 className="text-[10px] font-black text-white flex items-center gap-1.5 mt-0.5 leading-none">
                  <Wind size={10} className="text-cyan animate-pulse" />
                  Intelligent Climate Control
                </h3>
              </div>
              <span className="text-[7px] bg-blue-500/10 border border-blue-500/25 px-1.5 py-0.5 rounded text-cyan font-bold uppercase leading-none">
                {style} Mode
              </span>
            </div>

            {/* Core Temp and Fan speed visualizers */}
            <div className="flex-1 my-1.5 flex items-center justify-around gap-2.5">
              
              {/* Temperature block */}
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-slate-900 border border-border-dark rounded-lg flex items-center justify-center text-cyan shadow-inner">
                  <Thermometer size={14} className="animate-pulse" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[6px] text-slate-500 font-bold uppercase leading-none">Target Temp</span>
                  <span className="text-base font-black text-white mt-0.5 leading-none tracking-tight">
                    {climateTemp.toFixed(1)}<span className="text-cyan text-[8px] ml-0.5">°C</span>
                  </span>
                  <span className="text-[5.5px] text-slate-400 font-semibold leading-none mt-0.5 uppercase">Auto Sync</span>
                </div>
              </div>

              {/* Center Divider line */}
              <div className="w-[1px] h-6 bg-white/5" />

              {/* Fan Speed block */}
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-slate-900 border border-border-dark rounded-lg flex items-center justify-center text-cyan shadow-inner">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      repeat: Infinity,
                      duration: climateFanSpeed === 6 ? 0.5 : climateFanSpeed >= 4 ? 0.9 : climateFanSpeed >= 2 ? 1.6 : 2.8,
                      ease: "linear"
                    }}
                  >
                    <Fan size={14} />
                  </motion.div>
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[6px] text-slate-500 font-bold uppercase leading-none">Blower Speed</span>
                  <span className="text-[10px] font-black text-white mt-0.5 leading-none uppercase">
                    Level {climateFanSpeed}
                  </span>
                  {/* Progress segment bars */}
                  <div className="flex gap-0.5 mt-1 h-[3px]">
                    {[...Array(6)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-2 h-full rounded-sm ${
                          i < climateFanSpeed ? 'bg-cyan' : 'bg-slate-800'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* AQS and Status footer info */}
            <div className="text-[7.5px] text-slate-400 leading-normal border-t border-white/5 pt-1.5 flex justify-between items-center flex-shrink-0">
              <span className="font-bold uppercase tracking-wider">Cabin Target: Optimized for {timing}</span>
              <span className="text-slate-500 font-mono text-[6.5px]">Purifier AQS: 99%</span>
            </div>
          </div>




        </div>

        {/* ================= RIGHT SIDE PANEL (30% width) ================= */}
        <div className="w-[30%] flex flex-col gap-4 min-h-0 flex-shrink-0">
          
          {/* Audio Media Controller */}
          <div className="glass-card rounded-xl p-4 border border-border-dark flex flex-col gap-3 flex-shrink-0">
            <div className="flex justify-between items-start">
              <span className="text-[8px] tracking-widest text-slate-500 font-bold uppercase leading-none">Cockpit Sound</span>
              <Volume2 className="text-cyan" size={14} />
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-[#0a0f1d] border border-white/5 flex items-center justify-center text-cyan">
                <Volume2 size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-black text-white truncate leading-tight">
                  {musicTrack}
                </div>
                <div className="text-[8px] text-slate-500 font-bold uppercase mt-1 leading-none">
                  Drive Mood: {fatigue === 'High' ? 'Safety Focus Audio' : 'Personalized Acoustics'}
                </div>
              </div>
            </div>

            {/* Play progress */}
            <div className="flex flex-col gap-1">
              <div className="w-full bg-slate-900 rounded-full h-1 overflow-hidden">
                <div className="bg-[#0066cc] h-full transition-all duration-1000" style={{ width: `${musicProgress}%` }} />
              </div>
              <div className="flex justify-between text-[7px] text-slate-500 font-bold">
                <span>0:{musicProgress.toString().padStart(2, '0')}</span>
                <span>2:45</span>
              </div>
            </div>
          </div>

          {/* Ambient Lighting Adjuster */}
          <div className="glass-card rounded-xl p-4 border border-border-dark flex flex-col gap-3.5 flex-shrink-0">
            <div className="flex justify-between items-start">
              <span className="text-[8px] tracking-widest text-slate-500 font-bold uppercase leading-none">Cabin Light Customizer</span>
              <Palette className="text-cyan animate-pulse" size={14} />
            </div>

            <div className="flex justify-between items-center text-[10px]">
              <span className="text-slate-400 font-semibold">Intensity brightness</span>
              <span className="text-cyan font-bold">{ambientBrightness}%</span>
            </div>
            
            <input
              type="range"
              min="0"
              max="100"
              value={ambientBrightness}
              onChange={(e) => handleBrightnessChange(parseInt(e.target.value))}
              disabled={activeDemo !== 'manual'}
              className="w-full h-1 bg-slate-900 rounded appearance-none cursor-pointer accent-cyan"
            />

            <div className="flex flex-col gap-1.5 mt-1">
              <span className="text-[8px] text-slate-500 font-bold uppercase">Preconfigured Colors</span>
              <div className="flex gap-2">
                {ambientColors.map((color) => {
                  const isSelected = ambientColor === color.hex;
                  return (
                    <button
                      key={color.hex}
                      onClick={() => handleColorSelect(color.hex)}
                      style={{ backgroundColor: color.hex }}
                      className={`w-6 h-6 rounded-full transition-all relative ${
                        isSelected 
                          ? 'ring-1.5 ring-white ring-offset-1 ring-offset-near-black scale-105 shadow' 
                          : 'opacity-70 hover:opacity-100 hover:scale-105'
                      }`}
                      title={color.name}
                    >
                      {isSelected && (
                        <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-black font-sans">✓</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Simulation Logs board */}
          <div className="glass-card rounded-xl p-4 border border-border-dark flex-1 min-h-0 flex flex-col">
            <div className="flex items-center gap-1.5 border-b border-white/5 pb-2 flex-shrink-0">
              <Terminal className="text-cyan" size={14} />
              <span className="text-[8px] tracking-widest text-slate-500 font-bold uppercase font-sans">Live simulation logs</span>
            </div>

            {/* Scrollable logs viewport */}
            <div className="flex-1 overflow-y-auto font-mono text-[8px] text-slate-300 py-2.5 space-y-1.5 scrollbar-thin">
              {logs && logs.length > 0 ? (
                logs.map((log, idx) => {
                  const isAlert = log.includes('🚨') || log.includes('[ALERT]');
                  return (
                    <div 
                      key={idx} 
                      className={`flex items-start gap-1 leading-snug border-b border-white/5 pb-1 ${
                        isAlert ? 'text-red-400 font-bold' : idx === 0 ? 'text-cyan font-bold' : 'text-slate-400'
                      }`}
                    >
                      <span>&gt;&gt;</span>
                      <p className="whitespace-pre-wrap">{log}</p>
                    </div>
                  );
                })
              ) : (
                <div className="h-full flex items-center justify-center text-slate-500 font-bold uppercase tracking-wider">
                  Registry empty - ignite drive engine.
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

      {/* Flashing alerts banner */}
      {alerts.length > 0 && (
        <div className="fixed bottom-4 left-4 z-40 bg-red-950/20 border border-red-500/35 text-red-200 rounded px-3 py-1.5 text-[9px] font-bold flex items-center gap-1.5 shadow-lg shadow-red-900/10">
          <ShieldAlert size={12} className="text-red-500" />
          <span>{alerts[0].message}</span>
        </div>
      )}
    </div>
  );
}
