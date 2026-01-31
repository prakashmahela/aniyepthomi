import React from 'react';
import { ShieldCheck, Globe2, Zap, Rocket } from 'lucide-react';

interface LegacyPillarsProps {
  onPillarClick?: (id: string) => void;
}

export const LegacyPillars: React.FC<LegacyPillarsProps> = ({ onPillarClick }) => {
  const pillars = [
    {
      id: "pillar-ethical",
      icon: <ShieldCheck size={20} className="text-white md:w-6 md:h-6" />,
      title: "Ethical Governance",
      description: "Establishing a framework of integrity within Naga educational systems, ensuring transparency and servant leadership at every institutional level.",
      metric: "30+ Years",
      accent: "bg-indigo-500",
      bgClass: "pillar-card-0"
    },
    {
      id: "pillar-global",
      icon: <Globe2 size={20} className="text-white md:w-6 md:h-6" />,
      title: "Global Connectivity",
      description: "Bridging the gap between the Northeast and international standards through strategic global partnerships and exchange programs.",
      metric: "Global Impact",
      accent: "bg-emerald-500",
      bgClass: "pillar-card-1"
    },
    {
      id: "pillar-innovation",
      icon: <Zap size={20} className="text-white md:w-6 md:h-6" />,
      title: "Rapid Innovation",
      description: "Consistently pivoting to modern technology, from early digital integration in the 2000s to the current focus on AI and robotics.",
      metric: "Future Ready",
      accent: "bg-amber-500",
      bgClass: "pillar-card-2"
    },
    {
      id: "pillar-mentorship",
      icon: <Rocket size={20} className="text-white md:w-6 md:h-6" />,
      title: "Strategic Mentorship",
      description: "Directly coaching the next generation of civil servants, entrepreneurs, and artists who are now leading Nagaland's progress.",
      metric: "5k+ Leaders",
      accent: "bg-pink-500",
      bgClass: "pillar-card-3"
    }
  ];

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Background Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/5 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-[10px] font-black text-rose-500 uppercase tracking-[0.5em] mb-4 text-center md:text-left">Strategic Impact</h2>
            <h3 className="text-3xl md:text-6xl font-black text-white leading-tight text-center md:text-left">
              The Pillars of <br />
              <span className="bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent italic">Transformational</span> Change
            </h3>
          </div>
          <p className="text-slate-400 text-sm md:text-lg max-w-sm pb-2 font-medium text-center md:text-left">
            Beyond the classroom, these core values define the long-term success of the Livingstone mission.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {pillars.map((pillar, idx) => (
            <div 
              key={idx} 
              onClick={() => onPillarClick?.(pillar.id)}
              className="group relative p-[1px] rounded-[24px] md:rounded-[32px] overflow-hidden hover:-translate-y-2 transition-all duration-500 cursor-pointer shadow-2xl animate-float-subtle"
              style={{ animationDelay: `${idx * 0.6}s` }}
            >
              {/* Premium Animated Border - Subtle White Shine */}
              <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_0%,rgba(255,255,255,0.1)_20%,transparent_40%,rgba(255,255,255,0.05)_70%,transparent_100%)] animate-rotate-slow opacity-0 group-hover:opacity-100 group-hover:animate-rotate-fast transition-all duration-700" />
              
              {/* Inner Content Card - Optimized Padding for Mobile */}
              <div className={`relative h-full p-5 md:p-10 rounded-[23px] md:rounded-[31px] border border-white/5 group-hover:border-white/20 transition-all flex flex-col overflow-hidden pillar-card ${pillar.bgClass}`}>
                
                {/* Modern Noise Overlay for Texture */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-150" />
                
                {/* Subtle Inner Depth Shadow */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-black/30 opacity-60" />

                <div className="relative z-10 flex flex-col h-full">
                  <div className={`w-10 h-10 md:w-14 md:h-14 rounded-[14px] md:rounded-[18px] ${pillar.accent}/20 backdrop-blur-md flex items-center justify-center mb-4 md:mb-8 border border-white/10 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                    <div className="drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
                      {pillar.icon}
                    </div>
                  </div>
                  
                  <div className="mb-2 md:mb-4">
                    <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] text-white/40 group-hover:text-white/80 transition-colors">
                      {pillar.metric}
                    </span>
                    <h4 className="text-base md:text-2xl font-black text-white mt-1 tracking-tight leading-tight">{pillar.title}</h4>
                  </div>
                  
                  <p className="text-slate-300/80 text-[10px] md:text-sm leading-relaxed mb-6 md:mb-10 flex-grow font-light line-clamp-4 md:line-clamp-none">
                    {pillar.description}
                  </p>

                  <div className="pt-4 md:pt-6 border-t border-white/5 flex items-center justify-between mt-auto">
                    <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-white/30 group-hover:text-white transition-colors">Record</span>
                    <div className={`w-6 md:w-8 h-[1.5px] md:h-[2px] ${pillar.accent} rounded-full transition-all duration-500 group-hover:w-12 md:group-hover:w-16`} />
                  </div>
                </div>

                {/* Animated Inner Shine on Hover */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              </div>

              {/* Precise Animated Corner Borders */}
              <div className="absolute top-0 right-0 w-12 md:w-16 h-12 md:h-16 overflow-hidden pointer-events-none">
                <div className={`absolute top-0 right-0 w-full h-[1px] ${pillar.accent} opacity-0 group-hover:opacity-50 transition-all duration-500 translate-x-full group-hover:translate-x-0`} />
                <div className={`absolute top-0 right-0 h-full w-[1px] ${pillar.accent} opacity-0 group-hover:opacity-50 transition-all duration-500 -translate-y-full group-hover:translate-y-0`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};