import React from 'react';
import { Shield, Eye, Zap } from 'lucide-react';

const securityData = [
  {
    title: 'Information Security',
    value: 99.8,
    description: 'Unconditional security guaranteed',
    color: 'from-green-400 to-emerald-500',
    icon: Shield
  },
  {
    title: 'Attack Resilience',
    value: 87.3,
    description: 'Effective against known attacks',
    color: 'from-orange-400 to-red-500',
    icon: Eye
  },
  {
    title: 'Quantum Advantage',
    value: 92.4,
    description: 'Improvement over classical crypto',
    color: 'from-purple-400 to-violet-500',
    icon: Zap
  }
];

export const SecurityMetrics: React.FC = () => {
  return (
    <div className="quantum-card p-6">
      <h3 className="text-xl font-semibold text-white mb-6">Security Analysis</h3>
      
      <div className="space-y-6">
        {securityData.map((metric, index) => (
          <div key={metric.title} className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 bg-gradient-to-br ${metric.color} rounded-lg flex items-center justify-center`}>
                  <metric.icon className="w-4 h-4 text-white" />
                </div>
                <span className="text-white font-medium">{metric.title}</span>
              </div>
              <span className="text-white font-bold">{metric.value}%</span>
            </div>
            
            <div className="relative">
              <div className="w-full bg-white/10 rounded-full h-2">
                <div 
                  className={`h-2 bg-gradient-to-r ${metric.color} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${metric.value}%` }}
                />
              </div>
            </div>
            
            <p className="text-xs text-slate-400">{metric.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-lg border border-cyan-500/20">
        <div className="flex items-center gap-2 mb-2">
          <Shield className="w-4 h-4 text-cyan-400" />
          <span className="text-sm font-medium text-cyan-400">Security Status</span>
        </div>
        <p className="text-xs text-slate-300">
          All security metrics within acceptable thresholds. 
          Quantum advantage maintained across all protocols.
        </p>
      </div>
    </div>
  );
};