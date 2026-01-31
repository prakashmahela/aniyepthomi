
import React from 'react';
import { ArrowLeft, Book, History, Globe, Shield } from 'lucide-react';

export const AboutLfi: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 relative overflow-x-hidden min-h-screen">
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-indigo-400 font-bold mb-12 hover:opacity-70 transition-all uppercase tracking-[0.3em] text-[10px] bg-white/5 px-4 py-2 rounded-full border border-white/10 shadow-lg animate-reveal">
          <ArrowLeft size={14} /> Back
        </button>

        <header className="mb-20 animate-reveal" style={{ animationDelay: '0.2s' }}>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[1.05] tracking-tighter">
            About <br />
            <span className="text-indigo-500 italic">LFI Nagaland</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium border-l-2 border-indigo-500/30 pl-6">
            Livingstone Foundation International stands as a lighthouse of educational excellence in Northeast India, founded on the principle of servant leadership.
          </p>
        </header>

        <div className="space-y-16 text-slate-300 text-lg leading-relaxed font-light">
          <section className="animate-reveal" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-3xl font-bold text-white mb-8">Our Heritage</h2>
            <p className="mb-8">
              Founded in 1994, LFI began as a visionary experiment in character-driven education. Over three decades, it has evolved into a multi-disciplinary educational ecosystem encompassing primary, secondary, and higher secondary wings, alongside a premier college and a high-tech skill center.
            </p>
            <p>
              The institution is named after the explorer and missionary David Livingstone, reflecting our commitment to discovery, resilience, and the relentless pursuit of knowledge in service of humanity. We believe that true education should prepare a student not just for a career, but for a life of meaningful contribution.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-reveal" style={{ animationDelay: '0.6s' }}>
            <div className="p-10 glass rounded-[40px] border border-white/5">
              <Shield size={24} className="text-indigo-400 mb-6" />
              <h3 className="text-xl font-bold text-white mb-4">Integrity First</h3>
              <p className="text-slate-400 text-sm">
                We operate with absolute transparency in governance, ensuring that meritocracy remains the sole currency of our institution.
              </p>
            </div>
            <div className="p-10 glass rounded-[40px] border border-white/5">
              <Globe size={24} className="text-indigo-400 mb-6" />
              <h3 className="text-xl font-bold text-white mb-4">Global Reach</h3>
              <p className="text-slate-400 text-sm">
                Our connectivity programs ensure that Naga youth have direct access to global academic standards and industrial certifications.
              </p>
            </div>
          </div>

          <section className="bg-white/5 p-12 rounded-[48px] border border-white/5 animate-reveal" style={{ animationDelay: '0.8s' }}>
            <h2 className="text-3xl font-bold text-white mb-8">Vision 2030</h2>
            <p className="mb-8">
              As we look toward the next decade, LFI is focused on achieving complete institutional sustainability and launching the Livingstone Foundation University. This research-centric hub will focus on indigenous knowledge, sustainable technology, and global policy, acting as the intellectual engine of the Northeast.
            </p>
            <div className="flex flex-wrap gap-4">
              <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Research Excellence</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Social Equity</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Tech Sovereignty</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
