import React from 'react';
import { Users, HeartHandshake, Baby } from 'lucide-react';

export default function SubNavKependudukan({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'kependudukan', label: 'Kependudukan & Demografi', icon: Users },
    { id: 'bansos', label: 'Bantuan Sosial', icon: HeartHandshake },
    { id: 'stunting', label: 'Monitoring Stunting', icon: Baby },
  ];

  return (
    <div className="w-full bg-bg border-b border-slate-200">
      <div className="flex overflow-x-auto scrollbar-none px-3 sm:px-6 pt-2 sm:pt-3 space-x-1 sm:space-x-2 scroll-smooth">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 sm:gap-2 pb-2.5 sm:pb-3 px-3 sm:px-4 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap shrink-0 transition-all ${
                isActive
                  ? 'border-primary text-primary'
                  : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-primary' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}