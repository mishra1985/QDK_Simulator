import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Zap, 
  Eye, 
  Lock, 
  Brain, 
  ArrowRight,
  Play,
  Info,
  CheckCircle,
  AlertTriangle,
  Atom
} from 'lucide-react';

const protocols = [
  {
    id: 'bb84',
    name: 'BB84 Protocol',
    description: 'The original quantum key distribution protocol using four quantum states',
    icon: Shield,
    color: 'from-cyan-400 to-blue-500',
    status: 'production',
    keyRate: '7.2k bps',
    security: 'High',
    complexity: 'Low',
    details: {
      overview: 'BB84 is the first and most widely implemented QKD protocol, using four quantum states to encode information.',
      advantages: [
        'Simple implementation',
        'Well-studied security proofs',
        'Compatible with existing infrastructure',
        'Low computational requirements'
      ],
      disadvantages: [
        'Vulnerable to photon-number-splitting attacks',
        'Limited distance without repeaters',
        'Requires perfect single-photon sources'
      ],
      applications: [
        'Point-to-point secure communication',
        'Banking and financial services',
        'Government communications',
        'Research and education'
      ]
    }
  },
  {
    id: 'e91',
    name: 'E91 Protocol',
    description: 'Entanglement-based QKD protocol using Bell inequality violations',
    icon: Atom,
    color: 'from-purple-400 to-violet-500',
    status: 'production',
    keyRate: '6.8k bps',
    security: 'Very High',
    complexity: 'High',
    details: {
      overview: 'E91 uses quantum entanglement and Bell inequality tests to detect eavesdropping and generate secure keys.',
      advantages: [
        'Device-independent security',
        'Built-in eavesdropping detection',
        'No need for trusted devices',
        'Theoretical perfect security'
      ],
      disadvantages: [
        'Complex entanglement generation',
        'Requires high-quality Bell state measurements',
        'Lower key generation rates',
        'Sensitive to environmental noise'
      ],
      applications: [
        'High-security government communications',
        'Quantum internet backbone',
        'Research laboratories',
        'Future quantum networks'
      ]
    }
  },
  {
    id: 'b92',
    name: 'B92 Protocol',
    description: 'Simplified two-state QKD protocol with reduced complexity',
    icon: Zap,
    color: 'from-orange-400 to-red-500',
    status: 'experimental',
    keyRate: '5.4k bps',
    security: 'Medium',
    complexity: 'Very Low',
    details: {
      overview: 'B92 simplifies QKD by using only two non-orthogonal quantum states instead of four.',
      advantages: [
        'Minimal hardware requirements',
        'Simple implementation',
        'Cost-effective solution',
        'Easy to understand'
      ],
      disadvantages: [
        'Lower security than BB84',
        'More susceptible to noise',
        'Limited practical applications',
        'Requires careful parameter tuning'
      ],
      applications: [
        'Educational demonstrations',
        'Low-cost secure communication',
        'IoT device security',
        'Proof-of-concept implementations'
      ]
    }
  },
  {
    id: 'decoy-state',
    name: 'Decoy State BB84',
    description: 'Enhanced BB84 with decoy states to prevent photon-number-splitting attacks',
    icon: Eye,
    color: 'from-green-400 to-emerald-500',
    status: 'production',
    keyRate: '8.7k bps',
    security: 'Very High',
    complexity: 'Medium',
    details: {
      overview: 'Decoy State BB84 adds randomly attenuated pulses to detect photon-number-splitting attacks.',
      advantages: [
        'Resistant to PNS attacks',
        'Higher key generation rates',
        'Compatible with weak coherent pulses',
        'Practical with current technology'
      ],
      disadvantages: [
        'More complex than basic BB84',
        'Requires precise intensity control',
        'Additional classical communication',
        'Parameter optimization needed'
      ],
      applications: [
        'Commercial QKD systems',
        'Metropolitan quantum networks',
        'Secure data centers',
        'Critical infrastructure protection'
      ]
    }
  },
  {
    id: 'mdi-qkd',
    name: 'MDI-QKD',
    description: 'Measurement-device-independent protocol eliminating detector vulnerabilities',
    icon: Lock,
    color: 'from-indigo-400 to-purple-500',
    status: 'production',
    keyRate: '6.2k bps',
    security: 'Maximum',
    complexity: 'High',
    details: {
      overview: 'MDI-QKD removes all detector-side vulnerabilities by using an untrusted relay for measurements.',
      advantages: [
        'Immune to detector attacks',
        'No trusted measurement devices needed',
        'Scalable to quantum networks',
        'Highest security level'
      ],
      disadvantages: [
        'Complex implementation',
        'Requires precise synchronization',
        'Lower key rates',
        'Expensive infrastructure'
      ],
      applications: [
        'Ultra-high security applications',
        'Quantum network infrastructure',
        'Multi-party key distribution',
        'Future quantum internet'
      ]
    }
  },
  {
    id: 'cv-qkd',
    name: 'CV-QKD',
    description: 'Continuous variable QKD using coherent states and homodyne detection',
    icon: Brain,
    color: 'from-pink-400 to-rose-500',
    status: 'experimental',
    keyRate: '9.2k bps',
    security: 'High',
    complexity: 'Medium',
    details: {
      overview: 'CV-QKD uses continuous variables like position and momentum of coherent light states.',
      advantages: [
        'Compatible with telecom infrastructure',
        'High key generation rates',
        'Room temperature operation',
        'Cost-effective implementation'
      ],
      disadvantages: [
        'Vulnerable to excess noise',
        'Limited transmission distance',
        'Requires low-noise amplifiers',
        'Still under development'
      ],
      applications: [
        'Metropolitan area networks',
        'High-speed secure communication',
        'Integration with classical networks',
        'Commercial applications'
      ]
    }
  }
];

