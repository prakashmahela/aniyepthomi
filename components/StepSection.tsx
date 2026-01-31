
import React from 'react';

interface StepSectionProps {
  onStepClick?: (id: string) => void;
}

export const StepSection: React.FC<StepSectionProps> = ({ onStepClick }) => {
  const steps = [
    {
      id: 'journey-foundations',
      number: '01',
      title: 'Building Foundations',
      desc: 'The transition of Livingstone Foundation International from a school to a premier college.',
      img: 'https://picsum.photos/seed/school/600/400'
    },
    {
      id: 'journey-character',
      number: '02',
      title: 'Character First',
      desc: 'Integrating moral education and character-building as the primary pillar of youth worth.',
      img: 'https://picsum.photos/seed/moral/600/400'
    },
    {
      id: 'journey-excellence',
      number: '03',
      title: 'Global Excellence',
      desc: 'Partnering with the Adani Group to provide world-class vocational training in modern tech.',
      img: 'https://picsum.photos/seed/tech/600/400'
    }
  ];

  return (
    <section className="py-24 px-6 bg-slate-900/30 relative overflow-hidden">
      {/* Premium Ambient Background Aura - Non Hover Animation */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] rounded-full -z-10 animate-aura" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-emerald-600/5 blur-[150px] rounded-full -z-10 animate-aura" style={{ animationDelay: '-5s' }} />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="animate-reveal">
             <h2 className="text-sm font-bold text-emerald-500 uppercase tracking-[0.3em] mb-4">The Journey</h2>
             <h3 className="text-4xl md:text-6xl font-black text-white mb-8">A legacy of servant leadership.</h3>
             <p className="text-slate-400 text-lg max-w-lg">
               Ani Yepthomi believes that one "does not need a position to serve." Her journey is defined by consistent impact and the joy of giving.
             </p>
          </div>
          <div className="relative animate-float-subtle">
             <div className="absolute inset-0 bg-emerald-500/20 blur-[100px] rounded-full z-0" />
             
             {/* Premium Image Container with Animated Border */}
             <div className="relative p-[1px] rounded-[41px] overflow-hidden group">
                <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_0%,rgba(16,185,129,0.3)_30%,transparent_60%,rgba(255,255,255,0.1)_80%,transparent_100%)] animate-rotate-slow opacity-100 group-hover:animate-rotate-fast transition-all duration-700" />
                
                <div className="glass bg-[#020204]/90 rounded-[40px] p-2 relative z-10 overflow-hidden shadow-2xl">
                    <img 
                      src="https://i.ibb.co/S4cy17Cz/Whats-App-Image-2026-01-22-at-1-01-24-PM.jpg" 
                      alt="Ani Yepthomi - The Journey" 
                      className="rounded-[32px] w-full brightness-90 group-hover:brightness-100 transition-all duration-700"
                    />
                </div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          <div className="hidden md:block absolute top-10 left-0 w-full h-[2px] bg-gradient-to-r from-emerald-500/0 via-emerald-500/30 to-emerald-500/0 z-0" />
          
          {steps.map((step, idx) => (
            <div 
              key={idx} 
              className="relative z-10 cursor-pointer group/step animate-reveal"
              style={{ animationDelay: `${0.2 * (idx + 1)}s` }}
              onClick={() => onStepClick?.(step.id)}
            >
              {/* Premium Animated Border for Step Number/Icon Area - Pulsing non-hover state */}
              <div className="relative p-[1px] w-fit rounded-2xl overflow-hidden mb-8 animate-pulse-subtle group-hover/step:scale-110 transition-transform duration-500">
                 <div className="absolute inset-[-200%] bg-[conic-gradient(from_0deg,transparent_0%,rgba(16,185,129,0.4)_25%,transparent_50%,rgba(255,255,255,0.3)_75%,transparent_100%)] animate-rotate-slow pointer-events-none" />
                 <div className="relative w-16 h-16 bg-white text-slate-950 flex items-center justify-center rounded-[15px] text-2xl font-black shadow-xl">
                    {step.number}
                 </div>
              </div>
              
              <h4 className="text-2xl font-bold text-white mb-4 group-hover/step:text-emerald-400 transition-colors">{step.title}</h4>
              <p className="text-slate-400 leading-relaxed group-hover/step:text-slate-200 transition-colors">
                {step.desc}
              </p>
              
              {/* Progress Line Indication (Subtle Non-Hover state) */}
              <div className="mt-6 w-full h-[1px] bg-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-emerald-500/40 translate-x-[-100%] group-hover/step:translate-x-0 transition-transform duration-1000" />
              </div>

              <div className="mt-4 flex items-center gap-2 opacity-40 group-hover/step:opacity-100 transition-all">
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Read Registry</span>
                <div className="h-[1px] w-6 bg-emerald-500 transition-all duration-500 group-hover/step:w-12" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
