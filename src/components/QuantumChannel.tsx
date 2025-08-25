import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface QuantumChannelProps {
  isRunning: boolean;
  eveActive: boolean;
  protocol: string;
  currentStep: number;
}

export const QuantumChannel: React.FC<QuantumChannelProps> = ({ 
  isRunning, 
  eveActive, 
  protocol, 
  currentStep 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [photons, setPhotons] = useState<Array<{
    x: number;
    y: number;
    state: string;
    color: string;
    speed: number;
    intercepted: boolean;
  }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    let animationFrame: number;
    let frameCount = 0;

    const alice = { x: 80, y: canvas.height / 2, label: 'Alice' };
    const bob = { x: canvas.width - 80, y: canvas.height / 2, label: 'Bob' };
    const eve = { x: canvas.width / 2, y: canvas.height / 2 - 60, label: 'Eve' };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw quantum channel
      ctx.beginPath();
      ctx.moveTo(alice.x + 30, alice.y);
      ctx.lineTo(bob.x - 30, bob.y);
      ctx.strokeStyle = eveActive ? 'rgba(239, 68, 68, 0.3)' : 'rgba(0, 212, 255, 0.3)';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Draw noise if Eve is active
      if (eveActive && isRunning) {
        for (let i = alice.x + 30; i < bob.x - 30; i += 30) {
          if (Math.random() < 0.3) {
            ctx.beginPath();
            ctx.arc(i, alice.y + (Math.random() - 0.5) * 40, 3, 0, 2 * Math.PI);
            ctx.fillStyle = 'rgba(239, 68, 68, 0.6)';
            ctx.fill();
          }
        }
      }

      // Draw Alice
      ctx.beginPath();
      ctx.arc(alice.x, alice.y, 25, 0, 2 * Math.PI);
      ctx.fillStyle = '#10b981';
      ctx.fill();
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#10b981';
      
      ctx.fillStyle = '#ffffff';
      ctx.font = '14px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(alice.label, alice.x, alice.y - 40);
      ctx.shadowBlur = 0;

      // Draw Bob
      ctx.beginPath();
      ctx.arc(bob.x, bob.y, 25, 0, 2 * Math.PI);
      ctx.fillStyle = '#3b82f6';
      ctx.fill();
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#3b82f6';
      
      ctx.fillStyle = '#ffffff';
      ctx.font = '14px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(bob.label, bob.x, bob.y - 40);
      ctx.shadowBlur = 0;

      // Draw Eve if active
      if (eveActive) {
        ctx.beginPath();
        ctx.arc(eve.x, eve.y, 20, 0, 2 * Math.PI);
        ctx.fillStyle = '#ef4444';
        ctx.fill();
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#ef4444';
        
        ctx.fillStyle = '#ffffff';
        ctx.font = '12px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(eve.label, eve.x, eve.y - 35);
        ctx.shadowBlur = 0;

        // Draw Eve's interference lines
        ctx.beginPath();
        ctx.moveTo(eve.x, eve.y + 20);
        ctx.lineTo(alice.x + 30 + (bob.x - alice.x - 60) * 0.5, alice.y);
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.4)';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Generate and animate photons
      if (isRunning && frameCount % 30 === 0) {
        const states = ['|0⟩', '|1⟩', '|+⟩', '|-⟩'];
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24'];
        
        setPhotons(prev => [...prev, {
          x: alice.x + 30,
          y: alice.y,
          state: states[Math.floor(Math.random() * states.length)],
          color: colors[Math.floor(Math.random() * colors.length)],
          speed: 2 + Math.random(),
          intercepted: false
        }]);
      }

      // Update and draw photons
      setPhotons(prev => prev.filter(photon => {
        photon.x += photon.speed;

        // Check Eve interception
        if (eveActive && !photon.intercepted && 
            Math.abs(photon.x - eve.x) < 30 && Math.abs(photon.y - eve.y + 60) < 30) {
          photon.intercepted = true;
          photon.color = '#ef4444';
        }

        // Draw photon
        if (photon.x < bob.x - 30) {
          ctx.beginPath();
          ctx.arc(photon.x, photon.y, 6, 0, 2 * Math.PI);
          ctx.fillStyle = photon.color;
          ctx.fill();
          ctx.shadowBlur = 10;
          ctx.shadowColor = photon.color;
          
          // Draw quantum state
          ctx.fillStyle = '#ffffff';
          ctx.font = '10px JetBrains Mono';
          ctx.textAlign = 'center';
          ctx.fillText(photon.state, photon.x, photon.y - 12);
          ctx.shadowBlur = 0;
          
          return true;
        }
        
        return false;
      }));

      frameCount++;
      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [isRunning, eveActive]);

  return (
    <div className="quantum-glass-strong p-6 rounded-2xl">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-white">Quantum Channel</h3>
        <div className="flex items-center space-x-4 text-sm">
          <div className={`flex items-center space-x-2 ${eveActive ? 'text-red-400' : 'text-green-400'}`}>
            <div className={`w-2 h-2 rounded-full ${eveActive ? 'bg-red-400' : 'bg-green-400'} ${isRunning ? 'animate-pulse' : ''}`} />
            <span>{eveActive ? 'Compromised' : 'Secure'}</span>
          </div>
          <div className="text-slate-300">
            Protocol: <span className="text-white font-mono">{protocol.toUpperCase()}</span>
          </div>
        </div>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          className="w-full h-80 bg-gradient-to-r from-slate-900/50 to-purple-900/30 rounded-xl border border-white/10"
        />
        
        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-3">
          <div className="text-xs text-white font-medium mb-2">Quantum States</div>
          <div className="space-y-1 text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-red-400 rounded-full"></div>
              <span className="text-slate-300">|0⟩ State</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
              <span className="text-slate-300">|1⟩ State</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span className="text-slate-300">|+⟩ State</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              <span className="text-slate-300">|-⟩ State</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 text-center">
        <p className="text-slate-400 text-sm">
          {isRunning 
            ? eveActive 
              ? "⚠️ Eve is intercepting quantum states - QBER will increase"
              : "✅ Secure quantum communication in progress"
            : "Click Start to begin quantum key distribution simulation"
          }
        </p>
      </div>
    </div>
  );
};