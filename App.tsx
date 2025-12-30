import React, { useState } from 'react';
import { TabId } from './types';
import { Tab1Problem } from './components/Tab1Problem';
import { Tab2Registry } from './components/Tab2Registry';
import { Tab3ClientSide } from './components/Tab3ClientSide';
import { Tab4ServerSide } from './components/Tab4ServerSide';
import { Tab5HealthChecks } from './components/Tab5HealthChecks';
import { Tab6Quiz } from './components/Tab6Quiz';
import { LayoutGrid, AlertTriangle, Database, Smartphone, Server, Activity, GraduationCap } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>(TabId.PROBLEM);

  const tabs = [
    { id: TabId.PROBLEM, label: 'The Problem', icon: AlertTriangle },
    { id: TabId.REGISTRY, label: 'Service Registry', icon: Database },
    { id: TabId.CLIENT_SIDE, label: 'Client-Side', icon: Smartphone },
    { id: TabId.SERVER_SIDE, label: 'Server-Side', icon: Server },
    { id: TabId.HEALTH, label: 'Health Checks', icon: Activity },
    { id: TabId.QUIZ, label: 'Quiz', icon: GraduationCap },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case TabId.PROBLEM: return <Tab1Problem />;
      case TabId.REGISTRY: return <Tab2Registry />;
      case TabId.CLIENT_SIDE: return <Tab3ClientSide />;
      case TabId.SERVER_SIDE: return <Tab4ServerSide />;
      case TabId.HEALTH: return <Tab5HealthChecks />;
      case TabId.QUIZ: return <Tab6Quiz />;
      default: return <Tab1Problem />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30">
      
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <LayoutGrid size={24} className="text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Service Discovery <span className="font-light">Explorer</span>
            </h1>
          </div>
          <div className="hidden md:block text-xs text-slate-500 font-mono">
             v1.0.0 | Interactive Learning Module
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Navigation */}
        <nav className="lg:w-64 flex-shrink-0">
           <div className="bg-slate-900 rounded-xl border border-slate-800 p-2 shadow-xl sticky top-24">
             {tabs.map((tab) => {
               const Icon = tab.icon;
               const isActive = activeTab === tab.id;
               return (
                 <button
                   key={tab.id}
                   onClick={() => setActiveTab(tab.id)}
                   className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 mb-1 ${
                     isActive 
                       ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50 translate-x-1' 
                       : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                   }`}
                 >
                   <Icon size={18} className={isActive ? 'text-blue-200' : 'opacity-70'} />
                   {tab.label}
                 </button>
               )
             })}
           </div>
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 min-h-[600px] bg-slate-900/50 rounded-2xl border border-slate-800/50 p-1 md:p-6 shadow-2xl relative overflow-hidden">
           {/* Background decorative elements */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
           
           <div className="relative z-10 h-full p-4">
             {renderContent()}
           </div>
        </main>
      </div>

    </div>
  );
};

export default App;
