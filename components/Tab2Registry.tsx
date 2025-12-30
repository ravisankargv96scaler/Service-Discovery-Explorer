import React, { useState } from 'react';
import { Plus, Trash2, Activity, Database } from 'lucide-react';
import { ServiceInstance } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

export const Tab2Registry: React.FC = () => {
  const [instances, setInstances] = useState<ServiceInstance[]>([
    { id: '1', name: 'OrderService', ip: '10.0.0.1', port: 8080, status: 'UP' },
  ]);

  const addInstance = () => {
    const id = Math.random().toString(36).substr(2, 9);
    const num = Math.floor(Math.random() * 255);
    const newInstance: ServiceInstance = {
      id,
      name: Math.random() > 0.5 ? 'OrderService' : 'PaymentService',
      ip: `10.0.0.${num}`,
      port: 8080,
      status: 'UP'
    };
    setInstances(prev => [...prev, newInstance]);
  };

  const removeInstance = (id: string) => {
    setInstances(prev => prev.filter(i => i.id !== id));
  };

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
        <h2 className="text-2xl font-bold mb-2 text-blue-400">The Service Registry</h2>
        <p className="text-slate-300">
          The Registry is a dynamic database (like a phonebook). Services <span className="text-green-400">register</span> themselves when they start and <span className="text-red-400">deregister</span> when they stop.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        
        {/* Control Panel */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-700 flex flex-col items-center justify-center space-y-6">
          <Database className="w-16 h-16 text-blue-500 mb-4" />
          <h3 className="text-lg font-bold text-white">Cloud Control</h3>
          <button 
            onClick={addInstance}
            className="w-full py-3 px-4 bg-green-600 hover:bg-green-500 text-white rounded-lg flex items-center justify-center gap-2 font-medium transition-colors"
          >
            <Plus size={18} /> Start New Instance
          </button>
          <div className="text-xs text-slate-500 text-center">
            Clicking this simulates a new container spinning up and calling the Registry API.
          </div>
        </div>

        {/* Registry Table */}
        <div className="lg:col-span-2 bg-slate-900 rounded-xl border border-slate-700 overflow-hidden flex flex-col">
          <div className="bg-slate-800 p-4 border-b border-slate-700 flex justify-between items-center">
            <span className="font-mono text-blue-400 font-bold flex items-center gap-2">
              <Activity size={16} /> LIVE REGISTRY DATA
            </span>
            <span className="text-xs text-slate-500">{instances.length} ACTIVE INSTANCES</span>
          </div>
          
          <div className="flex-1 overflow-auto p-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-slate-400 text-xs border-b border-slate-700">
                  <th className="p-2 font-medium">SERVICE NAME</th>
                  <th className="p-2 font-medium">ADDRESS</th>
                  <th className="p-2 font-medium">STATUS</th>
                  <th className="p-2 font-medium text-right">ACTION</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {instances.map((inst) => (
                    <motion.tr 
                      key={inst.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20, backgroundColor: 'rgba(239, 68, 68, 0.2)' }}
                      className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors font-mono text-sm"
                    >
                      <td className="p-3 text-white">{inst.name}</td>
                      <td className="p-3 text-slate-300">{inst.ip}:{inst.port}</td>
                      <td className="p-3">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-900 text-green-300 border border-green-700">
                          {inst.status}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <button 
                          onClick={() => removeInstance(inst.id)}
                          className="text-red-400 hover:text-red-300 hover:bg-red-900/30 p-1 rounded transition-colors"
                          title="Simulate Crash / Kill"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
                {instances.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-slate-500 italic">
                      Registry is empty. No healthy instances found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
