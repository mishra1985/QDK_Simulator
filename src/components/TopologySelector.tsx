import React from 'react';
import { Network, Star, Circle, Satellite } from 'lucide-react';

interface TopologySelectorProps {
  selected: string;
  onChange: (topology: string) => void;
}

const topologies = [
  {
    id: 'mesh',
    name: 'Mesh Network',
    description: 'Fully connected nodes for maximum redundancy',
    icon: Network,
    color: 'from-cyan-400 to-blue-500'
  },
  {
    id: 'ring',
    name: 'Ring Network',
    description: 'Circular topology with quantum repeaters',
    icon: Circle,
    color: 'from-green-400 to-emerald-500'
  },
  {
    id: 'star',
    name: 'Star Network',
    description: 'Central hub with spoke connections',
    icon: Star,
    color: 'from-purple-400 to-violet-500'
  },
  {
    id: 'satellite',
    name: 'Satellite Network',
    description: 'Ground-to-satellite quantum links',
    icon: Satellite,
    color: 'from-orange-400 to-red-500'
  }
];

export const TopologySelector: React.FC<TopologySelectorProps> = ({ selected, onChange }) => {
  return (
    <div className="quantum-card p-6 space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <Network className="w-5 h-5 text-cyan-400" />
        <h3 className="text-xl font-semibold text-white">Network Topology</h3>
      </div>

      <div className="space-y-3">
        {topologies.map((topology) => (
          <button
            key={topology.id}
            onClick={() => onChange(topology.id)}
            className={`w-full p-4 rounded-lg border transition-all text-left ${
              selected === topology.id
                ? 'border-cyan-400 bg-cyan-400/10'
                : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 bg-gradient-to-br ${topology.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                <topology.icon className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-white mb-1">{topology.name}</h4>
                <p className="text-xs text-slate-400">{topology.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="pt-4 border-t border-white/10">
        <h4 className="text-sm font-medium text-white mb-3">Node Types</h4>
        <div className="space-y-2">
          {[
            { name: 'Alice (Sender)', color: 'bg-green-500' },
            { name: 'Bob (Receiver)', color: 'bg-red-500' },
            { name: 'Quantum Repeater', color: 'bg-blue-500' },
            { name: 'Satellite', color: 'bg-purple-500' },
            { name: 'Ground Station', color: 'bg-orange-500' }
          ].map((nodeType) => (
            <div key={nodeType.name} className="flex items-center gap-2 text-xs">
              <div className={`w-3 h-3 rounded-full ${nodeType.color}`} />
              <span className="text-slate-300">{nodeType.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};