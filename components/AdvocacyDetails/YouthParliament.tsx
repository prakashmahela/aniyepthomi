
import React from 'react';
import { ArrowLeft, Mic2, Landmark, Scale } from 'lucide-react';

export const YouthParliament: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 relative overflow-x-hidden min-h-screen">
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-blue-400 font-bold mb-12 hover:opacity-70 transition-all uppercase tracking-[0.3em] text-[10px] bg-white/5 px-4 py-2 rounded-full border border-white/10 shadow-lg animate-reveal">
          <ArrowLeft size={14} /> Back
        </button>

        <header className="mb-20 animate-reveal" style={{ animationDelay: '0.2s' }}>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[1.05] tracking-tighter">
            Youth <br />
            <span className="text-blue-500 italic">Parliament</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium border-l-2 border-blue-500/30 pl-6">
            Cultivating the next generation of Naga policy-makers through rigorous rhetorical training and democratic engagement.
          </p>
        </header>

        <div className="space-y-16 text-slate-300 text-lg leading-relaxed font-light">
          <section className="animate-reveal" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-3xl font-bold text-white mb-8">The Rhetorical Citadel</h2>
            <p className="mb-8">
              The LFI Youth Parliament literacy program is a rigorous framework designed to dismantle the culture of silence. We believe that for a society to progress, its youth must be able to voice their opinions with clarity, intellectual rigor, and evidence-based argumentation.
            </p>
            <p>
              Operating as a mock legislative body, students represent various stakeholders to debate complex regional issues—from tribal land rights and digital ethics to environmental policy and urban infrastructure. This immersion in democratic process fosters deep constitutional literacy and a sophisticated understanding of local governance.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-reveal" style={{ animationDelay: '0.6s' }}>
            <div className="p-10 glass rounded-[40px] border border-white/5">
              <Scale size={24} className="text-blue-400 mb-6" />
              <h3 className="text-xl font-bold text-white mb-4">Debate Mastery</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Training in formal debate structures, logical fallacies, and the art of persuasive communication in global forums.</p>
            </div>
            <div className="p-10 glass rounded-[40px] border border-white/5">
              <Landmark size={24} className="text-blue-400 mb-6" />
              <h3 className="text-xl font-bold text-white mb-4">Policy Design</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Students research and draft 'Provisional Bills' addressing local challenges, which are then reviewed by legal experts and local leaders.</p>
            </div>
          </div>

          <section className="animate-reveal" style={{ animationDelay: '0.8s' }}>
            <p className="text-slate-500 text-[10px] uppercase tracking-[0.5em] font-black text-center">
              Program Record: LFI-YOUTH-PARL | Training Future Statesmen
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
