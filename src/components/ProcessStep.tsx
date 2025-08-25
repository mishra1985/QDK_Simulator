import React from 'react';
import { motion } from 'framer-motion';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface ProcessStepProps {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  index: number;
}

export const ProcessStep: React.FC<ProcessStepProps> = ({ title, description, icon: Icon, color, index }) => {
  const colorClasses = {
    cyan: 'from-cyan-400 to-blue-500',
    purple: 'from-purple-400 to-violet-500',
    orange: 'from-orange-400 to-red-500',
    green: 'from-green-400 to-emerald-500',
    blue: 'from-blue-400 to-indigo-500'
  };

  return (
    <div className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} gap-8`}>
      <div className="flex-1">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className={`quantum-card p-8 ${index % 2 === 0 ? 'text-left' : 'text-right'}`}
        >
          <div className={`flex items-center gap-4 mb-4 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
            <div className={`w-12 h-12 bg-gradient-to-br ${colorClasses[color as keyof typeof colorClasses]} rounded-xl flex items-center justify-center`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-slate-400">
              {String(index + 1).padStart(2, '0')}
            </div>
          </div>
          
          <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
          <p className="text-slate-300 text-lg leading-relaxed">{description}</p>
        </motion.div>
      </div>

      <div className="flex-shrink-0">
        <div className="w-4 h-4 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full quantum-glow-pulse" />
      </div>

      <div className="flex-1">
        {index < 4 && (
          <div className={`h-px bg-gradient-to-r ${index % 2 === 0 ? 'from-transparent to-cyan-500/50' : 'from-cyan-500/50 to-transparent'}`} />
        )}
      </div>
    </div>
  );
};