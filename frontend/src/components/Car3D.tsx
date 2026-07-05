'use client';

import React, { useEffect, useRef } from 'react';
import { useDriverStore } from '../store/driverStore';

export default function Car3D() {
  const { simulation } = useDriverStore();
  const { speed, style, accelerationState, isBraking, ambientColor } = simulation;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: { x: number; y: number; speed: number; alpha: number }[] = [];
    
    // Seed flow particles
    for (let i = 0; i < 15; i++) {
      particles.push({
        x: Math.random() * 260 + 60,
        y: Math.random() * 5 + 75,
        speed: style === 'Calm' ? Math.random() * 1.5 + 0.5 : Math.random() * 3 + 1,
        alpha: Math.random() * 0.4 + 0.2
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const themeColor = ambientColor || '#0066cc';
      const showLights = simulation.timing === 'Night' || simulation.timing === 'Evening';

      // 1. Grid backdrop
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.01)';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // 2. Chassis silhouette (shifted up to fit 110px canvas height)
      ctx.shadowBlur = 10;
      ctx.shadowColor = themeColor;
      ctx.lineWidth = 2;
      ctx.strokeStyle = themeColor;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      
      // Car Outline Path
      ctx.beginPath();
      // Rear bumper Y=90
      ctx.moveTo(50, 90);
      ctx.lineTo(50, 78);
      // Trunk Y=72
      ctx.lineTo(75, 72);
      // Rear window
      ctx.lineTo(120, 48);
      // Roof Y=48
      ctx.lineTo(190, 48);
      // Windshield
      ctx.lineTo(240, 70);
      // Hood
      ctx.lineTo(300, 76);
      // Nose
      ctx.lineTo(325, 78);
      ctx.lineTo(325, 90);
      // Underbody
      ctx.lineTo(290, 91);
      // Front wheel arch
      ctx.arc(260, 91, 14, Math.PI, 0, true);
      // Floor
      ctx.lineTo(150, 91);
      // Rear wheel arch
      ctx.arc(120, 91, 14, Math.PI, 0, true);
      // Bottom rear
      ctx.lineTo(50, 90);
      ctx.stroke();

      ctx.shadowBlur = 0;

      // 3. Wheels
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      
      // Rear wheel Y=91
      ctx.beginPath();
      ctx.arc(120, 91, 12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#050508';
      ctx.fill();

      // Front wheel
      ctx.beginPath();
      ctx.arc(260, 91, 12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fill();

      // Spokes
      ctx.strokeStyle = themeColor;
      ctx.beginPath();
      const wheelAngle = (speed * Date.now()) / 12000;
      for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 3) {
        ctx.moveTo(120, 91);
        ctx.lineTo(120 + Math.cos(angle + wheelAngle) * 9, 91 + Math.sin(angle + wheelAngle) * 9);
        
        ctx.moveTo(260, 91);
        ctx.lineTo(260 + Math.cos(angle + wheelAngle) * 9, 91 + Math.sin(angle + wheelAngle) * 9);
      }
      ctx.stroke();

      // 4. Ambient Underglow
      ctx.save();
      ctx.shadowBlur = 15;
      ctx.shadowColor = themeColor;
      ctx.fillStyle = themeColor;
      ctx.globalAlpha = 0.12;
      ctx.beginPath();
      ctx.ellipse(190, 100, 75, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 5. Headlight beam
      if (showLights) {
        ctx.save();
        ctx.globalAlpha = 0.18;
        const gradient = ctx.createRadialGradient(325, 84, 2, 380, 84, 80);
        gradient.addColorStop(0, '#FFFFFF');
        gradient.addColorStop(0.2, themeColor);
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(325, 78);
        ctx.lineTo(400, 60);
        ctx.lineTo(400, 115);
        ctx.lineTo(325, 90);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // 6. Draw flow particles
      ctx.fillStyle = themeColor;
      particles.forEach(p => {
        p.x += p.speed * (speed > 0 ? (speed / 30) : 0.2);
        if (p.x > 300) {
          p.x = 60;
          p.y = Math.random() * 4 + 74;
        }
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1.0;

      // 7. Flashing Braking Warnings
      if (isBraking) {
        // Flash tail light red
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#cc0044';
        ctx.fillStyle = '#cc0044';
        ctx.beginPath();
        ctx.arc(50, 79, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [speed, style, accelerationState, isBraking, ambientColor, simulation.timing]);

  return (
    <div className="relative w-full h-[120px] flex items-center justify-center bg-black/15 rounded-xl border border-border-dark overflow-hidden py-1">
      <div className="absolute top-2 left-3 flex flex-col gap-0.5">
        <span className="text-[6px] tracking-widest text-slate-500 font-bold uppercase leading-none">Chassis Telematics</span>
        <span className="text-[8px] font-black text-white flex items-center gap-1 mt-0.5 leading-none">
          <span className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
          CAN-BUS ACTIVE
        </span>
      </div>

      <canvas 
        ref={canvasRef} 
        width={380} 
        height={110} 
        className="max-h-full aspect-[38/11]"
      />

      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-2">
        <span className={`text-[8px] font-bold px-2 py-0.25 rounded ${
          isBraking 
            ? 'bg-red-500/10 border border-red-500/30 text-red-500 animate-pulse' 
            : accelerationState === 'accelerating' 
              ? 'bg-cyan/10 border border-cyan/30 text-cyan' 
              : 'bg-blue-500/10 border border-blue-500/30 text-blue-500'
        }`}>
          {isBraking 
            ? 'INSTANT BRAKING!' 
            : accelerationState === 'accelerating' 
              ? (style === 'Calm' ? 'ACCEL NORMAL' : 'ACCEL FAST') 
              : 'CRUISE STEADY'}
        </span>
      </div>
    </div>
  );
}
