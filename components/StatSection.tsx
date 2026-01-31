import React from 'react';

interface StatSectionProps {
  onStatClick?: (label: string) => void;
}

export const StatSection: React.FC<StatSectionProps> = ({ onStatClick }) => {
  const stats = [
    { label: 'Skill Activities', value: '150+' },
    { label: 'Student Impact', value: '5,000+' },
    { label: 'Years of Service', value: '30+' },
    { label: 'Comm. Projects', value: '12' },
  ];

  return (
    <section className="py-20 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="relative p-[1px] rounded-2xl overflow-hidden group"
            >
              {/* Animated Border Background - New Indigo and Emerald color scheme */}
              <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_0%,rgba(99,102,241,0.5)_25%,transparent_50%,rgba(16,185,129,0.4)_75%,transparent_100%)] animate-rotate-slow opacity-100 group-hover:animate-rotate-fast transition-all duration-1000" />
              
              {/* Inner Content Card */}
              <div 
                onClick={() => onStatClick?.(stat.label)}
                className={`relative glass bg-[#020204]/90 p-6 md:p-8 rounded-[15px] border border-white/5 text-center cursor-pointer transition-all hover:bg-white/5 stat-card stat-card-${idx}`}
              >
                <div className="text-2xl md:text-3xl font-black text-white mb-2 transition-transform duration-300 group-hover:scale-105">
                  {stat.value}
                </div>
                <div className="text-[9px] md:text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] group-hover:text-indigo-500 transition-colors">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};