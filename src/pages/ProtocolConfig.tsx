import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Settings, Zap, Shield, Eye, BarChart3 } from 'lucide-react';

export const ProtocolConfig: React.FC = () => {
  const [selectedProtocol, setSelectedProtocol] = useState('bb84-decoy');

  const protocols = [
    {
      id: 'bb84',
      name: 'BB84 (Basic)',
      description: 'The original quantum key distribution protocol',
      status: 'production',
      keyRate: '7.2k bps',
      security: 'High',
      complexity: 'Low'
    },
    {
      id: 'bb84-decoy',
      name: 'BB84 with Decoy States',
      description: 'Enhanced BB84 with protection against photon splitting attacks',
      status: 'production',
      keyRate: '8.7k bps',
      security: 'Very High',
      complexity: 'Medium'
    },
    {
      id: 'mdi-qkd',
      name: 'MDI-QKD',
      description: 'Measurement-device-independent quantum key distribution',
      status: 'production',
      keyRate: '6.8k bps',
      security: 'Very High',
      complexity: 'High'
    },
    {
      id: 'cv-qkd',
      name: 'CV-QKD',
      description: 'Continuous variable quantum key distribution',
      status: 'experimental',
      keyRate: '9.2k bps',
      security: 'High',
      complexity: 'Medium'
    },
    {
      id: 'di-qkd',
      name: 'DI-QKD',
      description: 'Device-independent quantum key distribution',
      status: 'theoretical',
      keyRate: '5.4k bps',
      security: 'Maximum',
      complexity: 'Very High'
    }
  ];

  const selectedProtocolData = protocols.find(p => p.id === selectedProtocol);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white">Protocol Configuration</h1>
          <p className="text-slate-300 mt-1">Configure and optimize quantum key distribution protocols</p>
        </div>

        <div className="flex items-center gap-3">
          <button className="quantum-button flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Advanced Settings
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Protocol Selection */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1"
        >
          <div className="quantum-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <Lock className="w-5 h-5 text-cyan-400" />
              <h3 className="text-xl font-semibold text-white">Protocol Selection</h3>
            </div>

            <div className="space-y-3">
              {protocols.map((protocol) => (
                <button
                  key={protocol.id}
                  onClick={() => setSelectedProtocol(protocol.id)}
                  className={`w-full p-4 rounded-lg border transition-all text-left ${
                    selectedProtocol === protocol.id
                      ? 'border-cyan-400 bg-cyan-400/10'
                      : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-white">{protocol.name}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      protocol.status === 'production' ? 'bg-green-500/20 text-green-300' :
                      protocol.status === 'experimental' ? 'bg-yellow-500/20 text-yellow-300' :
                      'bg-gray-500/20 text-gray-300'
                    }`}>
                      {protocol.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mb-3">{protocol.description}</p>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">Rate: <span className="text-cyan-400">{protocol.keyRate}</span></span>
                    <span className="text-slate-300">Security: <span className="text-green-400">{protocol.security}</span></span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Configuration Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <div className="quantum-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <Settings className="w-5 h-5 text-cyan-400" />
              <h3 className="text-xl font-semibold text-white">
                {selectedProtocolData?.name} Configuration
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Basic Parameters */}
              <div className="space-y-4">
                <h4 className="text-lg font-medium text-white flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  Basic Parameters
                </h4>
                
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-slate-300 mb-2 block">Pulse Rate (MHz)</label>
                    <input
                      type="range"
                      min="1"
                      max="100"
                      defaultValue="10"
                      className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-slate-400 mt-1">
                      <span>1</span>
                      <span>10 MHz</span>
                      <span>100</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-slate-300 mb-2 block">Basis Probability</label>
                    <input
                      type="range"
                      min="0.1"
                      max="0.9"
                      step="0.1"
                      defaultValue="0.5"
                      className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-slate-400 mt-1">
                      <span>10%</span>
                      <span>50%</span>
                      <span>90%</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-slate-300 mb-2 block">Bit Probability</label>
                    <input
                      type="range"
                      min="0.1"
                      max="0.9"
                      step="0.1"
                      defaultValue="0.5"
                      className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-slate-400 mt-1">
                      <span>10%</span>
                      <span>50%</span>
                      <span>90%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Parameters */}
              <div className="space-y-4">
                <h4 className="text-lg font-medium text-white flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Security Parameters
                </h4>
                
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-slate-300 mb-2 block">Error Correction Efficiency</label>
                    <select className="w-full p-2 bg-white/5 border border-white/10 rounded-lg text-white">
                      <option>Cascade (Standard)</option>
                      <option>LDPC (High Efficiency)</option>
                      <option>Turbo Codes</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm text-slate-300 mb-2 block">Privacy Amplification</label>
                    <select className="w-full p-2 bg-white/5 border border-white/10 rounded-lg text-white">
                      <option>Universal Hash Functions</option>
                      <option>Toeplitz Matrices</option>
                      <option>Random Extractors</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm text-slate-300 mb-2 block">Security Parameter (ε)</label>
                    <input
                      type="range"
                      min="1e-10"
                      max="1e-6"
                      defaultValue="1e-8"
                      className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="text-xs text-slate-400 mt-1">ε = 10⁻⁸</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Protocol-Specific Settings */}
            {selectedProtocol === 'bb84-decoy' && (
              <div className="mt-6 p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-lg border border-cyan-500/20">
                <h4 className="text-lg font-medium text-white mb-4">Decoy State Configuration</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm text-slate-300 mb-2 block">Signal State Intensity (μ)</label>
                    <input
                      type="number"
                      defaultValue="0.5"
                      step="0.1"
                      className="w-full p-2 bg-white/5 border border-white/10 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-slate-300 mb-2 block">Decoy State Intensity (ν)</label>
                    <input
                      type="number"
                      defaultValue="0.1"
                      step="0.05"
                      className="w-full p-2 bg-white/5 border border-white/10 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-slate-300 mb-2 block">Vacuum State Probability</label>
                    <input
                      type="number"
                      defaultValue="0.01"
                      step="0.01"
                      className="w-full p-2 bg-white/5 border border-white/10 rounded-lg text-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {selectedProtocol === 'cv-qkd' && (
              <div className="mt-6 p-4 bg-gradient-to-r from-purple-500/10 to-violet-500/10 rounded-lg border border-purple-500/20">
                <h4 className="text-lg font-medium text-white mb-4">Continuous Variable Configuration</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-slate-300 mb-2 block">Modulation Variance</label>
                    <input
                      type="number"
                      defaultValue="1.0"
                      step="0.1"
                      className="w-full p-2 bg-white/5 border border-white/10 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-slate-300 mb-2 block">Local Oscillator Power</label>
                    <input
                      type="number"
                      defaultValue="1e6"
                      className="w-full p-2 bg-white/5 border border-white/10 rounded-lg text-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm">
                <Eye className="w-4 h-4 text-slate-400" />
                <span className="text-slate-300">Configuration validated</span>
              </div>
              
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors">
                  Reset to Defaults
                </button>
                <button className="quantum-button">
                  Apply Configuration
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Performance Prediction */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="quantum-card p-6"
      >
        <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
          <BarChart3 className="w-6 h-6 text-cyan-400" />
          Performance Prediction
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-2">8,742</div>
            <div className="text-sm text-slate-300">Expected Key Rate (bps)</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">99.8%</div>
            <div className="text-sm text-slate-300">Security Level</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-400 mb-2">2.3%</div>
            <div className="text-sm text-slate-300">Expected QBER</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">87%</div>
            <div className="text-sm text-slate-300">Channel Efficiency</div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-lg border border-green-500/20">
          <div className="text-sm text-green-400 font-medium mb-2">Configuration Analysis</div>
          <ul className="text-xs text-slate-300 space-y-1">
            <li>• Optimal balance between security and key generation rate</li>
            <li>• Protocol parameters within recommended ranges</li>
            <li>• Expected to maintain quantum advantage over classical methods</li>
            <li>• Compatible with current hardware implementations</li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
};