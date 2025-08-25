import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

export const NetworkTopology: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Network nodes
    const nodes = [
      { x: 150, y: 100, label: 'Alice', type: 'sender' },
      { x: 400, y: 100, label: 'Repeater 1', type: 'repeater' },
      { x: 650, y: 100, label: 'Bob', type: 'receiver' },
      { x: 300, y: 200, label: 'Satellite', type: 'satellite' },
      { x: 500, y: 250, label: 'Ground Station', type: 'ground' },
    ];

    // Connections
    const connections = [
      { from: 0, to: 1, type: 'fiber' },
      { from: 1, to: 2, type: 'fiber' },
      { from: 0, to: 3, type: 'satellite' },
      { from: 3, to: 4, type: 'satellite' },
      { from: 4, to: 2, type: 'fiber' },
    ];

    let animationTime = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw connections
      connections.forEach((conn, index) => {
        const fromNode = nodes[conn.from];
        const toNode = nodes[conn.to];
        
        ctx.beginPath();
        ctx.moveTo(fromNode.x, fromNode.y);
        ctx.lineTo(toNode.x, toNode.y);
        ctx.strokeStyle = conn.type === 'fiber' ? '#00d4ff' : '#8b5cf6';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Animate quantum states
        const progress = (animationTime * 0.01 + index * 0.3) % 1;
        const x = fromNode.x + (toNode.x - fromNode.x) * progress;
        const y = fromNode.y + (toNode.y - fromNode.y) * progress;
        
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.fillStyle = '#f59e0b';
        ctx.fill();
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#f59e0b';
      });

      // Draw nodes
      nodes.forEach((node, index) => {
        const colors = {
          sender: '#10b981',
          receiver: '#ef4444',
          repeater: '#00d4ff',
          satellite: '#8b5cf6',
          ground: '#f59e0b'
        };

        ctx.beginPath();
        ctx.arc(node.x, node.y, 20, 0, 2 * Math.PI);
        ctx.fillStyle = colors[node.type as keyof typeof colors];
        ctx.fill();
        ctx.shadowBlur = 15;
        ctx.shadowColor = colors[node.type as keyof typeof colors];

        // Node labels
        ctx.fillStyle = '#ffffff';
        ctx.font = '12px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(node.label, node.x, node.y + 35);
        ctx.shadowBlur = 0;
      });

      animationTime++;
      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="quantum-card p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-white">Network Topology</h3>
        <div className="flex gap-2">
          <div className="flex items-center gap-2 text-xs">
            <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
            <span className="text-slate-300">Fiber</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
            <span className="text-slate-300">Satellite</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
            <span className="text-slate-300">Quantum State</span>
          </div>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        className="w-full h-80 bg-gradient-to-br from-slate-900/50 to-purple-900/30 rounded-lg border border-white/10"
      />

      <div className="mt-4 flex justify-between text-xs text-slate-400">
        <span>Active Connections: 5</span>
        <span>Network Latency: 23ms</span>
        <span>Quantum Repeaters: 1</span>
      </div>
    </motion.div>
  );
};