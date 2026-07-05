'use client';

import React from 'react';
import { useDriverStore } from '../store/driverStore';
import { useRouter, usePathname } from 'next/navigation';
import { LayoutDashboard, Heart, BarChart3, Users, Settings, LogOut, ShieldAlert } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { activeDriver, logout, alerts } = useDriverStore();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Digital Twin', path: '/digital-twin', icon: Heart },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'Settings', path: '/admin', icon: Settings }
  ];


  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const activeAlertCount = alerts.filter(a => a.critical).length;

  return (
    <header className="w-full bg-[#08080f]/90 border-b border-white/5 backdrop-blur-md sticky top-0 z-40 px-6 py-3 flex items-center justify-between">
      {/* Brand Logo */}
      <div className="flex items-center gap-2.5">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-electric-blue to-cyan flex items-center justify-center font-bold text-black text-sm font-sans tracking-tighter">
            T
          </div>
          <div>
            <h1 className="text-xs font-bold uppercase tracking-widest text-white leading-none">
              Tata Technologies
            </h1>
            <span className="text-[9px] text-cyan font-bold tracking-wider uppercase leading-none">
              Edge AI Cockpit
            </span>
          </div>
        </Link>
      </div>

      {/* Navigation tabs */}
      <nav className="hidden lg:flex items-center gap-1.5 bg-black/45 border border-white/5 p-1 rounded-lg">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-bold transition-all ${
                isActive 
                  ? 'bg-gradient-to-r from-electric-blue/20 to-cyan/20 border border-cyan/40 text-cyan text-glow-cyan' 
                  : 'text-slate-400 hover:text-white border border-transparent'
              }`}
            >
              <Icon size={14} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Driver info & warning bell & Logout */}
      <div className="flex items-center gap-4">
        
        {/* Alerts count badge */}
        {activeAlertCount > 0 && (
          <div 
            onClick={() => router.push('/dashboard')}
            className="flex items-center gap-1.5 bg-rose-500/10 border border-rose-500/40 text-rose-500 text-[10px] font-bold px-2 py-1 rounded cursor-pointer animate-pulse"
          >
            <ShieldAlert size={12} />
            <span>{activeAlertCount} Alert{activeAlertCount > 1 ? 's' : ''}</span>
          </div>
        )}

        {activeDriver && (
          <div className="flex items-center gap-3 pl-3 border-l border-white/5">
            <img 
              src={activeDriver.photo} 
              alt={activeDriver.name} 
              className="w-8 h-8 rounded-full object-cover border border-cyan/45"
            />
            <div className="hidden md:flex flex-col text-left">
              <span className="text-xs font-bold text-white leading-none">
                {activeDriver.name}
              </span>
              <span className="text-[9px] text-slate-500 font-bold uppercase mt-1">
                {activeDriver.role}
              </span>
            </div>
            
            <button 
              onClick={handleLogout}
              className="p-2 rounded-lg bg-slate-900/60 hover:bg-rose-950/20 text-slate-400 hover:text-rose-500 transition-colors"
              title="Sign Out"
            >
              <LogOut size={14} />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
