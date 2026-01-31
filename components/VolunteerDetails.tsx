
import React from 'react';
import { ArrowLeft, Heart, UserPlus, Sparkles, Zap } from 'lucide-react';

export const VolunteerDetails: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 relative overflow-x-hidden min-h-screen">
      {/* Premium Ambient Background Aura */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-emerald-500/5 blur-[150px] rounded-full -z-10 animate-aura" />
      
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-emerald-400 font-bold mb-12 hover:opacity-70 transition-all uppercase tracking-[0.3em] text-[10px] bg-white/5 px-4 py-2 rounded-full border border-white/10 shadow-lg animate-reveal">
          <ArrowLeft size={14} /> Back
        </button>

        <header className="mb-20 animate-reveal" style={{ animationDelay: '0.2s' }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 glass border border-white/10 rounded-full mb-6">
            <UserPlus size={12} className="text-emerald-400" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Selfless Service</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[1.05] tracking-tighter">
            Volunteer <br />
            <span className="text-emerald-500 italic">Today</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium border-l-2 border-emerald-500/30 pl-6">
            Empower the next generation of Naga leaders by contributing your skills, time, and empathy to our ongoing missions.
          </p>
        </header>

        <div className="space-y-16 text-slate-300 text-lg leading-relaxed font-light">
          <section className="animate-reveal" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-3xl font-bold text-white mb-8">A Call to Service</h2>
            <p className="mb-8">
              At Livingstone Foundation International, we believe that "one does not need a position to serve." Our volunteer program is the heartbeat of our social initiatives. We provide a structured platform for individuals from all walks of life—students, professionals, and retirees—to channel their passion into purposeful action.
            </p>
            <p>
              Your involvement directly impacts the lives of over 5,000 students and their surrounding communities. From mentoring in our tech labs to leading environmental restoration drives, the opportunities are as diverse as the talents of our volunteers.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-reveal" style={{ animationDelay: '0.6s' }}>
            <div className="p-10 glass rounded-[40px] border border-white/5 hover:border-emerald-500/30 transition-all">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6">
                <Zap size={24} className="text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Skill Transfer</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Mentor students in coding, literature, artisanal crafts, or professional leadership. Your real-world experience is a bridge to their global future.
              </p>
            </div>
            <div className="p-10 glass rounded-[40px] border border-white/5 hover:border-emerald-500/30 transition-all">
              <Heart size={24} className="text-emerald-400 w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6" />
              <h3 className="text-xl font-bold text-white mb-4">Community Outreach</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Lead our gratitude drives, environmental bicycle rallies, or rural health camps. Be the visible face of servant leadership in Nagaland.
              </p>
            </div>
          </div>

          <section className="bg-white/5 p-12 rounded-[48px] border border-white/5 relative overflow-hidden animate-reveal shadow-2xl" style={{ animationDelay: '0.8s' }}>
            <div className="absolute top-[-50%] right-[-50%] w-[200%] h-[200%] bg-emerald-500/5 blur-[100px] animate-liquid pointer-events-none" />
            <h2 className="text-3xl font-bold text-white mb-8 relative z-10">The Volunteer's Path</h2>
            <p className="mb-8 relative z-10 text-slate-400">
              We offer flexible engagement models, ranging from one-day workshop facilitation to long-term mentorship residencies. Every volunteer receives a formal 'LFI Servant Leadership Certification' as a testament to their commitment to the people of Nagaland.
            </p>
            <div className="flex items-center gap-3 relative z-10">
              <Sparkles className="text-emerald-500" size={16} />
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Transform a life, starting with your own.</span>
            </div>
          </section>

          <section className="text-center animate-reveal" style={{ animationDelay: '1s' }}>
             <p className="text-slate-500 text-[10px] uppercase tracking-[0.5em] font-black">
               Archive Code: LFI-VOL-DOC | Community Engagement Office
             </p>
          </section>
        </div>
      </div>
    </div>
  );
};
