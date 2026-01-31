
import React from 'react';
import { ArrowLeft, Heart, Zap, Globe } from 'lucide-react';

export const WomenEmpowerment: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 relative overflow-x-hidden min-h-screen">
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-rose-400 font-bold mb-12 hover:opacity-70 transition-all uppercase tracking-[0.3em] text-[10px] bg-white/5 px-4 py-2 rounded-full border border-white/10 shadow-lg animate-reveal">
          <ArrowLeft size={14} /> Back
        </button>

        <header className="mb-20 animate-reveal" style={{ animationDelay: '0.2s' }}>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[1.05] tracking-tighter">
            Women <br />
            <span className="text-rose-500 italic">Empowerment</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium border-l-2 border-rose-500/30 pl-6">
            Empowering the primary intellectual and artisanal engine of Nagaland through economic sovereignty and skill-mastery.
          </p>
        </header>

        <div className="space-y-16 text-slate-300 text-lg leading-relaxed font-light">
          <section className="animate-reveal" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-3xl font-bold text-white mb-8">Economic Sovereignty</h2>
            <p className="mb-8">
              Ani Yepthomi's advocacy for women focuses on the practical intersection of traditional craft and modern commerce. We recognize that rural Naga women possess incredible skills that are often undervalued in contemporary markets.
            </p>
            <p>
              Through our specialized workshops, we provide high-intensity training in advanced weaving, modern garment construction, and financial literacy. We don't just teach skills; we build 'Self-Help Cooperatives' that allow women to manage their own earnings and scale their traditional crafts for the global high-fashion market.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-reveal" style={{ animationDelay: '0.6s' }}>
            <div className="p-10 glass rounded-[40px] border border-white/5">
              <Zap size={24} className="text-rose-400 mb-6" />
              <h3 className="text-xl font-bold text-white mb-4">Skill Scaling</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Transitioning traditional backstrap weaving into high-end fashion through modern design intervention and quality benchmarks.</p>
            </div>
            <div className="p-10 glass rounded-[40px] border border-white/5">
              <Globe size={24} className="text-rose-400 mb-6" />
              <h3 className="text-xl font-bold text-white mb-4">Digital Access</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Connecting rural artisans directly to international buyers via our digital storefront, effectively bypassing exploitative middlemen.</p>
            </div>
          </div>

          <section className="bg-white/5 p-12 rounded-[48px] border border-white/5 animate-reveal" style={{ animationDelay: '0.8s' }}>
            <h2 className="text-2xl font-bold text-white mb-6">Social Impact Metrics</h2>
            <div className="space-y-4">
              <p className="text-slate-400 text-sm">40% Average increase in household income for participants.</p>
              <div className="h-[1px] w-full bg-white/10" />
              <p className="text-slate-400 text-sm">500+ Women directly trained in advanced vocational and financial modules.</p>
              <div className="h-[1px] w-full bg-white/10" />
              <p className="text-slate-400 text-sm">12 Active self-help cooperatives operating across three Naga districts.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
