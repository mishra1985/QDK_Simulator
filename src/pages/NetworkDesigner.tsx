import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Network, Plus, Save, Download, Settings } from 'lucide-react';
import { NetworkCanvas } from '../components/NetworkCanvas';
import { TopologySelector } from '../components/TopologySelector';

export const NetworkDesigner: React.FC = () => {
  const [selectedTopology, setSelectedTopology] = useState('custom');
  const [nodes, setNodes] = useState<Array<{
    id: string;
    x: number;
    y: number;
    type: 'alice' | 'bob' | 'repeater' | 'satellite' | 'ground';
    label: string;
  }>>([]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white">Network Designer</h1>
          <p className="text-slate-300 mt-1">Design and configure quantum communication networks</p>
        </div>

        <div className="flex items-center gap-3">
          <button className="quantum-button flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Node
          </button>
          <button className="quantum-button flex items-center gap-2">
            <Save className="w-4 h-4" />
            Save Design
          </button>
          <button className="quantum-button flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Topology Selector */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <TopologySelector 
            selected={selectedTopology}
            onChange={setSelectedTopology}
          />
        </motion.div>

        {/* Network Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3"
        >
          <NetworkCanvas 
            topology={selectedTopology}
            nodes={nodes}
            onNodesChange={setNodes}
          />
        </motion.div>
      </div>
    </div>
  );
};