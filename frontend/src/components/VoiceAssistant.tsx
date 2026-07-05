'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useDriverStore } from '../store/driverStore';
import { useVoiceAssistant } from '../hooks/useApi';
import { MessageSquare, Send, Radio, Mic, ChevronRight } from 'lucide-react';

export default function VoiceAssistant() {
  const { voiceDialogue, isVoiceSpeaking } = useDriverStore();
  const voiceMutation = useVoiceAssistant();
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    
    // Append user message
    useDriverStore.getState().addVoiceMessage({ role: 'user', text: inputText });
    voiceMutation.mutate(inputText);
    setInputText('');
  };

  const handleQuickCommand = (command: string) => {
    useDriverStore.getState().addVoiceMessage({ role: 'user', text: command });
    voiceMutation.mutate(command);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [voiceDialogue]);

  const quickChips = [
    'I\'m feeling sleepy.',
    'Navigate to office.',
    'Turn on AC.',
    'What\'s my battery?',
    'Find charging station.',
    'Schedule service.'
  ];

  return (
    <div className="w-full glass-card rounded-xl p-5 border border-white/5 flex flex-col h-[400px] relative">
      <div className="flex justify-between items-center border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <MessageSquare className="text-cyan animate-pulse" size={18} />
          <div>
            <span className="text-[10px] tracking-widest text-slate-500 font-bold uppercase">Automobile Speech AI</span>
            <h2 className="text-base font-bold text-white">Tata Voice Concierge</h2>
          </div>
        </div>

        {/* Vocal Soundwave Waveform Animation */}
        {isVoiceSpeaking ? (
          <div className="flex items-center gap-1 h-5 pr-2">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div 
                key={i} 
                className="w-0.75 bg-cyan rounded-full animate-bounce" 
                style={{ 
                  height: `${Math.random() * 100}%`,
                  animationDuration: `${0.3 + i * 0.1}s` 
                }} 
              />
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold uppercase">
            <div className="w-2.5 h-2.5 rounded-full bg-cyan/20 border border-cyan/55 flex items-center justify-center">
              <div className="w-1.25 h-1.25 rounded-full bg-cyan glow-dot" />
            </div>
            <span>Standby</span>
          </div>
        )}
      </div>

      {/* Message history */}
      <div className="flex-1 overflow-y-auto py-4 flex flex-col gap-3 scrollbar-thin">
        {voiceDialogue.map((msg, idx) => (
          <div 
            key={idx} 
            className={`flex max-w-[85%] flex-col rounded-lg p-3 text-xs ${
              msg.role === 'user' 
                ? 'self-end bg-electric-blue/15 border border-electric-blue/30 text-white rounded-br-none' 
                : 'self-start bg-slate-900/60 border border-white/5 text-slate-200 rounded-bl-none'
            }`}
          >
            <span className={`text-[8px] font-bold uppercase tracking-widest mb-1.5 ${
              msg.role === 'user' ? 'text-electric-blue' : 'text-cyan'
            }`}>
              {msg.role === 'user' ? 'You' : 'Voice Assistant'}
            </span>
            <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
          </div>
        ))}
        {voiceMutation.isPending && (
          <div className="self-start bg-slate-900/60 border border-white/5 rounded-lg p-3 text-xs text-slate-500 rounded-bl-none flex items-center gap-1">
            <Radio className="animate-pulse text-cyan" size={14} />
            <span>Analyzing speech intent...</span>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Quick command chips */}
      <div className="flex gap-1.5 overflow-x-auto pb-3 pt-2 scrollbar-none select-none">
        {quickChips.map((chip) => (
          <button
            key={chip}
            onClick={() => handleQuickCommand(chip)}
            className="flex-shrink-0 bg-slate-900 hover:bg-slate-800 border border-white/5 text-slate-400 hover:text-white px-3 py-1.5 rounded-full text-[10px] font-bold tracking-tight transition-all active:scale-95 flex items-center gap-1"
          >
            <ChevronRight size={10} className="text-cyan" />
            {chip}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="flex gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask Alexa or type command here..."
          className="flex-1 bg-black/45 border border-white/5 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan/40"
        />
        <button 
          type="submit"
          className="bg-cyan hover:bg-cyan/95 text-black p-2.5 rounded-lg flex items-center justify-center transition-all active:scale-95 shadow shadow-cyan/20"
        >
          <Send size={14} />
        </button>
      </form>
    </div>
  );
}
