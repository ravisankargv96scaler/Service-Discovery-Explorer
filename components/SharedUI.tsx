import React from 'react';
import { Server, Database, Monitor, Smartphone, Globe } from 'lucide-react';

interface NodeProps {
  title: string;
  subTitle?: string;
  icon: 'server' | 'database' | 'client' | 'lb' | 'internet';
  color?: string;
  status?: 'active' | 'error' | 'inactive';
  children?: React.ReactNode;
  className?: string;
}

export const DiagramNode: React.FC<NodeProps> = ({ 
  title, 
  subTitle, 
  icon, 
  color = 'blue', 
  status = 'active',
  children,
  className = ''
}) => {
  const getIcon = () => {
    switch (icon) {
      case 'server': return <Server className="w-8 h-8" />;
      case 'database': return <Database className="w-8 h-8" />;
      case 'client': return <Monitor className="w-8 h-8" />;
      case 'lb': return <Globe className="w-8 h-8" />;
      default: return <Server className="w-8 h-8" />;
    }
  };

  const statusColor = 
    status === 'error' ? 'border-red-500 bg-red-900/20 text-red-100' :
    status === 'inactive' ? 'border-slate-600 bg-slate-800/50 text-slate-400' :
    `border-${color}-500 bg-${color}-900/20 text-${color}-100`;

  return (
    <div className={`relative flex flex-col items-center justify-center p-4 border-2 rounded-xl transition-all duration-300 ${statusColor} ${className} min-w-[140px]`}>
      <div className="mb-2 opacity-80">{getIcon()}</div>
      <div className="font-bold text-sm text-center">{title}</div>
      {subTitle && <div className="text-xs opacity-70 font-mono mt-1 text-center">{subTitle}</div>}
      {children}
    </div>
  );
};

export const Packet: React.FC<{
  show: boolean;
  label?: string;
  variant?: 'success' | 'error' | 'info';
}> = ({ show, label, variant = 'info' }) => {
  if (!show) return null;
  
  const bg = variant === 'error' ? 'bg-red-500' : variant === 'success' ? 'bg-green-500' : 'bg-blue-400';

  return (
    <div className="absolute z-20 flex flex-col items-center animate-bounce">
      <div className={`w-4 h-4 rounded-full ${bg} shadow-[0_0_10px_rgba(255,255,255,0.5)]`} />
      {label && <span className="text-[10px] bg-slate-800 px-1 rounded text-white mt-1 border border-slate-600 whitespace-nowrap">{label}</span>}
    </div>
  );
};
