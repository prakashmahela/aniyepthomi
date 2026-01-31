
import React from 'react';
import { ArrowLeft, UserCheck, Star, Shield } from 'lucide-react';

export const Admissions: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 relative overflow-x-hidden min-h-screen">
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-emerald-400 font-bold mb-12 hover:opacity-70 transition-all uppercase tracking-[0.3em] text-[10px] bg-white/5 px-4 py-2 rounded-full border border-white/10 shadow-lg animate-reveal">
          <ArrowLeft size={14} /> Back
        </button>

        <header className="mb-20 animate-reveal" style={{ animationDelay: '0.2s' }}>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[1.05] tracking-tighter">
            Join the <br />
            <span className="text-emerald-500 italic">Legacy</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium border-l-2 border-emerald-500/30 pl-6">
            We don't just admit students; we identify future leaders who are ready to embrace the challenge of excellence.
          </p>
        </header>

        <div className="space-y-16 text-slate-300 text-lg leading-relaxed font-light">
          <section className="animate-reveal" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-3xl font-bold text-white mb-8">Selection Philosophy</h2>
            <p className="mb-8">
              Admissions at LFI are based on a holistic assessment of a candidate's potential. While we value academic aptitude, we are equally interested in a student's curiosity, their commitment to service, and their personal integrity.
            </p>
            <p>
              We seek "Outlier Talents"—students who may not fit into traditional molds but possess the resilience and creativity required to lead. Our process includes personal interactions and creative assessments designed to reveal the true spark in every applicant.
            </p>
          </section>

          <section className="bg-white/5 p-12 rounded-[48px] border border-white/5 animate-reveal" style={{ animationDelay: '0.6s' }}>
            <h2 className="text-2xl font-bold text-white mb-6">Scholarships & Equity</h2>
            <p className="mb-8 text-slate-400">
              Livingstone Foundation International is committed to democratizing access to excellence. We offer a range of merit-cum-means scholarships that cover up to 100% of costs for talented students from marginalized communities.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-xs uppercase tracking-widest font-bold">Director's Merit Scholarship</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-xs uppercase tracking-widest font-bold">Rural Pioneer Grant</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-xs uppercase tracking-widest font-bold">Innovation & Arts Fellowship</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
