import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { motion } from 'framer-motion';

interface RealTimeMetricsProps {
  isRunning: boolean;
}

export const RealTimeMetrics: React.FC<RealTimeMetricsProps> = ({ isRunning }) => {
  const [data, setData] = useState<Array<{
    time: string;
    keyRate: number;
    qber: number;
    security: number;
  }>>([]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString();
      
      const newPoint = {
        time: timeStr,
        keyRate: 8000 + Math.random() * 2000 - 500,
        qber: 2 + Math.random() * 0.8 - 0.4,
        security: 98 + Math.random() * 2
      };

      setData(prev => {
        const updated = [...prev, newPoint];
        return updated.length > 20 ? updated.slice(-20) : updated;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  const latestMetrics = data.length > 0 ? data[data.length - 1] : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Key Rate Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="quantum-card p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Key Generation Rate</h3>
          <div className="text-2xl font-bold text-cyan-400">
            {latestMetrics ? `${Math.round(latestMetrics.keyRate)} bps` : '0 bps'}
          </div>
        </div>
        
        <div className="h-32">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="keyRateGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#00d4ff" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area 
                type="monotone" 
                dataKey="keyRate" 
                stroke="#00d4ff" 
                strokeWidth={2}
                fill="url(#keyRateGradient)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* QBER Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="quantum-card p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Quantum Bit Error Rate</h3>
          <div className="text-2xl font-bold text-orange-400">
            {latestMetrics ? `${latestMetrics.qber.toFixed(1)}%` : '0%'}
          </div>
        </div>
        
        <div className="h-32">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <Line 
                type="monotone" 
                dataKey="qber" 
                stroke="#f59e0b" 
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Security Level */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="quantum-card p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Security Level</h3>
          <div className="text-2xl font-bold text-green-400">
            {latestMetrics ? `${latestMetrics.security.toFixed(1)}%` : '0%'}
          </div>
        </div>
        
        <div className="h-32">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="securityGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area 
                type="monotone" 
                dataKey="security" 
                stroke="#10b981" 
                strokeWidth={2}
                fill="url(#securityGradient)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Protocol Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="quantum-card p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Protocol Status</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-slate-300">Key Sifting</span>
            <div className="flex items-center gap-2">
              <div className="w-20 h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
              </div>
              <span className="text-sm text-white">75%</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-slate-300">Error Correction</span>
            <div className="flex items-center gap-2">
              <div className="w-20 h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="w-1/2 h-full bg-gradient-to-r from-orange-400 to-red-500 rounded-full"></div>
              </div>
              <span className="text-sm text-white">50%</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-slate-300">Privacy Amplification</span>
            <div className="flex items-center gap-2">
              <div className="w-20 h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="w-1/4 h-full bg-gradient-to-r from-purple-400 to-violet-500 rounded-full"></div>
              </div>
              <span className="text-sm text-white">25%</span>
            </div>
          </div>
        </div>

        <div className="mt-6 p-3 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-lg border border-green-500/20">
          <div className="text-sm text-green-400 font-medium">All systems operational</div>
          <div className="text-xs text-slate-300 mt-1">Quantum advantage maintained</div>
        </div>
      </motion.div>
    </div>
  );
};