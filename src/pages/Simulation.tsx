import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Square, Settings, Download } from 'lucide-react';
import { SimulationConfig } from '../components/SimulationConfig';
import { RealTimeMetrics } from '../components/RealTimeMetrics';
import { QuantumChannelVisualizer } from '../components/QuantumChannelVisualizer';

export const Simulation: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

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
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white">Quantum Simulation</h1>
          <p className="text-slate-300 mt-1">Advanced QKD Protocol Testing Environment</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleStart}
            disabled={isRunning}
            className={`quantum-button flex items-center gap-2 ${
              isRunning ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <Play className="w-4 h-4" />
            Start Simulation
          </button>
          
          <button
            onClick={handlePause}
            disabled={!isRunning}
            className={`quantum-button flex items-center gap-2 ${
              !isRunning ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <Pause className="w-4 h-4" />
            {isPaused ? 'Resume' : 'Pause'}
          </button>
          
          <button
            onClick={handleStop}
            disabled={!isRunning}
            className={`quantum-button bg-gradient-to-r from-red-500 to-red-600 flex items-center gap-2 ${
              !isRunning ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <Square className="w-4 h-4" />
            Stop
          </button>
        </div>
      </motion.div>

      {/* Status Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="quantum-card p-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 ${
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
              Protocol: <span className="text-white font-medium">BB84 with Decoy States</span>
            </div>
            
            <div className="text-sm text-slate-300">
              Topology: <span className="text-white font-medium">Mesh Network</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
              <Settings className="w-4 h-4 text-slate-300" />
            </button>
            <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
              <Download className="w-4 h-4 text-slate-300" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <SimulationConfig />
        </motion.div>

        {/* Quantum Channel Visualizer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2"
        >
          <QuantumChannelVisualizer isRunning={isRunning && !isPaused} />
        </motion.div>
      </div>

      {/* Real-time Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <RealTimeMetrics isRunning={isRunning && !isPaused} />
      </motion.div>
    </div>
  );
};