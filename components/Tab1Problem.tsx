import React, { useState } from 'react';
import { ArrowRight, RefreshCcw, AlertCircle, CheckCircle } from 'lucide-react';
import { DiagramNode } from './SharedUI';
import { motion, AnimatePresence } from 'framer-motion';

export const Tab1Problem: React.FC = () => {
  const [configIp, setConfigIp] = useState('192.168.1.50');
  const [serviceIp, setServiceIp] = useState('192.168.1.50');
  const [requestStatus, setRequestStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isAnimating, setIsAnimating] = useState(false);

  const handleRestart = () => {
    // Generate a random IP
    const newIp = `10.0.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
    setServiceIp(newIp);
    setRequestStatus('idle');
  };

  const handleRequest = () => {
    setIsAnimating(true);
    setRequestStatus('idle');
    setTimeout(() => {
      setIsAnimating(false);
      if (configIp === serviceIp) {
        setRequestStatus('success');
      } else {
        setRequestStatus('error');
      }
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
        <h2 className="text-2xl font-bold mb-2 text-blue-400">The Problem: Hardcoded IPs</h2>
        <p className="text-slate-300">
          In cloud environments, services restart and move. If a client hardcodes an IP address, the link breaks when the service moves.
        </p>
      </div>

      <div className="flex-1 flex flex-col md:flex-row items-center justify-around relative bg-slate-900/50 p-8 rounded-xl border border-dashed border-slate-700">
        
        {/* Client Side */}
        <div className="flex flex-col items-center space-y-4 z-10">
          <DiagramNode title="Legacy Client" icon="client" color="indigo">
            <div className="mt-4 bg-slate-950 p-3 rounded border border-slate-700 font-mono text-xs text-left w-full">
              <span className="text-slate-500">// config.js</span><br/>
              <span className="text-purple-400">const</span> SERVICE_URL = <br/>
              <span className="text-orange-400">"{configIp}"</span>;
            </div>
          </DiagramNode>
          <button 
            onClick={handleRequest}
            disabled={isAnimating}
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-full font-bold shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-2"
          >
            {isAnimating ? 'Connecting...' : 'Send Request'} <ArrowRight size={16} />
          </button>
        </div>

        {/* Connection Animation */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-800 -z-0"></div>
        {isAnimating && (
           <motion.div 
             className="absolute top-1/2 left-[20%] w-4 h-4 bg-white rounded-full shadow-[0_0_15px_white] z-20"
             initial={{ left: '25%' }}
             animate={{ left: '75%' }}
             transition={{ duration: 1.4, ease: "linear" }}
           />
        )}

        {/* Status Feedback */}
        <div className="absolute top-[40%] left-1/2 -translate-x-1/2 z-20">
          {requestStatus === 'error' && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex flex-col items-center">
              <div className="bg-red-500 p-2 rounded-full shadow-lg shadow-red-500/50">
                <AlertCircle size={32} className="text-white" />
              </div>
              <span className="bg-red-900/90 text-red-100 text-xs px-2 py-1 rounded mt-2 border border-red-500">
                Connection Refused<br/>(IP Mismatch)
              </span>
            </motion.div>
          )}
          {requestStatus === 'success' && (
             <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="bg-green-500 p-2 rounded-full shadow-lg shadow-green-500/50">
                <CheckCircle size={32} className="text-white" />
             </motion.div>
          )}
        </div>

        {/* Service Side */}
        <div className="flex flex-col items-center space-y-4 z-10">
          <AnimatePresence mode='wait'>
            <motion.div
              key={serviceIp}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <DiagramNode 
                title="Microservice A" 
                subTitle={serviceIp} 
                icon="server" 
                color="green" 
                status="active"
              />
            </motion.div>
          </AnimatePresence>
          
          <button 
            onClick={handleRestart}
            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded border border-slate-600 flex items-center gap-2 text-sm"
          >
            <RefreshCcw size={14} /> Auto-Scale / Restart
          </button>
        </div>

      </div>
    </div>
  );
};
