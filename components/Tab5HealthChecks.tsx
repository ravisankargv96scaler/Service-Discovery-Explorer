import React, { useState, useEffect } from 'react';
import { Heart, Activity, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Tab5HealthChecks: React.FC = () => {
  const [isServiceAlive, setIsServiceAlive] = useState(true);
  const [registryStatus, setRegistryStatus] = useState<'HEALTHY' | 'CRITICAL' | 'DEAD'>('HEALTHY');
  const [beats, setBeats] = useState<number[]>([]);
  const [missedBeats, setMissedBeats] = useState(0);

  // Heartbeat Loop
  useEffect(() => {
    if (!isServiceAlive) return;

    const interval = setInterval(() => {
      setBeats(prev => [...prev.slice(-4), Date.now()]);
      setMissedBeats(0);
      setRegistryStatus('HEALTHY');
    }, 1000);

    return () => clearInterval(interval);
  }, [isServiceAlive]);

  // Registry Monitor Loop
  useEffect(() => {
    const monitor = setInterval(() => {
      if (!isServiceAlive) {
        setMissedBeats(prev => {
          const newCount = prev + 1;
          if (newCount > 2 && newCount <= 5) setRegistryStatus('CRITICAL');
          if (newCount > 5) setRegistryStatus('DEAD');
          return newCount;
        });
      }
    }, 1000);
    return () => clearInterval(monitor);
  }, [isServiceAlive]);

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
        <h2 className="text-2xl font-bold mb-2 text-blue-400">Health Checks</h2>
        <p className="text-slate-300">
          Services send periodic <strong>Heartbeats</strong> to the Registry. If the Registry stops receiving them (timeout), it marks the service as unhealthy and removes it to prevent routing errors.
        </p>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-8 items-center justify-center bg-slate-900/50 p-8 rounded-xl border border-dashed border-slate-700">
        
        {/* Service Instance */}
        <div className="flex flex-col items-center">
          <div className={`relative p-8 rounded-2xl border-2 transition-all duration-300 ${isServiceAlive ? 'bg-green-900/20 border-green-500' : 'bg-red-900/20 border-red-500'}`}>
            <div className="flex flex-col items-center gap-4">
               <div className="relative">
                 <Heart 
                   size={64} 
                   className={`${isServiceAlive ? 'text-green-500' : 'text-slate-600'}`} 
                   fill={isServiceAlive ? "currentColor" : "none"}
                 />
                 {isServiceAlive && (
                   <motion.div
                     className="absolute inset-0 rounded-full border-4 border-green-400"
                     initial={{ scale: 1, opacity: 1 }}
                     animate={{ scale: 2, opacity: 0 }}
                     transition={{ duration: 1, repeat: Infinity }}
                   />
                 )}
               </div>
               <span className="font-bold text-lg">Service Instance</span>
               <button 
                 onClick={() => setIsServiceAlive(!isServiceAlive)}
                 className={`px-4 py-2 rounded font-bold transition-colors ${isServiceAlive ? 'bg-red-600 hover:bg-red-500' : 'bg-green-600 hover:bg-green-500'} text-white`}
               >
                 {isServiceAlive ? 'Simulate Crash' : 'Restart Service'}
               </button>
            </div>
          </div>
        </div>

        {/* Connection Line */}
        <div className="h-1 w-24 bg-slate-700 relative">
          <AnimatePresence>
            {isServiceAlive && (
               <motion.div 
                 key={beats.length} // new key every beat triggers animation
                 className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-green-400 rounded-full shadow-[0_0_10px_lime]"
                 initial={{ left: 0 }}
                 animate={{ left: '100%' }}
                 transition={{ duration: 0.8 }}
               />
            )}
          </AnimatePresence>
        </div>

        {/* Registry View */}
        <div className="flex flex-col items-center">
           <div className="bg-slate-950 p-6 rounded-xl border border-slate-700 w-64 min-h-[200px]">
              <div className="flex items-center gap-2 text-slate-400 border-b border-slate-800 pb-2 mb-4">
                 <Activity size={18} /> Registry Monitor
              </div>

              <div className="space-y-4">
                 <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Last Heartbeat:</span>
                    <span className="font-mono text-blue-300">
                       {isServiceAlive ? 'Just now' : `${missedBeats}s ago`}
                    </span>
                 </div>
                 
                 <div className={`p-3 rounded border text-center font-bold transition-all duration-300 ${
                   registryStatus === 'HEALTHY' ? 'bg-green-900/30 border-green-600 text-green-400' :
                   registryStatus === 'CRITICAL' ? 'bg-yellow-900/30 border-yellow-600 text-yellow-400' :
                   'bg-red-900/30 border-red-600 text-red-500 line-through decoration-2'
                 }`}>
                    {registryStatus === 'HEALTHY' && 'INSTANCE ACTIVE'}
                    {registryStatus === 'CRITICAL' && <span className="flex items-center justify-center gap-2"><AlertTriangle size={16}/> TIMEOUT...</span>}
                    {registryStatus === 'DEAD' && 'REMOVED'}
                 </div>
                 
                 <div className="text-xs text-slate-500 text-center mt-2">
                    {registryStatus === 'DEAD' 
                      ? "Instance removed from routing table." 
                      : "Listening for pulses..."}
                 </div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};
