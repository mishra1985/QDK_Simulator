import React from 'react';
import { Settings, Sliders } from 'lucide-react';

interface SimulationControlsProps {
  protocol: string;
  onProtocolChange: (protocol: string) => void;
  disabled: boolean;
}

export const SimulationControls: React.FC<SimulationControlsProps> = ({
  protocol,
  onProtocolChange,
  disabled
}) => {
  return (
    <div className="quantum-glass-strong p-6 rounded-2xl">
      <div className="flex items-center space-x-3 mb-6">
        <Settings className="w-5 h-5 text-cyan-400" />
        <h3 className="text-xl font-bold text-white">Simulation Parameters</h3>
      </div>

      <div className="space-y-6">
        {/* Protocol Selection */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-3">
            QKD Protocol
          </label>
          <select
            value={protocol}
            onChange={(e) => onProtocolChange(e.target.value)}
            disabled={disabled}
            className="quantum-input w-full"
          >
            <option value="bb84">BB84 (Basic)</option>
            <option value="e91">E91 (Entanglement)</option>
            <option value="b92">B92 (Two-State)</option>
            <option value="decoy-state">Decoy State BB84</option>
            <option value="mdi-qkd">MDI-QKD</option>
            <option value="cv-qkd">CV-QKD</option>
          </select>
        </div>

        {/* Channel Parameters */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 mb-3">
            <Sliders className="w-4 h-4 text-cyan-400" />
            <h4 className="font-medium text-white">Channel Parameters</h4>
          </div>
          
          <div>
            <label className="block text-xs text-slate-400 mb-2">
              Distance (km): <span className="text-white">50</span>
            </label>
            <input
              type="range"
              min="1"
              max="200"
              defaultValue="50"
              disabled={disabled}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
            />
          </div>
          
          <div>
            <label className="block text-xs text-slate-400 mb-2">
              Fiber Loss (dB/km): <span className="text-white">0.2</span>
            </label>
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.1"
              defaultValue="0.2"
              disabled={disabled}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
            />
          </div>
          
          <div>
            <label className="block text-xs text-slate-400 mb-2">
              Dark Count Rate (Hz): <span className="text-white">100</span>
            </label>
            <input
              type="range"
              min="10"
              max="1000"
              defaultValue="100"
              disabled={disabled}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>

        {/* Security Parameters */}
        <div className="space-y-4">
          <h4 className="font-medium text-white">Security Parameters</h4>
          
          <div>
            <label className="block text-xs text-slate-400 mb-2">
              Error Correction Efficiency: <span className="text-white">85%</span>
            </label>
            <input
              type="range"
              min="50"
              max="95"
              defaultValue="85"
              disabled={disabled}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
            />
          </div>
          
          <div>
            <label className="block text-xs text-slate-400 mb-2">
              Privacy Amplification Factor: <span className="text-white">1.2</span>
            </label>
            <input
              type="range"
              min="1.1"
              max="2.0"
              step="0.1"
              defaultValue="1.2"
              disabled={disabled}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>

        {/* Advanced Options */}
        <div className="pt-4 border-t border-white/10">
          <h4 className="font-medium text-white mb-3">Advanced Options</h4>
          
          <div className="space-y-3">
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                defaultChecked
                disabled={disabled}
                className="w-4 h-4 text-cyan-400 bg-white/10 border-white/20 rounded focus:ring-cyan-400"
              />
              <span className="text-sm text-slate-300">Real-time Error Correction</span>
            </label>
            
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                disabled={disabled}
                className="w-4 h-4 text-cyan-400 bg-white/10 border-white/20 rounded focus:ring-cyan-400"
              />
              <span className="text-sm text-slate-300">Quantum Repeaters</span>
            </label>
            
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                defaultChecked
                disabled={disabled}
                className="w-4 h-4 text-cyan-400 bg-white/10 border-white/20 rounded focus:ring-cyan-400"
              />
              <span className="text-sm text-slate-300">ML-Enhanced Detection</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};