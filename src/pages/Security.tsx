import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Eye, 
  AlertTriangle, 
  Zap, 
  Brain,
  Lock,
  Unlock,
  Target,
  CheckCircle,
  XCircle,
  Play,
  Pause
} from 'lucide-react';

const attackScenarios = [
  {
    id: 'intercept-resend',
    name: 'Intercept-Resend Attack',
    description: 'Eve intercepts qubits, measures them, and sends new qubits to Bob',
    icon: Eye,
    color: 'from-red-400 to-red-600',
    severity: 'High',
    detection: 'Easy',
    impact: 'QBER increases significantly',
    countermeasures: ['Basis comparison', 'Error rate monitoring', 'Statistical analysis']
  },
  {
    id: 'pns-attack',
    name: 'Photon Number Splitting',
    description: 'Eve exploits multi-photon pulses to gain information without detection',
    icon: Zap,
    color: 'from-orange-400 to-red-500',
    severity: 'Medium',
    detection: 'Difficult',
    impact: 'Gradual information leakage',
    countermeasures: ['Decoy state method', 'Single photon sources', 'Intensity monitoring']
  },
  {
    id: 'trojan-horse',
    name: 'Trojan Horse Attack',
    description: 'Eve sends bright light pulses to extract information from Alice\'s setup',
    icon: Target,
    color: 'from-purple-400 to-violet-500',
    severity: 'Medium',
    detection: 'Moderate',
    impact: 'Device information leakage',
    countermeasures: ['Optical isolators', 'Power monitoring', 'Wavelength filtering']
  },
  {
    id: 'detector-blinding',
    name: 'Detector Blinding',
    description: 'Eve blinds Bob\'s detectors and controls their response',
    icon: AlertTriangle,
    color: 'from-yellow-400 to-orange-500',
    severity: 'High',
    detection: 'Difficult',
    impact: 'Complete compromise possible',
    countermeasures: ['MDI-QKD', 'Detector monitoring', 'Random detector testing']
  },
  {
    id: 'man-in-middle',
    name: 'Man-in-the-Middle',
    description: 'Eve establishes separate keys with Alice and Bob',
    icon: Shield,
    color: 'from-indigo-400 to-purple-500',
    severity: 'Critical',
    detection: 'Very Difficult',
    impact: 'Complete protocol compromise',
    countermeasures: ['Authentication', 'Device verification', 'Trusted setup']
  }
];

