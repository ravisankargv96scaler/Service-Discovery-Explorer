import React, { useState, useEffect } from 'react';
import { DiagramNode } from './SharedUI';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export const Tab3ClientSide: React.FC = () => {
  const [step, setStep] = useState(0); // 0: Idle, 1: Req Registry, 2: Resp Registry, 3: Req Service, 4: Done
  const [log, setLog] = useState<string[]>([]);

  const runSimulation = () => {
    if (step !== 0) return;
    setLog([]);
    setStep(1);
    addLog("Client: Where is 'Service A'?");
    
    setTimeout(() => {
      setStep(2);
      addLog("Registry: 'Service A' is at 10.0.0.1 and 10.0.0.2");
    }, 1500);

    setTimeout(() => {
      setStep(3);
      addLog("Client: Load balancing... Choosing 10.0.0.2");
    }, 3000);

    setTimeout(() => {
      setStep(4);
      addLog("Service A (10.0.0.2): Hello! Here is your data.");
    }, 4500);

    setTimeout(() => {
      setStep(0);
    }, 6000);
  };

  const addLog = (msg: string) => setLog(prev => [...prev, msg]);

  // Animation variants
  const packetVariants = {
    idle: { opacity: 0 },
    step1: { opacity: 1, top: '20%', left: '50%', x: '-50%', y: 0 }, // Moving towards registry top
    step2: { opacity: 1, top: '20%', left: '50%', x: '-50%', y: 0, backgroundColor: '#4ade80' }, // Moving back
    step3: { opacity: 1, top: '60%', left: '70%', x: '-50%', y: 0, backgroundColor: '#60a5fa' }, // Moving to service
  };

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
        <h2 className="text-2xl font-bold mb-2 text-blue-400">Client-Side Discovery</h2>
        <p className="text-slate-300">
          The <strong>Client</strong> is responsible for querying the registry, choosing an available instance (Load Balancing), and making the request.
        </p>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="relative bg-slate-900/50 rounded-xl border border-dashed border-slate-700 min-h-[400px] flex-1">
            
            {/* Top: Registry */}
            <div className="absolute top-8 left-1/2 -translate-x-1/2">
              <DiagramNode title="Service Registry" icon="database" color="purple" />
            </div>

            {/* Bottom Left: Client */}
            <div className="absolute bottom-8 left-8">
              <DiagramNode title="Smart Client" icon="client" color="indigo" subTitle="Runs Load Balancer Logic" />
            </div>

            {/* Bottom Right: Services */}
            <div className="absolute bottom-8 right-8 flex gap-4">
               <DiagramNode title="Service A" subTitle="10.0.0.1" icon="server" color="slate" status="inactive" />
               <DiagramNode title="Service A" subTitle="10.0.0.2" icon="server" color="green" />
            </div>

            {/* Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-slate-700" strokeWidth="2">
               {/* Client to Registry */}
               <line x1="20%" y1="75%" x2="50%" y2="25%" strokeDasharray="5,5" />
               {/* Client to Service 2 */}
               <line x1="25%" y1="80%" x2="75%" y2="80%" />
            </svg>

            {/* Animated Packet */}
            {step > 0 && (
              <motion.div
                className="absolute w-4 h-4 rounded-full shadow-[0_0_10px_currentColor] z-20"
                initial={{ top: '75%', left: '20%' }} // Client Pos
                animate={
                  step === 1 ? { top: '25%', left: '50%', backgroundColor: '#fbbf24' } : // To Registry
                  step === 2 ? { top: '75%', left: '20%', backgroundColor: '#4ade80' } : // Back to Client
                  step === 3 ? { top: '80%', left: '75%', backgroundColor: '#60a5fa' } : // To Service
                  { opacity: 0 }
                }
                transition={{ duration: 1.2, ease: 'easeInOut' }}
              >
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-800 text-[10px] px-2 py-1 rounded border border-slate-600">
                  {step === 1 ? 'GET /services' : step === 2 ? 'List: [10.0.0.1, 10.0.0.2]' : step === 3 ? 'REQ -> 10.0.0.2' : ''}
                </div>
              </motion.div>
            )}
          </div>
          
          <div className="flex justify-center">
             <button 
               onClick={runSimulation}
               disabled={step !== 0}
               className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all w-full md:w-auto justify-center"
             >
               {step === 0 ? <><Play size={18} /> Start Flow</> : 'Simulating...'}
             </button>
          </div>
        </div>

        {/* Logs */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs overflow-y-auto max-h-[400px] h-full">
          <div className="text-slate-500 mb-2 border-b border-slate-800 pb-2">REQUEST LOGS</div>
          {log.length === 0 && <span className="text-slate-600 italic">Waiting for request...</span>}
          {log.map((l, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, x: -10 }} 
              animate={{ opacity: 1, x: 0 }} 
              className="mb-2 text-green-400"
            >
              <span className="text-slate-500 mr-2">[{new Date().toLocaleTimeString()}]</span>
              {l}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};