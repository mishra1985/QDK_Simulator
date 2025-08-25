import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Shield, 
  Eye, 
  AlertTriangle, 
  CheckCircle, 
  TrendingUp,
  TrendingDown
} from 'lucide-react';

interface MetricsPanelProps {
  metrics: {
    qubitsGenerated: number;
    qubitsReceived: number;
    qber: number;
    finalKeyLength: number;
    securityLevel: number;
    eveDetected: boolean;
  };
  eveActive: boolean;
}

export const MetricsPanel: React.FC<MetricsPanelProps> = ({ metrics, eveActive }) => {
  const efficiency = metrics.qubitsGenerated > 0 
    ? (metrics.qubitsReceived / metrics.qubitsGenerated * 100).toFixed(1)
    : '0.0';

  const metricCards = [
    {
      title: 'Qubits Generated',
      value: metrics.qubitsGenerated.toLocaleString(),
      icon: Zap,
      color: 'from-cyan-400 to-blue-500',
      trend: 'up'
    },
    {
      title: 'Qubits Received',
      value: metrics.qubitsReceived.toLocaleString(),
      icon: CheckCircle,
      color: 'from-green-400 to-emerald-500',
      trend: 'up'
    },
    {
      title: 'QBER',
      value: `${metrics.qber.toFixed(2)}%`,
      icon: Eye,
      color: eveActive ? 'from-red-400 to-red-600' : 'from-orange-400 to-yellow-500',
      trend: eveActive ? 'up' : 'stable',
      warning: metrics.qber > 11
    },
    {
      title: 'Channel Efficiency',
      value: `${efficiency}%`,
      icon: TrendingUp,
      color: 'from-purple-400 to-violet-500',
      trend: 'stable'
    },
    {
      title: 'Final Key Length',
      value: `${metrics.finalKeyLength} bits`,
      icon: Shield,
      color: 'from-indigo-400 to-blue-500',
      trend: 'up'
    },
    {
      title: 'Security Level',
      value: `${metrics.securityLevel.toFixed(1)}%`,
      icon: metrics.securityLevel > 95 ? CheckCircle : AlertTriangle,
      color: metrics.securityLevel > 95 
        ? 'from-green-400 to-emerald-500' 
        : 'from-yellow-400 to-orange-500',
      trend: eveActive ? 'down' : 'up',
      warning: metrics.securityLevel < 90
    }
  ];

  return (
    <div className="quantum-glass-strong p-8 rounded-2xl">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold text-white">Real-time Metrics</h3>
        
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metricCards.map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`quantum-card p-6 ${metric.warning ? 'border-red-500/30' : ''}`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 bg-gradient-to-br ${metric.color} rounded-xl flex items-center justify-center`}>
                <metric.icon className="w-6 h-6 text-white" />
              </div>
              
              <div className="flex items-center space-x-1">
                {metric.trend === 'up' && <TrendingUp className="w-4 h-4 text-green-400" />}
                {metric.trend === 'down' && <TrendingDown className="w-4 h-4 text-red-400" />}
                {metric.warning && <AlertTriangle className="w-4 h-4 text-red-400" />}
              </div>
            </div>
            
            <div className="text-2xl font-bold text-white mb-2">{metric.value}</div>
            <div className="text-sm text-slate-400">{metric.title}</div>
            
            {metric.warning && (
              <div className="mt-3 text-xs text-red-400 bg-red-500/10 px-2 py-1 rounded">
                ⚠️ Threshold exceeded
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Security Analysis */}
      <div className="mt-8 pt-6 border-t border-white/10">
        <h4 className="text-lg font-bold text-white mb-4">Security Analysis</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-slate-300">Information Security</span>
              <span className={`font-medium ${metrics.securityLevel > 95 ? 'text-green-400' : 'text-yellow-400'}`}>
                {metrics.securityLevel > 95 ? 'Guaranteed' : 'Compromised'}
              </span>
            </div>
            
            <div className="w-full bg-white/10 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-500 ${
                  metrics.securityLevel > 95 
                    ? 'bg-gradient-to-r from-green-400 to-emerald-500' 
                    : 'bg-gradient-to-r from-yellow-400 to-orange-500'
                }`}
                style={{ width: `${Math.min(100, metrics.securityLevel)}%` }}
              />
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-slate-300">Attack Detection</span>
              <span className={`font-medium ${metrics.eveDetected ? 'text-red-400' : 'text-green-400'}`}>
                {metrics.eveDetected ? 'Attack Detected' : 'No Threats'}
              </span>
            </div>
            
            <div className="flex items-center space-x-2 text-sm">
              {metrics.eveDetected ? (
                <>
                  <AlertTriangle className="w-4 h-4 text-red-400" />
                  <span className="text-red-400">Quantum channel compromised</span>
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span className="text-green-400">Secure communication</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};