import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Shield, 
  Zap, 
  Eye,
  BarChart3,
  PieChart,
  Activity,
  Download
} from 'lucide-react';
import { AnalyticsChart } from '../components/AnalyticsChart';
import { ComparisonTable } from '../components/ComparisonTable';

export const Analytics: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white">Simulation Analytics</h1>
          <p className="text-slate-300 mt-1">Comprehensive analysis of quantum key distribution performance</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-white/5 rounded-lg p-1">
            <button className="px-4 py-2 text-sm font-medium text-white bg-cyan-500 rounded-md">
              Security Analysis
            </button>
            <button className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white">
              Protocol Comparison
            </button>
            <button className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white">
              Topology Performance
            </button>
          </div>
          <button className="quantum-button flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </motion.div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: 'Final Key Rate', value: '8,742 bps', change: '+12.3%', icon: TrendingUp, color: 'green' },
          { title: 'QBER', value: '2.3%', change: 'Within threshold', icon: Eye, color: 'orange' },
          { title: 'Security Level', value: '99.8%', change: 'Information-theoretic', icon: Shield, color: 'cyan' },
          { title: 'Efficiency', value: '85%', change: 'Resource utilization', icon: Zap, color: 'purple' }
        ].map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="quantum-card p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 bg-gradient-to-br ${
                metric.color === 'green' ? 'from-green-400 to-emerald-500' :
                metric.color === 'orange' ? 'from-orange-400 to-amber-500' :
                metric.color === 'cyan' ? 'from-cyan-400 to-blue-500' :
                'from-purple-400 to-violet-500'
              } rounded-xl flex items-center justify-center`}>
                <metric.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">{metric.value}</div>
              </div>
            </div>
            
            <div>
              <h3 className="text-slate-300 text-sm font-medium mb-1">{metric.title}</h3>
              <p className="text-xs text-slate-400">{metric.change}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Security Analysis Panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="quantum-card p-6"
      >
        <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
          <Shield className="w-6 h-6 text-cyan-400" />
          Security Analysis
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Information Security */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-medium text-white">Information Security</h4>
              <div className="text-2xl font-bold text-green-400">99.8%</div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-300">Unconditional Security</span>
                <span className="text-green-400 font-medium">Guaranteed</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div className="h-2 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full" style={{width: '99.8%'}} />
              </div>
            </div>

            <div className="p-3 bg-green-500/10 rounded-lg border border-green-500/20">
              <div className="text-sm text-green-400 font-medium">Information-theoretically secure</div>
              <div className="text-xs text-slate-300 mt-1">No computational assumptions required</div>
            </div>
          </div>

          {/* Attack Resilience */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-medium text-white">Attack Resilience</h4>
              <div className="text-2xl font-bold text-orange-400">87.3%</div>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-300">Intercept-Resend</span>
                <span className="text-green-400">Detected</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Photon Splitting</span>
                <span className="text-green-400">Mitigated</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Trojan Horse</span>
                <span className="text-yellow-400">Partial</span>
              </div>
            </div>

            <div className="w-full bg-white/10 rounded-full h-2">
              <div className="h-2 bg-gradient-to-r from-orange-400 to-red-500 rounded-full" style={{width: '87.3%'}} />
            </div>
          </div>

          {/* Quantum Advantage */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-medium text-white">Quantum Advantage</h4>
              <div className="text-2xl font-bold text-purple-400">12.4×</div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-300">vs Classical RSA</span>
                <span className="text-purple-400 font-medium">8.7× faster</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-300">vs Post-Quantum</span>
                <span className="text-purple-400 font-medium">3.7× stronger</span>
              </div>
            </div>

            <div className="w-full bg-white/10 rounded-full h-2">
              <div className="h-2 bg-gradient-to-r from-purple-400 to-violet-500 rounded-full" style={{width: '92%'}} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Charts and Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <AnalyticsChart />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
        >
          <ComparisonTable />
        </motion.div>
      </div>
    </div>
  );
};