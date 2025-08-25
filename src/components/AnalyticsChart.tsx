import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const data = [
  { protocol: 'BB84', keyRate: 7200, security: 98.5, qber: 2.8 },
  { protocol: 'BB84+Decoy', keyRate: 8742, security: 99.8, qber: 2.3 },
  { protocol: 'MDI-QKD', keyRate: 6800, security: 99.9, qber: 1.9 },
  { protocol: 'CV-QKD', keyRate: 9200, security: 99.2, qber: 3.1 },
  { protocol: 'DI-QKD', keyRate: 5400, security: 99.99, qber: 1.5 }
];

export const AnalyticsChart: React.FC = () => {
  return (
    <div className="quantum-card p-6">
      <h3 className="text-xl font-semibold text-white mb-6">Protocol Performance Comparison</h3>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="protocol" 
              stroke="#64748b"
              fontSize={12}
            />
            <YAxis 
              stroke="#64748b"
              fontSize={12}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                color: 'white'
              }}
            />
            <Legend />
            <Bar 
              dataKey="keyRate" 
              name="Key Rate (bps)"
              fill="url(#keyRateGradient)"
              radius={[4, 4, 0, 0]}
            />
            <Bar 
              dataKey="security" 
              name="Security (%)"
              fill="url(#securityGradient)"
              radius={[4, 4, 0, 0]}
            />
            <defs>
              <linearGradient id="keyRateGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#00d4ff" stopOpacity={0.4}/>
              </linearGradient>
              <linearGradient id="securityGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.4}/>
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 p-4 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-lg border border-cyan-500/20">
        <div className="text-sm text-white font-medium mb-2">Key Insights</div>
        <ul className="text-xs text-slate-300 space-y-1">
          <li>• BB84 with Decoy States shows optimal balance of key rate and security</li>
          <li>• CV-QKD achieves highest key rates but with slightly higher QBER</li>
          <li>• DI-QKD provides maximum security but at reduced key generation speed</li>
        </ul>
      </div>
    </div>
  );
};