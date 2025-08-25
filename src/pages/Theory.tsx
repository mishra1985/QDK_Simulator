import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  Atom, 
  Zap, 
  Shield, 
  Eye, 
  Lock,
  ChevronRight,
  Play,
  Lightbulb,
  Calculator,
  Brain
} from 'lucide-react';

const theoryTopics = [
  {
    id: 'quantum-basics',
    title: 'Quantum Mechanics Fundamentals',
    icon: Atom,
    color: 'from-cyan-400 to-blue-500',
    description: 'Understanding the quantum principles that make QKD possible',
    content: {
      overview: 'Quantum mechanics provides the foundation for quantum cryptography through several key principles that have no classical analogue.',
      principles: [
        {
          name: 'Quantum Superposition',
          description: 'A quantum system can exist in multiple states simultaneously until measured',
          example: 'A photon can be in both horizontal and vertical polarization states at once'
        },
        {
          name: 'No-Cloning Theorem',
          description: 'It is impossible to create an identical copy of an arbitrary unknown quantum state',
          example: 'An eavesdropper cannot perfectly copy quantum information without detection'
        },
        {
          name: 'Quantum Entanglement',
          description: 'Two particles can be correlated in such a way that measuring one instantly affects the other',
          example: 'Used in E91 protocol for device-independent security'
        },
        {
          name: 'Measurement Disturbance',
          description: 'Any measurement of a quantum system inevitably disturbs it',
          example: 'Eavesdropping attempts introduce detectable errors in the quantum channel'
        }
      ]
    }
  },
  {
    id: 'qkd-protocols',
    title: 'QKD Protocol Theory',
    icon: Shield,
    color: 'from-purple-400 to-violet-500',
    description: 'Deep dive into quantum key distribution protocols and their security proofs',
    content: {
      overview: 'QKD protocols leverage quantum mechanics to detect eavesdropping and establish provably secure keys.',
      protocols: [
        {
          name: 'BB84 Protocol',
          description: 'Uses four quantum states in two conjugate bases',
          security: 'Information-theoretic security based on quantum mechanics',
          keyRate: 'R ≈ 1 - H(QBER) - f(QBER)H(QBER)'
        },
        {
          name: 'E91 Protocol',
          description: 'Based on quantum entanglement and Bell inequality violations',
          security: 'Device-independent security through Bell test',
          keyRate: 'R ≈ 1 - H(E) - H(E|measurement outcomes)'
        },
        {
          name: 'Decoy State Method',
          description: 'Uses multiple intensity levels to detect photon-number-splitting attacks',
          security: 'Secure against all detector-side attacks',
          keyRate: 'R ≈ Q₁[1 - H(e₁)] - Q_μf(E_μ)H(E_μ)'
        }
      ]
    }
  },
  {
    id: 'cryptographic-theory',
    title: 'Cryptographic Foundations',
    icon: Lock,
    color: 'from-green-400 to-emerald-500',
    description: 'Classical cryptographic concepts applied to quantum key distribution',
    content: {
      overview: 'QKD combines quantum physics with classical cryptographic techniques for complete security.',
      concepts: [
        {
          name: 'Information Theory',
          description: 'Quantifies information content and security using entropy measures',
          formula: 'H(X) = -Σ p(x) log₂ p(x)'
        },
        {
          name: 'Error Correction',
          description: 'Classical techniques to correct errors in the sifted key',
          methods: ['Cascade Protocol', 'LDPC Codes', 'Turbo Codes']
        },
        {
          name: 'Privacy Amplification',
          description: 'Reduces Eve\'s information about the final key to negligible levels',
          formula: 'Final key length ≈ Initial length - H(Eve\'s information)'
        },
        {
          name: 'Composable Security',
          description: 'Security framework that remains valid when protocols are combined',
          guarantee: 'ε-secure against all possible attacks'
        }
      ]
    }
  },
  {
    id: 'security-analysis',
    title: 'Security Analysis',
    icon: Eye,
    color: 'from-orange-400 to-red-500',
    description: 'Understanding attack models and security proofs in quantum cryptography',
    content: {
      overview: 'QKD security is analyzed against the most general attacks allowed by quantum mechanics.',
      attacks: [
        {
          name: 'Individual Attacks',
          description: 'Eve attacks each quantum system independently',
          countermeasure: 'Basic QKD protocols are secure against these attacks'
        },
        {
          name: 'Collective Attacks',
          description: 'Eve performs identical attacks on each system but measures collectively',
          countermeasure: 'Requires more sophisticated security analysis'
        },
        {
          name: 'Coherent Attacks',
          description: 'Most general attacks where Eve can use quantum memory',
          countermeasure: 'Ultimate security benchmark for QKD protocols'
        },
        {
          name: 'Side-Channel Attacks',
          description: 'Attacks on implementation imperfections rather than the protocol',
          countermeasure: 'Device-independent QKD and measurement-device-independent QKD'
        }
      ]
    }
  },
  {
    id: 'ml-integration',
    title: 'Machine Learning Enhancement',
    icon: Brain,
    color: 'from-pink-400 to-rose-500',
    description: 'How machine learning improves QKD performance and security',
    content: {
      overview: 'Machine learning techniques enhance QKD systems through optimization and anomaly detection.',
      applications: [
        {
          name: 'Attack Classification',
          description: 'ML algorithms can identify and classify different types of attacks',
          techniques: ['Supervised Learning', 'Neural Networks', 'Support Vector Machines']
        },
        {
          name: 'Parameter Optimization',
          description: 'Optimize protocol parameters for maximum key generation rate',
          methods: ['Genetic Algorithms', 'Reinforcement Learning', 'Bayesian Optimization']
        },
        {
          name: 'Noise Prediction',
          description: 'Predict and compensate for environmental noise in quantum channels',
          approaches: ['Time Series Analysis', 'LSTM Networks', 'Kalman Filters']
        },
        {
          name: 'Anomaly Detection',
          description: 'Detect unusual patterns that might indicate security breaches',
          algorithms: ['Isolation Forest', 'One-Class SVM', 'Autoencoders']
        }
      ]
    }
  }
];