export const Protocols: React.FC = () => {
  const [selectedProtocol, setSelectedProtocol] = useState(protocols[0]);
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">
            <span className="quantum-heading">QKD Protocols</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Explore different quantum key distribution protocols, from the foundational BB84 
            to cutting-edge measurement-device-independent implementations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Protocol Selection */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="quantum-glass-strong p-6 rounded-2xl sticky top-32"
            >
              <h3 className="text-xl font-bold text-white mb-6">Select Protocol</h3>
              
              <div className="space-y-3">
                {protocols.map((protocol) => (
                  <motion.button
                    key={protocol.id}
                    onClick={() => setSelectedProtocol(protocol)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full p-4 rounded-xl text-left transition-all duration-300 ${
                      selectedProtocol.id === protocol.id
                        ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30'
                        : 'bg-white/5 hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    <div className="flex items-center space-x-3 mb-2">
                      <div className={`w-8 h-8 bg-gradient-to-br ${protocol.color} rounded-lg flex items-center justify-center`}>
                        <protocol.icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="font-medium text-white">{protocol.name}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        protocol.status === 'production' ? 'bg-green-500/20 text-green-300' :
                        protocol.status === 'experimental' ? 'bg-yellow-500/20 text-yellow-300' :
                        'bg-gray-500/20 text-gray-300'
                      }`}>
                        {protocol.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400">{protocol.description}</p>
                    
                    <div className="flex justify-between mt-3 text-xs">
                      <span className="text-slate-300">Rate: <span className="text-cyan-400">{protocol.keyRate}</span></span>
                      <span className="text-slate-300">Security: <span className="text-green-400">{protocol.security}</span></span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Protocol Details */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedProtocol.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="quantum-glass-strong p-8 rounded-2xl"
              >
                {/* Protocol Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${selectedProtocol.color} rounded-2xl flex items-center justify-center`}>
                      <selectedProtocol.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-white">{selectedProtocol.name}</h2>
                      <p className="text-slate-300">{selectedProtocol.description}</p>
                    </div>
                  </div>
                  
                  <button className="quantum-button flex items-center space-x-2">
                    <Play className="w-4 h-4" />
                    <span>Run Simulation</span>
                  </button>
                </div>

                {/* Protocol Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  <div className="bg-white/5 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-cyan-400 mb-1">{selectedProtocol.keyRate}</div>
                    <div className="text-sm text-slate-400">Key Rate</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-green-400 mb-1">{selectedProtocol.security}</div>
                    <div className="text-sm text-slate-400">Security Level</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-purple-400 mb-1">{selectedProtocol.complexity}</div>
                    <div className="text-sm text-slate-400">Complexity</div>
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex space-x-1 mb-8 bg-white/5 rounded-xl p-1">
                  {['overview', 'advantages', 'disadvantages', 'applications'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${
                        activeTab === tab
                          ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400 border border-cyan-500/30'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {activeTab === 'overview' && (
                      <div className="space-y-4">
                        <div className="flex items-start space-x-3">
                          <Info className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                          <p className="text-slate-300 leading-relaxed">{selectedProtocol.details.overview}</p>
                        </div>
                      </div>
                    )}

                    {activeTab === 'advantages' && (
                      <div className="space-y-3">
                        {selectedProtocol.details.advantages.map((advantage, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start space-x-3"
                          >
                            <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                            <span className="text-slate-300">{advantage}</span>
                          </motion.div>
                        ))}
                      </div>
                    )}

                    {activeTab === 'disadvantages' && (
                      <div className="space-y-3">
                        {selectedProtocol.details.disadvantages.map((disadvantage, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start space-x-3"
                          >
                            <AlertTriangle className="w-5 h-5 text-orange-400 mt-1 flex-shrink-0" />
                            <span className="text-slate-300">{disadvantage}</span>
                          </motion.div>
                        ))}
                      </div>
                    )}

                    {activeTab === 'applications' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {selectedProtocol.details.applications.map((application, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/5 rounded-xl p-4 border border-white/10"
                          >
                            <div className="flex items-center space-x-2">
                              <ArrowRight className="w-4 h-4 text-cyan-400" />
                              <span className="text-white font-medium">{application}</span>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Action Buttons */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
                  <div className="text-sm text-slate-400">
                    Learn more about quantum cryptography protocols
                  </div>
                  <div className="flex space-x-3">
                    <button className="quantum-button-secondary px-6 py-3">
                      View Theory
                    </button>
                    <button className="quantum-button px-6 py-3 flex items-center space-x-2">
                      <Play className="w-4 h-4" />
                      <span>Interactive Demo</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};