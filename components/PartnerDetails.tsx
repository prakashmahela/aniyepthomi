
import React from 'react';
import { ArrowLeft, Handshake, Target, ShieldCheck, Globe } from 'lucide-react';

export const PartnerDetails: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 relative overflow-x-hidden min-h-screen">
      {/* Premium Ambient Background Aura */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-500/10 blur-[150px] rounded-full -z-10 animate-aura" />
      
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-indigo-400 font-bold mb-12 hover:opacity-70 transition-all uppercase tracking-[0.3em] text-[10px] bg-white/5 px-4 py-2 rounded-full border border-white/10 shadow-lg animate-reveal">
          <ArrowLeft size={14} /> Back
        </button>

        <header className="mb-20 animate-reveal" style={{ animationDelay: '0.2s' }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 glass border border-white/10 rounded-full mb-6">
            <Handshake size={12} className="text-indigo-400" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Collaborative Vision</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[1.05] tracking-tighter">
            Partner <br />
            <span className="text-indigo-500 italic">with LFI</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium border-l-2 border-indigo-500/30 pl-6">
            Join a network of global visionaries dedicated to redefining the educational landscape of Northeast India through strategic synergy.
          </p>
        </header>

        <div className="space-y-16 text-slate-300 text-lg leading-relaxed font-light">
          <section className="animate-reveal" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-3xl font-bold text-white mb-8">Strategic Alignment</h2>
            <p className="mb-8">
              Livingstone Foundation International is more than an institution; it is an ecosystem of innovation. We seek partners who share our commitment to technological sovereignty, ethical leadership, and sustainable community growth. By partnering with us, you aren't just supporting a school—you are investing in the primary intellectual engine of Nagaland.
            </p>
            <p>
              Our partnership models are designed for long-term impact. Whether you are a corporate entity looking to fulfill CSR mandates or an international academic body seeking research collaboration, we provide a transparent and high-impact framework for your contribution.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-reveal" style={{ animationDelay: '0.6s' }}>
            <div className="p-10 glass rounded-[40px] border border-white/5 hover:border-indigo-500/30 transition-all">
              <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-6">
                <Target size={24} className="text-indigo-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Institutional Synergy</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Collaborate on curriculum development, faculty exchange, and joint research projects that bridge the gap between regional traditional knowledge and global scientific progress.
              </p>
            </div>
            <div className="p-10 glass rounded-[40px] border border-white/5 hover:border-indigo-500/30 transition-all">
              <ShieldCheck size={24} className="text-indigo-400 w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-6" />
              <h3 className="text-xl font-bold text-white mb-4">CSR & Impact</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Direct your corporate resources toward transparent, measurable social projects—from rural literacy drives to high-tech vocational labs that create immediate employability.
              </p>
            </div>
          </div>

          <section className="bg-white/5 p-12 rounded-[48px] border border-white/5 relative overflow-hidden animate-reveal shadow-2xl" style={{ animationDelay: '0.8s' }}>
            <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-indigo-500/5 blur-[100px] animate-liquid pointer-events-none" />
            <h2 className="text-3xl font-bold text-white mb-8 relative z-10">The Impact Multiplier</h2>
            <p className="mb-8 relative z-10">
              Partners of LFI gain access to a unique reservoir of untapped potential. We act as your ground-level operatives, ensuring that every resource is utilized with absolute efficiency and reported with rigorous transparency. Together, we can reverse the brain drain and build a world-class talent hub in the heart of the Northeast.
            </p>
            <div className="flex flex-wrap gap-4 relative z-10">
              <div className="px-4 py-2 bg-indigo-500/20 rounded-full border border-indigo-500/30 text-[10px] font-bold text-indigo-300 uppercase tracking-widest">Global Networking</div>
              <div className="px-4 py-2 bg-indigo-500/20 rounded-full border border-indigo-500/30 text-[10px] font-bold text-indigo-300 uppercase tracking-widest">Tech Exchange</div>
              <div className="px-4 py-2 bg-indigo-500/20 rounded-full border border-indigo-500/30 text-[10px] font-bold text-indigo-300 uppercase tracking-widest">Social Equity</div>
            </div>
          </section>

          <section className="text-center animate-reveal" style={{ animationDelay: '1s' }}>
             <p className="text-slate-400 italic mb-8">
               "True partnership is the meeting of two visions for the benefit of a third generation."
             </p>
             <p className="text-slate-500 text-[10px] uppercase tracking-[0.5em] font-black">
               Ref No: LFI-PRT-2024 | Office of External Affairs
             </p>
          </section>
        </div>
      </div>
    </div>
  );
};
