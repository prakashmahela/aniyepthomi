
import React from 'react';
import { ArrowLeft, BookOpen, Brain, Zap } from 'lucide-react';

export const Academics: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 relative overflow-x-hidden min-h-screen">
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-rose-400 font-bold mb-12 hover:opacity-70 transition-all uppercase tracking-[0.3em] text-[10px] bg-white/5 px-4 py-2 rounded-full border border-white/10 shadow-lg animate-reveal">
          <ArrowLeft size={14} /> Back
        </button>

        <header className="mb-20 animate-reveal" style={{ animationDelay: '0.2s' }}>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[1.05] tracking-tighter">
            Academic <br />
            <span className="text-rose-500 italic">Excellence</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium border-l-2 border-rose-500/30 pl-6">
            A rigorous pedagogical framework designed to cultivate critical thinkers, innovative problem solvers, and ethical leaders.
          </p>
        </header>

        <div className="space-y-16 text-slate-300 text-lg leading-relaxed font-light">
          <section className="animate-reveal" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-3xl font-bold text-white mb-8">Our Pedagogy</h2>
            <p className="mb-8">
              At LFI, we deconstruct the 'industrial-age' model of education. Our curriculum is built on the "Head, Heart, and Hands" philosophy. While we maintain the highest national academic standards, we prioritize inquiry-based learning over rote memorization.
            </p>
            <p>
              Students are encouraged to challenge assumptions, engage in multi-disciplinary research, and apply theoretical knowledge to real-world Naga contexts. This ensures that their education is not just a degree, but a powerful toolkit for regional transformation.
            </p>
          </section>

          <div className="space-y-8 animate-reveal" style={{ animationDelay: '0.6s' }}>
            <div className="p-8 border border-white/5 rounded-3xl bg-white/[0.02]">
              <h3 className="text-xl font-bold text-white mb-4">Primary Wing: Discovery Phase</h3>
              <p className="text-slate-400 text-sm">Focusing on sensory-based learning, foundational literacy, and the discovery of natural aptitudes through play and exploration.</p>
            </div>
            <div className="p-8 border border-white/5 rounded-3xl bg-white/[0.02]">
              <h3 className="text-xl font-bold text-white mb-4">Secondary: Intellectual Rigor</h3>
              <p className="text-slate-400 text-sm">Intensive focus on logic, evidence-based argumentation, and the integration of vocational clusters into the academic core.</p>
            </div>
            <div className="p-8 border border-white/5 rounded-3xl bg-white/[0.02]">
              <h3 className="text-xl font-bold text-white mb-4">Higher Secondary: Specialization</h3>
              <p className="text-slate-400 text-sm">Advanced tracks in Science, Humanities, and Commerce, supported by professional-grade research and Capstone projects.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
