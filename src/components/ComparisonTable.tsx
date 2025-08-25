import React from 'react';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const protocols = [
  {
    name: 'BB84 (Basic)',
    keyRate: '7.2k bps',
    security: 'High',
    complexity: 'Low',
    attackResistance: 'Medium',
    practical: 'Excellent',
    status: 'production'
  },
  {
    name: 'BB84 + Decoy',
    keyRate: '8.7k bps',
    security: 'Very High',
    complexity: 'Medium',
    attackResistance: 'High',
    practical: 'Excellent',
    status: 'production'
  },
  {
    name: 'MDI-QKD',
    keyRate: '6.8k bps',
    security: 'Very High',
    complexity: 'High',
    attackResistance: 'Very High',
    practical: 'Good',
    status: 'production'
  },
  {
    name: 'CV-QKD',
    keyRate: '9.2k bps',
    security: 'High',
    complexity: 'Medium',
    attackResistance: 'High',
    practical: 'Good',
    status: 'experimental'
  },
  {
    name: 'DI-QKD',
    keyRate: '5.4k bps',
    security: 'Maximum',
    complexity: 'Very High',
    attackResistance: 'Maximum',
    practical: 'Limited',
    status: 'theoretical'
  }
];

export const ComparisonTable: React.FC = () => {
  return (
    <div className="quantum-card p-6">
      <h3 className="text-xl font-semibold text-white mb-6">Protocol Comparison Matrix</h3>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left py-3 text-slate-300 font-medium">Protocol</th>
              <th className="text-center py-3 text-slate-300 font-medium">Key Rate</th>
              <th className="text-center py-3 text-slate-300 font-medium">Security</th>
              <th className="text-center py-3 text-slate-300 font-medium">Attack Resistance</th>
              <th className="text-center py-3 text-slate-300 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {protocols.map((protocol, index) => (
              <tr key={protocol.name} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="py-4 text-white font-medium">{protocol.name}</td>
                <td className="py-4 text-center">
                  <span className="text-cyan-400 font-mono">{protocol.keyRate}</span>
                </td>
                <td className="py-4 text-center">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    protocol.security === 'Maximum' ? 'bg-purple-500/20 text-purple-300' :
                    protocol.security === 'Very High' ? 'bg-green-500/20 text-green-300' :
                    protocol.security === 'High' ? 'bg-blue-500/20 text-blue-300' :
                    'bg-yellow-500/20 text-yellow-300'
                  }`}>
                    {protocol.security}
                  </span>
                </td>
                <td className="py-4 text-center">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    protocol.attackResistance === 'Maximum' ? 'bg-purple-500/20 text-purple-300' :
                    protocol.attackResistance === 'Very High' ? 'bg-green-500/20 text-green-300' :
                    protocol.attackResistance === 'High' ? 'bg-blue-500/20 text-blue-300' :
                    'bg-yellow-500/20 text-yellow-300'
                  }`}>
                    {protocol.attackResistance}
                  </span>
                </td>
                <td className="py-4 text-center">
                  <div className="flex items-center justify-center">
                    {protocol.status === 'production' ? (
                      <CheckCircle className="w-4 h-4 text-green-400" />
                    ) : protocol.status === 'experimental' ? (
                      <AlertCircle className="w-4 h-4 text-yellow-400" />
                    ) : (
                      <XCircle className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex items-center justify-between text-xs">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <CheckCircle className="w-3 h-3 text-green-400" />
            <span className="text-slate-400">Production Ready</span>
          </div>
          <div className="flex items-center gap-1">
            <AlertCircle className="w-3 h-3 text-yellow-400" />
            <span className="text-slate-400">Experimental</span>
          </div>
          <div className="flex items-center gap-1">
            <XCircle className="w-3 h-3 text-slate-400" />
            <span className="text-slate-400">Theoretical</span>
          </div>
        </div>

        <button className="text-cyan-400 hover:text-cyan-300 transition-colors">
          View Detailed Analysis →
        </button>
      </div>
    </div>
  );
};