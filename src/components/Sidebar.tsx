import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  BarChart3, 
  Network, 
  Shield, 
  Zap, 
  Settings, 
  Activity,
  Lock,
  Atom
} from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
  { path: '/', icon: BarChart3, label: 'Dashboard' },
  { path: '/simulation', icon: Zap, label: 'Simulation' },
  { path: '/network', icon: Network, label: 'Network Design' },
  { path: '/protocols', icon: Lock, label: 'Protocols' },
  { path: '/analytics', icon: Activity, label: 'Analytics' },
];

export const Sidebar: React.FC = () => {
  return (
    <motion.aside 
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.5 }}
      className="w-64 quantum-glass border-r border-white/10 flex flex-col"
    >
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 quantum-gradient rounded-xl flex items-center justify-center quantum-glow-animate">
            <Atom className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">QDK@MODERN</h1>
            <p className="text-xs text-slate-400">Quantum Simulation</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                isActive
                  ? 'quantum-gradient text-white shadow-lg'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`
            }
          >
            <item.icon className="w-5 h-5 transition-transform group-hover:scale-110" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <div className="quantum-card p-4">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-green-400" />
            <span className="text-sm font-medium text-white">Security Status</span>
          </div>
          <div className="text-xs text-slate-400">
            Quantum Advantage: <span className="text-green-400 font-medium">Active</span>
          </div>
        </div>
      </div>
    </motion.aside>
  );
};