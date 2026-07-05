'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useDriverStore } from '../../store/driverStore';
import { useDrivers } from '../../hooks/useApi';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ShieldCheck, User, Hammer, Users, Key, Loader2, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export default function LoginPage() {
  const router = useRouter();
  const login = useDriverStore((state) => state.login);
  
  // Call useDrivers hook to preload drivers in cache and synchronize store
  const { isLoading, isError } = useDrivers();

  const handleQuickLogin = async (role: string, driverId: string) => {
    try {
      const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const response = await fetch(`${API_BASE}/api/auth/login`, {

        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, driverId })
      });
      const data = await response.json();
      
      if (data.success) {
        login(data.token, data.user);
        toast.success(`🔐 Logged in as ${data.user.name} (${data.user.role})`);
        router.push('/dashboard');
      } else {
        toast.error('❌ Authentication failed: Server error');
      }
    } catch (err) {
      console.error('Failed backend auth, fallback local mockup auth:', err);
      // Fallback local auth if server down
      const fallbackUsers: Record<string, { name: string; photo: string }> = {
        'raj': { name: 'Raj Kumar', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200' },
        'aditi': { name: 'Aditi Sharma', photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200' },
        'john': { name: 'John Doe', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200' },
        'alex': { name: 'Prasoon Mathur', photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200' },
        'chauffeur': { name: 'Chauffeur AI', photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200' }
      };
      
      const user = fallbackUsers[driverId] || fallbackUsers['raj'];
      login('mock_token', { 
        role, 
        name: user.name, 
        driverId, 
        photo: user.photo 
      });
      toast.warning(`⚠️ Server offline. Initialized Local Session as ${user.name}`);
      router.push('/dashboard');
    }
  };

  const loginRoles = [
    { 
      role: 'Driver', 
      driverId: 'raj', 
      name: 'Raj Kumar', 
      desc: 'Cockpit driver profile (Electric Blue theme)', 
      icon: User, 
      color: 'from-blue-500/10 to-blue-500/20 hover:border-blue-500/50' 
    },
    { 
      role: 'Owner (Male)', 
      driverId: 'alex', 
      name: 'Prasoon Mathur', 
      desc: 'Primary male owner (Crimson theme)', 
      icon: ShieldCheck, 
      color: 'from-rose-500/10 to-rose-500/20 hover:border-rose-500/50' 
    },
    { 
      role: 'Owner (Female)', 
      driverId: 'aditi', 
      name: 'Aditi Sharma', 
      desc: 'Primary female owner (Cyan theme)', 
      icon: Hammer, 
      color: 'from-cyan/10 to-cyan/20 hover:border-cyan/50' 
    }
  ];


  return (
    <div className="relative min-h-screen bg-[#030306] flex items-center justify-center p-6 font-sans overflow-hidden">
      {/* Back to Home Button */}
      <Link 
        href="/" 
        className="absolute top-6 left-6 z-20 flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-all bg-white/5 border border-white/10 hover:bg-white/10 px-4 py-2.5 rounded-lg active:scale-95"
      >
        <ArrowLeft size={14} />
        Back to Home
      </Link>

      {/* Mesh Backdrop */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-electric-blue/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-4xl flex flex-col gap-8 relative z-10">
        
        {/* Brand Banner */}
        <div className="text-center flex flex-col items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-electric-blue to-cyan flex items-center justify-center font-bold text-black text-base tracking-tighter">
            T
          </div>
          <h1 className="text-lg font-black uppercase tracking-widest text-slate-100 mt-2">
            Tata Technologies AI Cockpit
          </h1>
          <p className="text-xs text-slate-500">
            Select an operational role to enter the Driver Recognition simulation console.
          </p>
        </div>

        {/* Roles Grid */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3 text-slate-400">
            <Loader2 className="animate-spin text-cyan" size={32} />
            <span className="text-xs font-semibold uppercase tracking-wider">Synchronizing biometric tables...</span>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-3 max-w-3xl mx-auto gap-6 w-full"
          >

            {loginRoles.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.driverId}
                  onClick={() => handleQuickLogin(item.role, item.driverId)}
                  className={`glass-card bg-gradient-to-b ${item.color} rounded-xl p-5 border border-white/5 text-left flex flex-col justify-between h-[180px] group transition-all duration-300 hover:-translate-y-1`}
                >
                  <div className="w-9 h-9 rounded-lg bg-slate-900 flex items-center justify-center text-slate-400 group-hover:text-cyan transition-colors">
                    <Icon size={16} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-cyan transition-colors">
                      {item.role}
                    </div>
                    <div className="text-[10px] text-slate-300 font-medium mt-1">
                      {item.name}
                    </div>
                    <p className="text-[9px] text-slate-500 leading-tight mt-2 leading-relaxed font-sans">
                      {item.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </motion.div>
        )}

        <div className="text-center text-[10px] text-slate-600 font-bold uppercase tracking-widest">
          Secure JWT Authentication &bull; No registration required
        </div>
      </div>
    </div>
  );
}
