import React, { useState } from 'react';
import { Settings, Zap, Network, Shield } from 'lucide-react';

export const SimulationConfig: React.FC = () => {
  const [protocol, setProtocol] = useState('bb84-decoy');
  const [topology, setTopology] = useState('mesh');
  const [attackType, setAttackType] = useState('none');

  return (
    <div className="quantum-card p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Settings className="w-5 h-5 text-cyan-400" />
        <h3 className="text-xl font-semibold text-white">Simulation Configuration</h3>
      </div>

      {/* Protocol Selection */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
          <Zap className="w-4 h-4" />
          Quantum Protocol
        </label>
        <select
          value={protocol}
          onChange={(e) => setProtocol(e.target.value)}
          className="w-full p-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
        >
          <option value="bb84">BB84 (Basic)</option>
          <option value="bb84-decoy">BB84 with Decoy States</option>
          <option value="mdi-qkd">MDI-QKD</option>
          <option value="cv-qkd">CV-QKD (Experimental)</option>
          <option value="di-qkd">DI-QKD (Theoretical)</option>
        </select>
      </div>

      {/* Network Topology */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
          <Network className="w-4 h-4" />
          Network Topology
        </label>
        <div className="grid grid-cols-2 gap-2">
          {['mesh', 'ring', 'star', 'hybrid'].map((topo) => (
            <button
              key={topo}
              onClick={() => setTopology(topo)}
              className={`p-3 rounded-lg text-sm font-medium transition-all ${
                topology === topo
                  ? 'quantum-gradient text-white'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {topo.charAt(0).toUpperCase() + topo.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Channel Parameters */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-slate-300">Channel Parameters</h4>
        
        <div className="space-y-3">
          <div>
            <label className="text-xs text-slate-400 mb-1 block">Distance (km)</label>
            <input
              type="range"
              min="1"
              max="1000"
              defaultValue="50"
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="text-xs text-slate-400 mt-1">50 km</div>
          </div>
          
          <div>
            <label className="text-xs text-slate-400 mb-1 block">Fiber Loss (dB/km)</label>
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.1"
              defaultValue="0.2"
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="text-xs text-slate-400 mt-1">0.2 dB/km</div>
          </div>
          
          <div>
            <label className="text-xs text-slate-400 mb-1 block">Dark Count Rate</label>
            <input
              type="range"
              min="1"
              max="1000"
              defaultValue="100"
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="text-xs text-slate-400 mt-1">100 Hz</div>
          </div>
        </div>
      </div>

      {/* Attack Simulation */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
          <Shield className="w-4 h-4" />
          Attack Simulation
        </label>
        <select
          value={attackType}
          onChange={(e) => setAttackType(e.target.value)}
          className="w-full p-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
        >
          <option value="none">No Attack</option>
          <option value="intercept-resend">Intercept-Resend</option>
          <option value="pns">Photon Number Splitting</option>
          <option value="trojan-horse">Trojan Horse</option>
          <option value="blinding">Detector Blinding</option>
        </select>
      </div>

      {/* Advanced Options */}
      <div className="pt-4 border-t border-white/10">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-slate-300">Advanced Options</span>
          <button className="text-xs text-cyan-400 hover:text-cyan-300">
            Show More
          </button>
        </div>
        
        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Quantum Repeaters</span>
            <input type="checkbox" className="rounded" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Post-Quantum Crypto</span>
            <input type="checkbox" className="rounded" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Real-time Monitoring</span>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
        </div>
      </div>
    </div>
  );
};