export const Security: React.FC = () => {
  const [selectedAttack, setSelectedAttack] = useState(attackScenarios[0]);
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [detectionResults, setDetectionResults] = useState({
    qberIncrease: 0,
    suspiciousPatterns: false,
    mlConfidence: 0,
    recommendation: 'Continue monitoring'
  });

  const startAttackSimulation = () => {
    setSimulationRunning(true);
    
    // Simulate attack detection over time
    const interval = setInterval(() => {
      setDetectionResults(prev => ({
        qberIncrease: Math.min(25, prev.qberIncrease + Math.random() * 3),
        suspiciousPatterns: Math.random() > 0.3,
        mlConfidence: Math.min(95, prev.mlConfidence + Math.random() * 10),
        recommendation: prev.qberIncrease > 15 ? 'Abort key exchange' : 'Continue monitoring'
      }));
    }, 1000);

    setTimeout(() => {
      setSimulationRunning(false);
      clearInterval(interval);
    }, 10000);
  };

  const resetSimulation = () => {
    setSimulationRunning(false);
    setDetectionResults({
      qberIncrease: 0,
      suspiciousPatterns: false,
      mlConfidence: 0,
      recommendation: 'Continue monitoring'
    });
  };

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
            <span className="quantum-heading">Security & Attacks</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Explore various attack scenarios against QKD systems and learn how machine learning 
            enhances security through advanced threat detection and mitigation strategies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Attack Scenarios */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="quantum-glass-strong p-6 rounded-2xl sticky top-32"
            >
              <div className="flex items-center space-x-2 mb-6">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                <h3 className="text-lg font-bold text-white">Attack Scenarios</h3>
              </div>
              
              <div className="space-y-3">
                {attackScenarios.map((attack) => (
                  <motion.button
                    key={attack.id}
                    onClick={() => setSelectedAttack(attack)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full p-4 rounded-xl text-left transition-all duration-300 ${
                      selectedAttack.id === attack.id
                        ? 'bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30'
                        : 'bg-white/5 hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    <div className="flex items-center space-x-3 mb-2">
                      <div className={`w-8 h-8 bg-gradient-to-br ${attack.color} rounded-lg flex items-center justify-center`}>
                        <attack.icon className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="font-medium text-white text-sm block truncate">{attack.name}</span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          attack.severity === 'Critical' ? 'bg-red-500/20 text-red-300' :
                          attack.severity === 'High' ? 'bg-orange-500/20 text-orange-300' :
                          'bg-yellow-500/20 text-yellow-300'
                        }`}>
                          {attack.severity}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-400">{attack.description}</p>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Attack Analysis */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedAttack.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="quantum-glass-strong p-8 rounded-2xl"
              >
                {/* Attack Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${selectedAttack.color} rounded-2xl flex items-center justify-center`}>
                      <selectedAttack.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-white">{selectedAttack.name}</h2>
                      <p className="text-slate-300">{selectedAttack.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex space-x-3">
                    {!simulationRunning ? (
                      <button 
                        onClick={startAttackSimulation}
                        className="quantum-button flex items-center space-x-2"
                      >
                        <Play className="w-4 h-4" />
                        <span>Simulate Attack</span>
                      </button>
                    ) : (
                      <button 
                        onClick={resetSimulation}
                        className="quantum-button-secondary flex items-center space-x-2"
                      >
                        <Pause className="w-4 h-4" />
                        <span>Stop Simulation</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Attack Properties */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  <div className="bg-white/5 rounded-xl p-4 text-center">
                    <div className={`text-2xl font-bold mb-1 ${
                      selectedAttack.severity === 'Critical' ? 'text-red-400' :
                      selectedAttack.severity === 'High' ? 'text-orange-400' :
                      'text-yellow-400'
                    }`}>
                      {selectedAttack.severity}
                    </div>
                    <div className="text-sm text-slate-400">Severity Level</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 text-center">
                    <div className={`text-2xl font-bold mb-1 ${
                      selectedAttack.detection === 'Easy' ? 'text-green-400' :
                      selectedAttack.detection === 'Moderate' ? 'text-yellow-400' :
                      'text-red-400'
                    }`}>
                      {selectedAttack.detection}
                    </div>
                    <div className="text-sm text-slate-400">Detection Difficulty</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-purple-400 mb-1">
                      {selectedAttack.countermeasures.length}
                    </div>
                    <div className="text-sm text-slate-400">Countermeasures</div>
                  </div>
                </div>

                {/* Impact Analysis */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-white mb-4">Impact Analysis</h3>
                  <div className="bg-red-500/10 rounded-xl p-4 border border-red-500/20">
                    <div className="flex items-start space-x-3">
                      <AlertTriangle className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-red-400 font-medium mb-1">Security Impact</p>
                        <p className="text-slate-300 text-sm">{selectedAttack.impact}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Countermeasures */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-white mb-4">Countermeasures</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedAttack.countermeasures.map((countermeasure, index) => (
                      <motion.div
                        key={countermeasure}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center space-x-3 bg-green-500/10 rounded-xl p-4 border border-green-500/20"
                      >
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                        <span className="text-slate-300 text-sm">{countermeasure}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* ML Detection Results */}
                {simulationRunning && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                  >
                    <div className="flex items-center space-x-2 mb-4">
                      <Brain className="w-5 h-5 text-pink-400" />
                      <h3 className="text-xl font-bold text-white">ML Detection Results</h3>
                      <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse" />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="quantum-card p-4">
                        <div className="text-2xl font-bold text-red-400 mb-1">
                          {detectionResults.qberIncrease.toFixed(1)}%
                        </div>
                        <div className="text-sm text-slate-400">QBER Increase</div>
                        <div className="w-full bg-white/10 rounded-full h-2 mt-2">
                          <div 
                            className="h-2 bg-gradient-to-r from-red-400 to-red-600 rounded-full transition-all duration-500"
                            style={{ width: `${Math.min(100, detectionResults.qberIncrease * 4)}%` }}
                          />
                        </div>
                      </div>
                      
                      <div className="quantum-card p-4">
                        <div className="flex items-center space-x-2 mb-1">
                          {detectionResults.suspiciousPatterns ? (
                            <XCircle className="w-6 h-6 text-red-400" />
                          ) : (
                            <CheckCircle className="w-6 h-6 text-green-400" />
                          )}
                          <span className={`text-sm font-medium ${
                            detectionResults.suspiciousPatterns ? 'text-red-400' : 'text-green-400'
                          }`}>
                            {detectionResults.suspiciousPatterns ? 'Detected' : 'Normal'}
                          </span>
                        </div>
                        <div className="text-sm text-slate-400">Pattern Analysis</div>
                      </div>
                      
                      <div className="quantum-card p-4">
                        <div className="text-2xl font-bold text-purple-400 mb-1">
                          {detectionResults.mlConfidence.toFixed(0)}%
                        </div>
                        <div className="text-sm text-slate-400">ML Confidence</div>
                        <div className="w-full bg-white/10 rounded-full h-2 mt-2">
                          <div 
                            className="h-2 bg-gradient-to-r from-purple-400 to-violet-500 rounded-full transition-all duration-500"
                            style={{ width: `${detectionResults.mlConfidence}%` }}
                          />
                        </div>
                      </div>
                      
                      <div className="quantum-card p-4">
                        <div className={`text-sm font-medium mb-1 ${
                          detectionResults.recommendation === 'Abort key exchange' ? 'text-red-400' : 'text-green-400'
                        }`}>
                          {detectionResults.recommendation === 'Abort key exchange' ? (
                            <Lock className="w-5 h-5" />
                          ) : (
                            <Unlock className="w-5 h-5" />
                          )}
                        </div>
                        <div className="text-xs text-slate-400 mb-1">Recommendation</div>
                        <div className={`text-xs font-medium ${
                          detectionResults.recommendation === 'Abort key exchange' ? 'text-red-400' : 'text-green-400'
                        }`}>
                          {detectionResults.recommendation}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Security Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16"
        >
          <div className="quantum-glass-strong p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">
              Security Comparison: Classical vs Quantum
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h4 className="text-xl font-bold text-white flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-red-400" />
                  <span>Classical Cryptography</span>
                </h4>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <XCircle className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-medium">Computational Security</p>
                      <p className="text-slate-400 text-sm">Based on mathematical assumptions</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <XCircle className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-medium">Vulnerable to Quantum Attacks</p>
                      <p className="text-slate-400 text-sm">Shor's algorithm breaks RSA, ECC</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <XCircle className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-medium">No Eavesdropping Detection</p>
                      <p className="text-slate-400 text-sm">Passive attacks remain undetected</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <h4 className="text-xl font-bold text-white flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-green-400" />
                  <span>Quantum Cryptography</span>
                </h4>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-medium">Information-Theoretic Security</p>
                      <p className="text-slate-400 text-sm">Based on laws of physics</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-medium">Quantum-Safe by Design</p>
                      <p className="text-slate-400 text-sm">Secure against all future attacks</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-medium">Automatic Eavesdropping Detection</p>
                      <p className="text-slate-400 text-sm">Any interception is immediately detected</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};