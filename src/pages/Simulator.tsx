import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Pause, 
  Square, 
  Settings, 
  Eye, 
  EyeOff,
  Zap,
  Shield,
  AlertTriangle,
  CheckCircle,
  RotateCcw
} from 'lucide-react';
import { QuantumChannel } from '../components/QuantumChannel';
import { SimulationControls } from '../components/SimulationControls';
import { MetricsPanel } from '../components/MetricsPanel';

export const Simulator: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [eveActive, setEveActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [protocol, setProtocol] = useState('bb84');
  const [metrics, setMetrics] = useState({
    qubitsGenerated: 0,
    qubitsReceived: 0,
    qber: 0,
    finalKeyLength: 0,
    securityLevel: 100,
    eveDetected: false
  });

  const steps = [
    { name: 'Qubit Preparation', description: 'Alice prepares quantum states', icon: Zap },
    { name: 'Quantum Transmission', description: 'Qubits travel through quantum channel', icon: Shield },
    { name: 'Measurement', description: 'Bob measures received qubits', icon: Eye },
    { name: 'Basis Comparison', description: 'Alice and Bob compare measurement bases', icon: Settings },
    { name: 'Error Detection', description: 'Check for eavesdropping and errors', icon: AlertTriangle },
    { name: 'Key Generation', description: 'Generate final secure key', icon: CheckCircle }
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning && !isPaused) {
      interval = setInterval(() => {
        setMetrics(prev => ({
          ...prev,
          qubitsGenerated: prev.qubitsGenerated + Math.floor(Math.random() * 10) + 5,
          qubitsReceived: prev.qubitsReceived + Math.floor(Math.random() * 8) + 3,
          qber: eveActive ? Math.random() * 15 + 5 : Math.random() * 3 + 1,
          finalKeyLength: prev.finalKeyLength + Math.floor(Math.random() * 5) + 1,
          securityLevel: eveActive ? Math.max(60, 100 - Math.random() * 40) : Math.min(100, 95 + Math.random() * 5),
          eveDetected: eveActive && Math.random() > 0.7
        }));

        setCurrentStep(prev => (prev + 1) % steps.length);
      }, 2000);
    }

    return () => clearInterval(interval);
  }, [isRunning, isPaused, eveActive]);

  const handleStart = () => {
    setIsRunning(true);
    setIsPaused(false);
  };

  const handlePause = () => {
    setIsPaused(!isPaused);
  };

  const handleStop = () => {
    setIsRunning(false);
    setIsPaused(false);
    setCurrentStep(0);
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsPaused(false);
    setCurrentStep(0);
    setMetrics({
      qubitsGenerated: 0,
      qubitsReceived: 0,
      qber: 0,
      finalKeyLength: 0,
      securityLevel: 100,
      eveDetected: false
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
          className="text-center mb-12"
        >
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">
            <span className="quantum-heading">QKD Simulator</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Experience quantum key distribution in real-time. Watch as Alice and Bob 
            establish secure communication while detecting potential eavesdropping attempts.
          </p>
        </motion.div>

        {/* Control Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="quantum-glass-strong p-6 rounded-2xl mb-8"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Simulation Controls */}
            <div className="flex items-center space-x-4">
              <button
                onClick={handleStart}
                disabled={isRunning}
                className={`quantum-button flex items-center space-x-2 ${
                  isRunning ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <Play className="w-4 h-4" />
                <span>Start</span>
              </button>
              
              <button
                onClick={handlePause}
                disabled={!isRunning}
                className={`quantum-button-secondary flex items-center space-x-2 ${
                  !isRunning ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <Pause className="w-4 h-4" />
                <span>{isPaused ? 'Resume' : 'Pause'}</span>
              </button>
              
              <button
                onClick={handleStop}
                disabled={!isRunning}
                className={`quantum-button-secondary flex items-center space-x-2 ${
                  !isRunning ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <Square className="w-4 h-4" />
                <span>Stop</span>
              </button>

              <button
                onClick={handleReset}
                className="quantum-button-secondary flex items-center space-x-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset</span>
              </button>
            </div>

            {/* Protocol Selection */}
            <div className="flex items-center space-x-4">
              <label className="text-white font-medium">Protocol:</label>
              <select
                value={protocol}
                onChange={(e) => setProtocol(e.target.value)}
                className="quantum-input py-2 px-4 text-sm"
                disabled={isRunning}
              >
                <option value="bb84">BB84</option>
                <option value="e91">E91</option>
                <option value="decoy-state">Decoy State BB84</option>
                <option value="mdi-qkd">MDI-QKD</option>
              </select>
            </div>

            {/* Eve Toggle */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setEveActive(!eveActive)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                  eveActive
                    ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                    : 'bg-green-500/20 text-green-400 border border-green-500/30'
                }`}
              >
                {eveActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                <span>{eveActive ? 'Eve Active' : 'Eve Inactive'}</span>
              </button>
            </div>
          </div>

          {/* Status Bar */}
          <div className="mt-6 pt-6 border-t border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className={`flex items-center space-x-2 ${
                  isRunning 
                    ? isPaused 
                      ? 'text-yellow-400' 
                      : 'text-green-400'
                    : 'text-slate-400'
                }`}>
                  <div className={`w-2 h-2 rounded-full ${
                    isRunning 
                      ? isPaused 
                        ? 'bg-yellow-400' 
                        : 'bg-green-400 animate-pulse'
                      : 'bg-slate-400'
                  }`} />
                  <span className="text-sm font-medium">
                    {isRunning 
                      ? isPaused 
                        ? 'Paused' 
                        : 'Running'
                      : 'Stopped'
                    }
                  </span>
                </div>
                
                <div className="text-sm text-slate-300">
                  Current Step: <span className="text-white font-medium">{steps[currentStep]?.name}</span>
                </div>
              </div>

              {metrics.eveDetected && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center space-x-2 bg-red-500/20 text-red-400 px-4 py-2 rounded-xl border border-red-500/30"
                >
                  <AlertTriangle className="w-4 h-4" />
                  <span className="text-sm font-medium">Eavesdropping Detected!</span>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Main Simulation Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quantum Channel Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-2"
          >
            <QuantumChannel 
              isRunning={isRunning && !isPaused}
              eveActive={eveActive}
              protocol={protocol}
              currentStep={currentStep}
            />
          </motion.div>

          {/* Simulation Controls */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <SimulationControls 
              protocol={protocol}
              onProtocolChange={setProtocol}
              disabled={isRunning}
            />
          </motion.div>
        </div>

        {/* Process Steps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12"
        >
          <div className="quantum-glass-strong p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">QKD Process Flow</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {steps.map((step, index) => (
                <motion.div
                  key={step.name}
                  className={`quantum-step ${index === currentStep && isRunning ? 'active' : ''}`}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      index === currentStep && isRunning
                        ? 'bg-gradient-to-br from-cyan-400 to-blue-500'
                        : 'bg-white/10'
                    }`}>
                      <step.icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-bold text-slate-400">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  
                  <h4 className="font-semibold text-white mb-2">{step.name}</h4>
                  <p className="text-sm text-slate-400">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Metrics Panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8"
        >
          <MetricsPanel metrics={metrics} eveActive={eveActive} />
        </motion.div>
      </div>
    </div>
  );
};