export const Theory: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState(theoryTopics[0]);
  const [activeSection, setActiveSection] = useState('overview');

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
            <span className="quantum-heading">Quantum Theory</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Master the theoretical foundations of quantum key distribution, from quantum mechanics 
            principles to advanced security analysis and machine learning integration.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Topic Navigation */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="quantum-glass-strong p-6 rounded-2xl sticky top-32"
            >
              <div className="flex items-center space-x-2 mb-6">
                <BookOpen className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-bold text-white">Theory Topics</h3>
              </div>
              
              <div className="space-y-2">
                {theoryTopics.map((topic) => (
                  <motion.button
                    key={topic.id}
                    onClick={() => setSelectedTopic(topic)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full p-4 rounded-xl text-left transition-all duration-300 ${
                      selectedTopic.id === topic.id
                        ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30'
                        : 'bg-white/5 hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    <div className="flex items-center space-x-3 mb-2">
                      <div className={`w-8 h-8 bg-gradient-to-br ${topic.color} rounded-lg flex items-center justify-center`}>
                        <topic.icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="font-medium text-white text-sm">{topic.title}</span>
                    </div>
                    <p className="text-xs text-slate-400">{topic.description}</p>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTopic.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="quantum-glass-strong p-8 rounded-2xl"
              >
                {/* Topic Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${selectedTopic.color} rounded-2xl flex items-center justify-center`}>
                      <selectedTopic.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-white">{selectedTopic.title}</h2>
                      <p className="text-slate-300">{selectedTopic.description}</p>
                    </div>
                  </div>
                  
                  <button className="quantum-button flex items-center space-x-2">
                    <Play className="w-4 h-4" />
                    <span>Interactive Demo</span>
                  </button>
                </div>

                {/* Content Sections */}
                <div className="space-y-8">
                  {/* Overview */}
                  <div>
                    <div className="flex items-center space-x-2 mb-4">
                      <Lightbulb className="w-5 h-5 text-cyan-400" />
                      <h3 className="text-xl font-bold text-white">Overview</h3>
                    </div>
                    <p className="text-slate-300 leading-relaxed">{selectedTopic.content.overview}</p>
                  </div>

                  {/* Dynamic Content Based on Topic */}
                  {selectedTopic.id === 'quantum-basics' && (
                    <div>
                      <h3 className="text-xl font-bold text-white mb-6">Fundamental Principles</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {selectedTopic.content.principles?.map((principle, index) => (
                          <motion.div
                            key={principle.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="quantum-card p-6"
                          >
                            <h4 className="font-bold text-white mb-3">{principle.name}</h4>
                            <p className="text-slate-300 text-sm mb-3">{principle.description}</p>
                            <div className="bg-cyan-500/10 rounded-lg p-3 border border-cyan-500/20">
                              <p className="text-cyan-400 text-xs font-medium">Example:</p>
                              <p className="text-slate-300 text-xs mt-1">{principle.example}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedTopic.id === 'qkd-protocols' && (
                    <div>
                      <h3 className="text-xl font-bold text-white mb-6">Protocol Analysis</h3>
                      <div className="space-y-6">
                        {selectedTopic.content.protocols?.map((protocol, index) => (
                          <motion.div
                            key={protocol.name}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="quantum-card p-6"
                          >
                            <div className="flex items-center justify-between mb-4">
                              <h4 className="font-bold text-white">{protocol.name}</h4>
                              <div className="flex items-center space-x-2">
                                <Calculator className="w-4 h-4 text-purple-400" />
                                <span className="text-xs text-purple-400">Mathematical Model</span>
                              </div>
                            </div>
                            <p className="text-slate-300 text-sm mb-4">{protocol.description}</p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="bg-green-500/10 rounded-lg p-3 border border-green-500/20">
                                <p className="text-green-400 text-xs font-medium mb-1">Security Basis:</p>
                                <p className="text-slate-300 text-xs">{protocol.security}</p>
                              </div>
                              <div className="bg-blue-500/10 rounded-lg p-3 border border-blue-500/20">
                                <p className="text-blue-400 text-xs font-medium mb-1">Key Rate Formula:</p>
                                <code className="text-slate-300 text-xs font-mono">{protocol.keyRate}</code>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedTopic.id === 'cryptographic-theory' && (
                    <div>
                      <h3 className="text-xl font-bold text-white mb-6">Cryptographic Concepts</h3>
                      <div className="space-y-6">
                        {selectedTopic.content.concepts?.map((concept, index) => (
                          <motion.div
                            key={concept.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="quantum-card p-6"
                          >
                            <h4 className="font-bold text-white mb-3">{concept.name}</h4>
                            <p className="text-slate-300 text-sm mb-4">{concept.description}</p>
                            
                            {concept.formula && (
                              <div className="bg-purple-500/10 rounded-lg p-3 border border-purple-500/20 mb-3">
                                <p className="text-purple-400 text-xs font-medium mb-1">Formula:</p>
                                <code className="text-slate-300 text-sm font-mono">{concept.formula}</code>
                              </div>
                            )}
                            
                            {concept.methods && (
                              <div className="flex flex-wrap gap-2">
                                {concept.methods.map((method) => (
                                  <span key={method} className="px-3 py-1 bg-white/10 rounded-full text-xs text-slate-300">
                                    {method}
                                  </span>
                                ))}
                              </div>
                            )}
                            
                            {concept.guarantee && (
                              <div className="bg-green-500/10 rounded-lg p-3 border border-green-500/20">
                                <p className="text-green-400 text-xs font-medium mb-1">Security Guarantee:</p>
                                <p className="text-slate-300 text-xs">{concept.guarantee}</p>
                              </div>
                            )}
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedTopic.id === 'security-analysis' && (
                    <div>
                      <h3 className="text-xl font-bold text-white mb-6">Attack Models</h3>
                      <div className="space-y-4">
                        {selectedTopic.content.attacks?.map((attack, index) => (
                          <motion.div
                            key={attack.name}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="quantum-card p-6"
                          >
                            <div className="flex items-start justify-between mb-3">
                              <h4 className="font-bold text-white">{attack.name}</h4>
                              <Eye className="w-5 h-5 text-red-400" />
                            </div>
                            <p className="text-slate-300 text-sm mb-4">{attack.description}</p>
                            <div className="bg-blue-500/10 rounded-lg p-3 border border-blue-500/20">
                              <p className="text-blue-400 text-xs font-medium mb-1">Countermeasure:</p>
                              <p className="text-slate-300 text-xs">{attack.countermeasure}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedTopic.id === 'ml-integration' && (
                    <div>
                      <h3 className="text-xl font-bold text-white mb-6">ML Applications</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {selectedTopic.content.applications?.map((app, index) => (
                          <motion.div
                            key={app.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="quantum-card p-6"
                          >
                            <div className="flex items-center space-x-2 mb-3">
                              <Brain className="w-5 h-5 text-pink-400" />
                              <h4 className="font-bold text-white">{app.name}</h4>
                            </div>
                            <p className="text-slate-300 text-sm mb-4">{app.description}</p>
                            
                            <div className="space-y-2">
                              {(app.techniques || app.methods || app.approaches || app.algorithms)?.map((item) => (
                                <div key={item} className="flex items-center space-x-2">
                                  <ChevronRight className="w-3 h-3 text-pink-400" />
                                  <span className="text-xs text-slate-300">{item}</span>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between mt-12 pt-6 border-t border-white/10">
                  <div className="text-sm text-slate-400">
                    Explore interactive demonstrations and simulations
                  </div>
                  <div className="flex space-x-3">
                    <button className="quantum-button-secondary px-6 py-3">
                      View Examples
                    </button>
                    <button className="quantum-button px-6 py-3 flex items-center space-x-2">
                      <Play className="w-4 h-4" />
                      <span>Try Simulation</span>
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