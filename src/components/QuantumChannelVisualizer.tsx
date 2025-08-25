import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface QuantumChannelVisualizerProps {
  isRunning: boolean;
}

export const QuantumChannelVisualizer: React.FC<QuantumChannelVisualizerProps> = ({ isRunning }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stats, setStats] = useState({
    photonsSent: 0,
    photonsReceived: 0,
    siftedBits: 0,
    finalKeyBits: 0
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    let animationFrame: number;
    let photons: Array<{
      x: number;
      y: number;
      state: '0' | '1' | '+' | '-';
      color: string;
      speed: number;
      detected: boolean;
    }> = [];

    const alice = { x: 80, y: canvas.height / 2, label: 'Alice' };
    const bob = { x: canvas.width - 80, y: canvas.height / 2, label: 'Bob' };

    let frameCount = 0;
    let photonCounter = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw quantum channel (fiber optic cable)
      ctx.beginPath();
      ctx.moveTo(alice.x + 30, alice.y);
      ctx.lineTo(bob.x - 30, bob.y);
      ctx.strokeStyle = 'rgba(0, 212, 255, 0.3)';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Add channel noise visualization
      if (isRunning) {
        for (let i = alice.x + 30; i < bob.x - 30; i += 20) {
          if (Math.random() < 0.1) {
            ctx.beginPath();
            ctx.arc(i, alice.y + (Math.random() - 0.5) * 20, 2, 0, 2 * Math.PI);
            ctx.fillStyle = 'rgba(239, 68, 68, 0.5)';
            ctx.fill();
          }
        }
      }

      // Draw Alice and Bob
      [alice, bob].forEach((node, index) => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, 25, 0, 2 * Math.PI);
        ctx.fillStyle = index === 0 ? '#10b981' : '#ef4444';
        ctx.fill();
        ctx.shadowBlur = 15;
        ctx.shadowColor = index === 0 ? '#10b981' : '#ef4444';
        
        ctx.fillStyle = '#ffffff';
        ctx.font = '14px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(node.label, node.x, node.y - 40);
        ctx.shadowBlur = 0;
      });

      // Generate new photons
      if (isRunning && frameCount % 20 === 0) {
        const states = ['0', '1', '+', '-'];
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24'];
        
        photons.push({
          x: alice.x + 30,
          y: alice.y,
          state: states[Math.floor(Math.random() * states.length)] as '0' | '1' | '+' | '-',
          color: colors[Math.floor(Math.random() * colors.length)],
          speed: 2 + Math.random(),
          detected: false
        });
        
        photonCounter++;
        setStats(prev => ({ ...prev, photonsSent: prev.photonsSent + 1 }));
      }

      // Update and draw photons
      photons = photons.filter(photon => {
        photon.x += photon.speed;

        // Check if photon reached Bob
        if (photon.x >= bob.x - 30 && !photon.detected) {
          photon.detected = true;
          
          // Simulate detection efficiency and losses
          if (Math.random() < 0.7) { // 70% detection efficiency
            setStats(prev => ({ 
              ...prev, 
              photonsReceived: prev.photonsReceived + 1,
              siftedBits: prev.siftedBits + (Math.random() < 0.5 ? 1 : 0),
              finalKeyBits: prev.finalKeyBits + (Math.random() < 0.3 ? 1 : 0)
            }));
          }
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
      });

      frameCount++;
      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [isRunning]);

  return (
    <div className="quantum-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-white">Quantum Channel</h3>
        <div className="flex gap-4 text-xs">
          <div className="text-center">
            <div className="text-slate-400">Sent</div>
            <div className="text-white font-mono">{stats.photonsSent}</div>
          </div>
          <div className="text-center">
            <div className="text-slate-400">Received</div>
            <div className="text-white font-mono">{stats.photonsReceived}</div>
          </div>
          <div className="text-center">
            <div className="text-slate-400">Sifted</div>
            <div className="text-white font-mono">{stats.siftedBits}</div>
          </div>
          <div className="text-center">
            <div className="text-slate-400">Final Key</div>
            <div className="text-white font-mono">{stats.finalKeyBits}</div>
          </div>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        className="w-full h-64 bg-gradient-to-r from-slate-900/50 to-purple-900/30 rounded-lg border border-white/10"
      />

      <div className="mt-4 flex justify-between items-center text-xs">
        <div className="flex gap-4">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-red-400 rounded-full"></div>
            <span className="text-slate-400">|0⟩ State</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
            <span className="text-slate-400">|1⟩ State</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <span className="text-slate-400">|+⟩ State</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
            <span className="text-slate-400">|-⟩ State</span>
          </div>
        </div>
        
        <div className="text-slate-400">
          Efficiency: {stats.photonsSent > 0 ? ((stats.photonsReceived / stats.photonsSent) * 100).toFixed(1) : 0}%
        </div>
      </div>
    </div>
  );
};