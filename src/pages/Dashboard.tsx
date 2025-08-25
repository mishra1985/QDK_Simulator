import React from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, 
  Shield, 
  Zap, 
  Network, 
  TrendingUp, 
  AlertTriangle,
  Eye,
  Lock,
  Atom
} from 'lucide-react';
import { MetricsCard } from '../components/MetricsCard';
import { PerformanceChart } from '../components/PerformanceChart';
import { NetworkTopology } from '../components/NetworkTopology';
import { SecurityMetrics } from '../components/SecurityMetrics';

export const Dashboard: React.FC = () => {
  const metrics = [
    {
      title: 'Final Key Rate',
      value: '8,742 bps',
      change: '+12.3% vs baseline',
      icon: Zap,
      color: 'from-green-400 to-emerald-500'
    },
    {
      title: 'QBER',
      value: '2.3%',
      change: 'Within threshold',
      icon: Eye,
      color: 'from-orange-400 to-amber-500'
    },
    {
      title: 'Security Level',
      value: '99.8%',
      change: 'Information-theoretic',
      icon: Shield,
      color: 'from-cyan-400 to-blue-500'
    },
    {
      title: 'Network Efficiency',
      value: '85%',
      change: 'Resource utilization',
      icon: Activity,
      color: 'from-purple-400 to-violet-500'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center py-8"
      >
        <h1 className="text-4xl font-bold text-white mb-2">
          Quantum Key Distribution Simulation
        </h1>
        <p className="text-slate-300 text-lg">
          Advanced QKD Protocol Analysis & Network Security Evaluation
        </p>
      </motion.div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <MetricsCard {...metric} />
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="lg:col-span-2"
        >
          <PerformanceChart />
        </motion.div>

        {/* Security Metrics */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <SecurityMetrics />
        </motion.div>
      </div>

      {/* Network Topology */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <NetworkTopology />
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="quantum-card p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-white">Recent Simulations</h3>
          <button className="quantum-button text-sm px-4 py-2">
            View All
          </button>
        </div>

        <div className="space-y-4">
          {[
            {
              protocol: 'BB84 with Decoy States',
              topology: 'Mesh Network',
              status: 'Completed',
              keyRate: '9,234 bps',
              security: '99.9%'
            },
            {
              protocol: 'MDI-QKD',
              topology: 'Ring Network',
              status: 'Running',
              keyRate: '7,856 bps',
              security: '99.7%'
            },
            {
              protocol: 'CV-QKD',
              topology: 'Satellite-Ground',
              status: 'Queued',
              keyRate: '--',
              security: '--'
            }
          ].map((sim, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center">
                  <Atom className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-medium text-white">{sim.protocol}</h4>
                  <p className="text-sm text-slate-400">{sim.topology}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6 text-sm">
                <div className="text-center">
                  <div className="text-slate-400">Key Rate</div>
                  <div className="text-white font-medium">{sim.keyRate}</div>
                </div>
                <div className="text-center">
                  <div className="text-slate-400">Security</div>
                  <div className="text-white font-medium">{sim.security}</div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  sim.status === 'Completed' ? 'bg-green-500/20 text-green-300' :
                  sim.status === 'Running' ? 'bg-blue-500/20 text-blue-300' :
                  'bg-yellow-500/20 text-yellow-300'
                }`}>
                  {sim.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};