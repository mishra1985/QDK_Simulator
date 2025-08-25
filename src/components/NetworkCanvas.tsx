import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface NetworkCanvasProps {
  topology: string;
  nodes: Array<{
    id: string;
    x: number;
    y: number;
    type: 'alice' | 'bob' | 'repeater' | 'satellite' | 'ground';
    label: string;
  }>;
  onNodesChange: (nodes: any[]) => void;
}

export const NetworkCanvas: React.FC<NetworkCanvasProps> = ({ topology, nodes, onNodesChange }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasSize, setCanvasSize] = useState({ width: 800, height: 600 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvasSize.width;
    canvas.height = canvasSize.height;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= canvas.width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y <= canvas.height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Generate default topology if no custom nodes
    if (nodes.length === 0) {
      generateDefaultTopology();
    }

    // Draw connections based on topology
    drawConnections(ctx);

    // Draw nodes
    drawNodes(ctx);
  }, [topology, nodes, canvasSize]);

  const generateDefaultTopology = () => {
    const centerX = canvasSize.width / 2;
    const centerY = canvasSize.height / 2;
    const radius = Math.min(canvasSize.width, canvasSize.height) * 0.3;

    let newNodes: any[] = [];

    switch (topology) {
      case 'mesh':
        newNodes = [
          { id: 'alice', x: centerX - 150, y: centerY - 100, type: 'alice', label: 'Alice' },
          { id: 'bob', x: centerX + 150, y: centerY - 100, type: 'bob', label: 'Bob' },
          { id: 'charlie', x: centerX - 150, y: centerY + 100, type: 'repeater', label: 'Charlie' },
          { id: 'dave', x: centerX + 150, y: centerY + 100, type: 'repeater', label: 'Dave' },
          { id: 'eve', x: centerX, y: centerY, type: 'repeater', label: 'Repeater' }
        ];
        break;

      case 'ring':
        const ringNodes = 5;
        for (let i = 0; i < ringNodes; i++) {
          const angle = (i * 2 * Math.PI) / ringNodes - Math.PI / 2;
          newNodes.push({
            id: `node_${i}`,
            x: centerX + radius * Math.cos(angle),
            y: centerY + radius * Math.sin(angle),
            type: i === 0 ? 'alice' : i === 2 ? 'bob' : 'repeater',
            label: i === 0 ? 'Alice' : i === 2 ? 'Bob' : `R${i}`
          });
        }
        break;

      case 'star':
        newNodes = [
          { id: 'center', x: centerX, y: centerY, type: 'repeater', label: 'Hub' },
          { id: 'alice', x: centerX - 150, y: centerY - 150, type: 'alice', label: 'Alice' },
          { id: 'bob', x: centerX + 150, y: centerY - 150, type: 'bob', label: 'Bob' },
          { id: 'node3', x: centerX - 150, y: centerY + 150, type: 'ground', label: 'Ground 1' },
          { id: 'node4', x: centerX + 150, y: centerY + 150, type: 'ground', label: 'Ground 2' }
        ];
        break;

      case 'satellite':
        newNodes = [
          { id: 'alice', x: centerX - 200, y: centerY + 150, type: 'alice', label: 'Alice' },
          { id: 'bob', x: centerX + 200, y: centerY + 150, type: 'bob', label: 'Bob' },
          { id: 'sat1', x: centerX - 100, y: centerY - 150, type: 'satellite', label: 'Satellite 1' },
          { id: 'sat2', x: centerX + 100, y: centerY - 150, type: 'satellite', label: 'Satellite 2' },
          { id: 'ground', x: centerX, y: centerY, type: 'ground', label: 'Ground Station' }
        ];
        break;
    }

    onNodesChange(newNodes);
  };

  const drawConnections = (ctx: CanvasRenderingContext2D) => {
    if (nodes.length < 2) return;

    ctx.lineWidth = 2;

    switch (topology) {
      case 'mesh':
        // Connect all nodes to all other nodes
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = '#00d4ff';
            ctx.stroke();
          }
        }
        break;

      case 'ring':
        // Connect each node to the next (and last to first)
        for (let i = 0; i < nodes.length; i++) {
          const nextIndex = (i + 1) % nodes.length;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[nextIndex].x, nodes[nextIndex].y);
          ctx.strokeStyle = '#10b981';
          ctx.stroke();
        }
        break;

      case 'star':
        // Connect all nodes to the center node
        const centerNode = nodes.find(n => n.id === 'center');
        if (centerNode) {
          nodes.filter(n => n.id !== 'center').forEach(node => {
            ctx.beginPath();
            ctx.moveTo(centerNode.x, centerNode.y);
            ctx.lineTo(node.x, node.y);
            ctx.strokeStyle = '#8b5cf6';
            ctx.stroke();
          });
        }
        break;

      case 'satellite':
        // Ground-to-satellite connections
        const satellites = nodes.filter(n => n.type === 'satellite');
        const groundNodes = nodes.filter(n => n.type !== 'satellite');
        
        satellites.forEach(sat => {
          groundNodes.forEach(ground => {
            ctx.beginPath();
            ctx.moveTo(sat.x, sat.y);
            ctx.lineTo(ground.x, ground.y);
            ctx.strokeStyle = '#f59e0b';
            ctx.stroke();
          });
        });
        break;
    }
  };

  const drawNodes = (ctx: CanvasRenderingContext2D) => {
    const nodeColors = {
      alice: '#10b981',
      bob: '#ef4444',
      repeater: '#00d4ff',
      satellite: '#8b5cf6',
      ground: '#f59e0b'
    };

    nodes.forEach(node => {
      // Draw node
      ctx.beginPath();
      ctx.arc(node.x, node.y, 20, 0, 2 * Math.PI);
      ctx.fillStyle = nodeColors[node.type];
      ctx.fill();
      ctx.shadowBlur = 15;
      ctx.shadowColor = nodeColors[node.type];

      // Draw label
      ctx.fillStyle = '#ffffff';
      ctx.font = '12px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(node.label, node.x, node.y + 35);
      ctx.shadowBlur = 0;
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="quantum-card p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-white">Network Canvas</h3>
        <div className="flex items-center gap-4 text-sm">
          <div className="text-slate-300">
            Nodes: <span className="text-white font-mono">{nodes.length}</span>
          </div>
          <div className="text-slate-300">
            Topology: <span className="text-white capitalize">{topology}</span>
          </div>
        </div>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          className="w-full bg-gradient-to-br from-slate-900/50 to-purple-900/30 rounded-lg border border-white/10 cursor-crosshair"
          style={{ height: '400px' }}
        />
        
        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-3">
          <div className="text-xs text-white font-medium mb-2">Legend</div>
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-slate-300">Alice (Sender)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span className="text-slate-300">Bob (Receiver)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
              <span className="text-slate-300">Quantum Repeater</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span className="text-slate-300">Satellite</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <span className="text-slate-300">Ground Station</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex justify-between text-xs text-slate-400">
        <span>Click to add nodes • Drag to move • Right-click for options</span>
        <span>Grid: 40px • Zoom: 100%</span>
      </div>
    </motion.div>
  );
};