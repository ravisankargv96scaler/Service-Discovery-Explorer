import React, { useState } from 'react';
import { DiagramNode } from './SharedUI';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export const Tab4ServerSide: React.FC = () => {
  const [step, setStep] = useState(0); 

  const runSimulation = () => {
    if (step !== 0) return;
    setStep(1);
    setTimeout(() => setStep(2), 1500); // LB -> Registry
    setTimeout(() => setStep(3), 3000); // Registry -> LB
    setTimeout(() => setStep(4), 4500); // LB -> Service
    setTimeout(() => setStep(0), 6000);
  };

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
        <h2 className="text-2xl font-bold mb-2 text-blue-400">Server-Side Discovery</h2>
        <p className="text-slate-300">
          The Client connects to a <strong>Load Balancer (LB)</strong>. The LB queries the Registry and forwards traffic. The Client knows nothing about the backend complexity.
        </p>
      </div>

      <div className="flex-1 flex flex-col gap-6">
        <div className="relative bg-slate-900/50 rounded-xl border border-dashed border-slate-700 p-8 flex items-center justify-center flex-1 min-h-[400px]">
          
          {/* Layout Grid */}
          <div className="grid grid-cols-3 grid-rows-2 gap-x-12 gap-y-12 w-full max-w-4xl relative z-10">
            
            {/* Row 1: Client -> LB -> Registry */}
            <div className="flex justify-center items-center">
               <DiagramNode title="Client" icon="client" color="indigo" subTitle="Simple Logic" />
            </div>
            <div className="flex justify-center items-center">
               <DiagramNode title="Load Balancer" icon="lb" color="orange" subTitle="AWS ELB / Nginx" />
            </div>
            <div className="flex justify-center items-center">
               <DiagramNode title="Registry" icon="database" color="purple" />
            </div>

            {/* Row 2: Services */}
            <div className="col-start-2 col-span-2 flex justify-around mt-8 border-t border-slate-700 pt-8 relative">
               <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-slate-900 text-slate-500 text-xs px-2">Backend Network</div>
               <DiagramNode title="Service 1" icon="server" color="green" />
               <DiagramNode title="Service 2" icon="server" color="green" />
            </div>
          </div>

          {/* Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-slate-600" strokeWidth="2">
            {/* Client to LB */}
            <line x1="20%" y1="35%" x2="45%" y2="35%" />
            {/* LB to Registry */}
            <line x1="55%" y1="35%" x2="80%" y2="35%" strokeDasharray="4,4" />
            {/* LB to Services */}
            <path d="M 50% 45% L 50% 65% L 60% 65%" fill="none" />
          </svg>

          {/* Animation Packet */}
          {step > 0 && (
            <motion.div
              className="absolute w-5 h-5 bg-white rounded-full shadow-[0_0_15px_white] z-20 flex items-center justify-center"
              initial={{ left: '20%', top: '35%' }}
              animate={
                 step === 1 ? { left: '50%', top: '35%' } : // Client -> LB
                 step === 2 ? { left: '80%', top: '35%', backgroundColor: '#fbbf24' } : // LB -> Registry
                 step === 3 ? { left: '50%', top: '35%', backgroundColor: '#fbbf24' } : // Registry -> LB
                 step === 4 ? { left: '65%', top: '75%', backgroundColor: '#4ade80' } : // LB -> Service
                 { opacity: 0 }
              }
              transition={{ duration: 1.4, ease: 'easeInOut' }}
            >
               <div className="absolute -top-8 bg-slate-800 text-[10px] px-2 py-1 rounded border border-slate-600 whitespace-nowrap">
                  {step === 1 ? 'HTTP REQ' : step === 2 ? 'Where is Service?' : step === 3 ? 'Addr: 10.0.2' : 'Forwarding'}
               </div>
            </motion.div>
          )}

        </div>
        
        <div className="flex justify-center pb-4">
           <button 
             onClick={runSimulation}
             disabled={step !== 0}
             className="bg-orange-600 hover:bg-orange-500 disabled:bg-slate-700 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-orange-500/20 flex items-center gap-2 transition-all w-full md:w-auto justify-center"
           >
             {step === 0 ? <><Play size={18} /> Send Request</> : 'Routing...'}
           </button>
        </div>
      </div>
    </div>
  );
};